'use client';

import {
  checkOfflineProgress,
  downloadAllPages,
  isPagesAutoDownloadOptedOut,
  isPagesAutoDownloadPaused,
} from '@/lib/offline-manager';
import { downloadSurahAudio, isAudioKeyDownloaded } from '@/lib/offline-audio-manager';

const SYNC_STORAGE_KEY = 'noor_auto_offline_sync_v1';
const MINSHAWI_RECITER_ID = 9; // Mohamed Siddiq Al-Minshawi (Murattal)

// Priority surahs to download first for Sheikh Al-Minshawi
const PRIORITY_SURAHS = [
  1,   // Al-Fatihah
  74,  // Al-Muddaththir (shown in user playback screen)
  18,  // Al-Kahf
  36,  // Yasin
  67,  // Al-Mulk
  56,  // Al-Waqi'ah
  55,  // Ar-Rahman
  2,   // Al-Baqarah
  3,   // Ali 'Imran
  // Juz Amma (78-114)
  ...Array.from({ length: 37 }, (_, i) => 78 + i),
];

// All 114 surahs ordered by priority
const ALL_114_SURAHS: number[] = Array.from(
  new Set([...PRIORITY_SURAHS, ...Array.from({ length: 114 }, (_, i) => i + 1)])
);

let isSyncRunning = false;
let syncAbortController: AbortController | null = null;

export interface AutoSyncStatus {
  mushafPagesCached: number;
  mushafPagesTotal: number;
  mushafComplete: boolean;
  minshawiSurahsCached: number;
  minshawiSurahsTotal: number;
  minshawiComplete: boolean;
  isSyncing: boolean;
  currentTask?: string;
}

export function getAutoSyncStatus(): AutoSyncStatus {
  if (typeof window === 'undefined') {
    return {
      mushafPagesCached: 0,
      mushafPagesTotal: 604,
      mushafComplete: false,
      minshawiSurahsCached: 0,
      minshawiSurahsTotal: 114,
      minshawiComplete: false,
      isSyncing: false,
    };
  }

  try {
    const raw = localStorage.getItem(SYNC_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}

  return {
    mushafPagesCached: 0,
    mushafPagesTotal: 604,
    mushafComplete: false,
    minshawiSurahsCached: 0,
    minshawiSurahsTotal: 114,
    minshawiComplete: false,
    isSyncing: false,
  };
}

function saveAutoSyncStatus(status: Partial<AutoSyncStatus>) {
  if (typeof window === 'undefined') return;
  try {
    const current = getAutoSyncStatus();
    const updated = { ...current, ...status };
    localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('noor-auto-sync-updated', { detail: updated }));
  } catch {}
}

/**
 * Automatically download and cache the readable Mushaf (604 pages)
 * and Sheikh Al-Minshawi's full Quran recitation for 100% offline access.
 * Runs silently in the background with zero UI disruption and zero lag.
 */
export async function startAutomaticOfflineSync(): Promise<void> {
  if (typeof window === 'undefined' || isSyncRunning) return;
  if (!navigator.onLine) {
    console.log('NoorAlQuran: Offline sync waiting for internet connection.');
    return;
  }

  isSyncRunning = true;
  syncAbortController = new AbortController();
  const signal = syncAbortController.signal;

  try {
    // 1. Check Readable Mushaf Pages
    const pagesProgress = await checkOfflineProgress();
    const optedOut = isPagesAutoDownloadOptedOut();
    saveAutoSyncStatus({
      mushafPagesCached: pagesProgress.cachedCount,
      mushafPagesTotal: 604,
      mushafComplete: pagesProgress.isComplete,
      isSyncing: !pagesProgress.isComplete && !optedOut,
      currentTask: pagesProgress.isComplete
        ? 'اكتملت صفحات المصحف'
        : optedOut
          ? 'حذف المستخدم الصفحات — لا تحميل تلقائي'
          : 'تحميل صفحات المصحف في الخلفية',
    });

    // Mushaf pages auto-download after install/first open, at the user's
    // explicit request 2027-01-01 — but gently, unlike the old sync that
    // froze his phone on 2026-12-31 (5s after open, 3 concurrent proxy
    // fetches + IndexedDB writes, repeated every open when storage was
    // full). Now: starts only after the UI settles (component delay),
    // one page at a time with pauses, direct source first, low fetch
    // priority, IndexedDB only (no duplicate copy), pauses while the
    // mushaf is open for reading or the user pressed pause, resumes
    // where it stopped, never re-downloads a stored page, and never
    // restarts after the user deliberately deleted the pages.
    if (!pagesProgress.isComplete && !optedOut && !signal.aborted) {
      // Do not fill a nearly-full phone: need room for the remaining
      // pages (~170KB each) plus a safety margin.
      let hasRoom = true;
      try {
        const estimate = await navigator.storage?.estimate?.();
        if (estimate?.quota && estimate?.usage !== undefined) {
          const remainingBytes = (604 - pagesProgress.cachedCount) * 175 * 1024;
          hasRoom = estimate.quota - estimate.usage > remainingBytes + 30 * 1024 * 1024;
        }
      } catch {}
      if (!hasRoom) {
        saveAutoSyncStatus({
          isSyncing: false,
          currentTask: 'مساحة الهاتف لا تكفي لتحميل صفحات المصحف تلقائيًا',
        });
      } else {
        try {
          await downloadAllPages(
            (progress) => {
              saveAutoSyncStatus({
                mushafPagesCached: progress.current,
                mushafComplete: progress.isCompleted,
                isSyncing: !progress.isCompleted,
                currentTask: progress.isCompleted
                  ? 'اكتملت صفحات المصحف'
                  : `تحميل صفحات المصحف في الخلفية (${progress.percentage}%)`,
              });
            },
            signal,
            {
              gentle: true,
              shouldPause: () =>
                isPagesAutoDownloadPaused() ||
                window.location.pathname.startsWith('/mushaf'),
            }
          );
        } catch (err) {
          console.warn('Auto-sync Mushaf pages notice:', err);
        }
      }
    }

    if (signal.aborted) return;

    // 2. Sheikh Al-Minshawi full recitation: NOT auto-downloaded.
    // Measured 2026-12-30: 114 surahs = 1,670 MB (mp3quran r1) /
    // 1,666 MB (quranicaudio fallback). User decision same day:
    // «لو هيعدي ٦٠ او ٨٠ ميجا بلاشها الآن» — manual per-surah download
    // in the offline audio screen remains available unchanged.
    const AUTO_DOWNLOAD_MINSHAWI = false;
    // Do NOT scan downloaded Minshawi audio here: the old status check
    // loaded every downloaded surah blob into memory (getAll), which
    // froze startup on phones holding a large partial recitation.
    // Reuse the last saved count instead; the manual offline-audio
    // screen still reads the real list when opened.
    const downloadedSet = new Set<number>(
      Array.from({ length: getAutoSyncStatus().minshawiSurahsCached }, (_, i) => i + 1)
    );

    saveAutoSyncStatus({
      minshawiSurahsCached: downloadedSet.size,
      minshawiSurahsTotal: 114,
      minshawiComplete: downloadedSet.size >= 114,
      currentTask: downloadedSet.size >= 114 ? 'اكتمل التحميل' : 'تلاوة المنشاوي متاحة للتحميل اليدوي',
    });

    if (AUTO_DOWNLOAD_MINSHAWI && downloadedSet.size < 114 && !signal.aborted) {
      console.log(`NoorAlQuran: Auto-syncing Sheikh Al-Minshawi audio (${downloadedSet.size}/114 surahs cached)...`);

      for (const surahNum of ALL_114_SURAHS) {
        if (signal.aborted || !navigator.onLine) break;

        if (downloadedSet.has(surahNum) || isAudioKeyDownloaded(MINSHAWI_RECITER_ID, surahNum)) {
          continue;
        }

        try {
          saveAutoSyncStatus({
            currentTask: `تحميل سورة رقم ${surahNum} بصوت الشيخ المنشاوي...`,
          });

          const ok = await downloadSurahAudio(MINSHAWI_RECITER_ID, surahNum);
          if (ok) {
            downloadedSet.add(surahNum);
            saveAutoSyncStatus({
              minshawiSurahsCached: downloadedSet.size,
              minshawiComplete: downloadedSet.size >= 114,
            });
          }

          // Polite pacing: 300ms pause between audio downloads to keep network and device cool
          await new Promise((r) => setTimeout(r, 300));
        } catch (e) {
          console.warn(`Auto-sync audio surah ${surahNum} notice:`, e);
          await new Promise((r) => setTimeout(r, 1000));
        }
      }
    }

    saveAutoSyncStatus({
      isSyncing: false,
      currentTask: 'اكتمل فحص حالة التحميل بدون إنترنت',
    });
  } catch (err) {
    console.warn('Auto-offline sync general notice:', err);
  } finally {
    isSyncRunning = false;
  }
}

export function stopAutomaticOfflineSync(): void {
  if (syncAbortController) {
    syncAbortController.abort();
    syncAbortController = null;
  }
  isSyncRunning = false;
  saveAutoSyncStatus({ isSyncing: false });
}
