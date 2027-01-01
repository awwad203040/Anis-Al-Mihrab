'use client';

export const PAGES_CACHE_NAME = 'noor-mushaf-pages-v2';
export const TOTAL_QURAN_PAGES = 604;
const IDB_NAME = 'NoorQuranPagesDB';
const IDB_VERSION = 1;
const IDB_STORE_NAME = 'pages';

// Set when the user deliberately deletes the downloaded pages: the
// automatic background download must then never restart on its own.
// A manual download from the offline screen clears it again.
const PAGES_AUTO_OPTOUT_KEY = 'noor_pages_auto_optout_v1';
const PAGES_AUTO_PAUSED_KEY = 'noor_pages_auto_paused_v1';

export function isPagesAutoDownloadOptedOut(): boolean {
  try { return localStorage.getItem(PAGES_AUTO_OPTOUT_KEY) === '1'; } catch { return false; }
}
export function setPagesAutoDownloadOptedOut(value: boolean): void {
  try {
    if (value) localStorage.setItem(PAGES_AUTO_OPTOUT_KEY, '1');
    else localStorage.removeItem(PAGES_AUTO_OPTOUT_KEY);
  } catch {}
}
export function isPagesAutoDownloadPaused(): boolean {
  try { return localStorage.getItem(PAGES_AUTO_PAUSED_KEY) === '1'; } catch { return false; }
}
export function setPagesAutoDownloadPaused(value: boolean): void {
  try {
    if (value) localStorage.setItem(PAGES_AUTO_PAUSED_KEY, '1');
    else localStorage.removeItem(PAGES_AUTO_PAUSED_KEY);
  } catch {}
  try { window.dispatchEvent(new CustomEvent('noor-pages-auto-paused-changed')); } catch {}
}

export interface DownloadProgress {
  current: number;
  total: number;
  percentage: number;
  currentPage: number;
  isCompleted: boolean;
  isPaused: boolean;
  error?: string;
}

export function getPageImageUrl(page: number): string {
  const pad = page.toString().padStart(3, '0');
  return `https://motakafi-mushaf.pages.dev/images/hafs/${pad}.webp`;
}

export function getProxyPageImageUrl(page: number): string {
  return `/api/quran/page-image?page=${page}&v=3`;
}

/**
 * Open or initialize the IndexedDB database for offline Quran page blobs.
 * Universal support across iOS Safari, Android Chrome, Samsung Internet, WebViews.
 */
function openPagesDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(IDB_NAME, IDB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
          db.createObjectStore(IDB_STORE_NAME);
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Stores a page Blob into IndexedDB
 */
export async function savePageToIDB(pageNum: number, blob: Blob): Promise<boolean> {
  const db = await openPagesDB();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.put(blob, pageNum);

      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

/**
 * Retrieves a page Blob from IndexedDB
 */
export async function getPageFromIDB(pageNum: number): Promise<Blob | null> {
  const db = await openPagesDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.get(pageNum);

      req.onsuccess = () => {
        if (req.result instanceof Blob) {
          // Pages downloaded before 2026-12-31 are the old black-and-white
          // PNGs; the coloured Madinah pages are WebP. While online, ignore
          // an old PNG so the new coloured page loads from the network
          // instead of the stale copy stored on the phone. Offline, the old
          // copy is still better than no page at all.
          const isColoured = req.result.type.includes('webp');
          const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
          resolve(isColoured || isOffline ? req.result : null);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Get all cached page numbers from IndexedDB
 */
export async function getCachedPageNumbersFromIDB(): Promise<Set<number>> {
  const db = await openPagesDB();
  const set = new Set<number>();
  if (!db) return set;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      // Cursor one page at a time (never getAll: reading 604 page blobs
      // into memory at once froze the phone before).
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          resolve(set);
          return;
        }
        const num = typeof cursor.key === 'number' ? cursor.key : parseInt(String(cursor.key), 10);
        const blob = cursor.value;
        // Only the coloured WebP pages count as downloaded; old
        // black-and-white PNGs are re-downloaded in the new style.
        if (
          !isNaN(num) && num >= 1 && num <= TOTAL_QURAN_PAGES &&
          blob instanceof Blob && blob.type.includes('webp')
        ) {
          set.add(num);
        }
        cursor.continue();
      };
      req.onerror = () => resolve(set);
    } catch {
      resolve(set);
    }
  });
}

/**
 * Counts how many Quran pages are currently cached in device storage (IndexedDB + CacheStorage)
 */
export async function checkOfflineProgress(): Promise<{
  cachedCount: number;
  totalCount: number;
  isComplete: boolean;
}> {
  if (typeof window === 'undefined') {
    return { cachedCount: 0, totalCount: TOTAL_QURAN_PAGES, isComplete: false };
  }

  try {
    const idbPages = await getCachedPageNumbersFromIDB();

    // Also check CacheStorage if available
    let cacheCount = 0;
    if ('caches' in window) {
      try {
        const cache = await caches.open(PAGES_CACHE_NAME);
        const keys = await cache.keys();
        const pageKeys = keys.filter((req) => req.url.includes('/images/hafs/') || req.url.includes('/api/quran/page-image'));
        cacheCount = pageKeys.length;
      } catch {}
    }

    const cachedCount = Math.min(TOTAL_QURAN_PAGES, Math.max(idbPages.size, cacheCount));
    return {
      cachedCount,
      totalCount: TOTAL_QURAN_PAGES,
      isComplete: cachedCount >= TOTAL_QURAN_PAGES,
    };
  } catch {
    return { cachedCount: 0, totalCount: TOTAL_QURAN_PAGES, isComplete: false };
  }
}

/**
 * Pre-caches critical app routes (HTML and basic assets) so the reader
 * can navigate to any surah or page without needing an internet connection.
 */
export async function preCacheAppShell(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open('noor-alquran-v17');
    const urlsToCache = ['/', '/mushaf', '/manifest.json'];
    for (const url of urlsToCache) {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res.ok) {
          await cache.put(url, res);
        }
      } catch {}
    }
  } catch {}
}

/**
 * Universal download engine that works on ALL mobile systems (iOS, Android, Capacitor WebViews).
 * - Saves each coloured WebP page (~170KB) in IndexedDB (Total: ~102 MB for all 604 pages, measured 2027-01-01).
 * - Avoids the 7MB per opaque response padding penalty that exhausts storage quota on phones.
 * - Also stores in CacheStorage for ServiceWorker acceleration where supported.
 * - Paced concurrency prevents device freeze and network throttling.
 */
export interface DownloadPagesOptions {
  // Gentle background mode (automatic download after install): one page
  // at a time with pauses, direct source first (never loads our server),
  // coloured WebP only, IndexedDB only (no duplicate CacheStorage copy,
  // which would double the ~102 MB to ~204 MB on the phone).
  gentle?: boolean;
  // Checked before every page; while true the download waits (e.g. the
  // user is reading the mushaf, or pressed pause) and then resumes.
  shouldPause?: () => boolean;
}

export async function downloadAllPages(
  onProgress: (progress: DownloadProgress) => void,
  abortSignal?: AbortSignal,
  options?: DownloadPagesOptions
): Promise<boolean> {
  const gentle = options?.gentle === true;
  if (typeof window === 'undefined') {
    throw new Error('بيئة غير صالحة للتحميل.');
  }

  // Pre-cache app shell (manual download only; background mode stays light)
  if (!gentle) preCacheAppShell().catch(() => {});

  // 1. Identify which pages are already in IndexedDB
  const cachedPages = await getCachedPageNumbersFromIDB();
  let downloadedCount = cachedPages.size;

  const pagesToDownload: number[] = [];
  for (let p = 1; p <= TOTAL_QURAN_PAGES; p++) {
    if (!cachedPages.has(p)) {
      pagesToDownload.push(p);
    }
  }

  onProgress({
    current: downloadedCount,
    total: TOTAL_QURAN_PAGES,
    percentage: Math.round((downloadedCount / TOTAL_QURAN_PAGES) * 100),
    currentPage: pagesToDownload[0] || 1,
    isCompleted: downloadedCount >= TOTAL_QURAN_PAGES,
    isPaused: false,
  });

  if (downloadedCount >= TOTAL_QURAN_PAGES) {
    return true;
  }

  let index = 0;
  const failedPages: number[] = [];
  const CONCURRENCY = gentle ? 1 : 3;

  async function waitWhilePaused(): Promise<void> {
    while (!abortSignal?.aborted && options?.shouldPause?.()) {
      await new Promise((res) => setTimeout(res, 1000));
    }
    // Offline: wait for the connection instead of failing every page.
    while (!abortSignal?.aborted && typeof navigator !== 'undefined' && !navigator.onLine) {
      await new Promise((res) => setTimeout(res, 2000));
    }
  }

  async function fetchAndStoreSinglePage(pageNum: number): Promise<boolean> {
    const proxyUrl = getProxyPageImageUrl(pageNum);
    const directUrl = getPageImageUrl(pageNum);
    const fallbackUrl = `https://android.quran.com/data/width_1024/page${pageNum.toString().padStart(3, '0')}.png`;

    const candidates = gentle ? [directUrl, proxyUrl] : [proxyUrl, directUrl, fallbackUrl];

    for (const url of candidates) {
      if (abortSignal?.aborted) return false;

      const timeoutController = new AbortController();
      const timeoutTimer = setTimeout(() => timeoutController.abort(), gentle ? 20000 : 7000);

      const abortHandler = () => timeoutController.abort();
      if (abortSignal) {
        abortSignal.addEventListener('abort', abortHandler, { once: true });
      }

      try {
        const response = await fetch(url, {
          signal: timeoutController.signal,
          mode: url.startsWith('/') ? 'same-origin' : 'cors',
          // Background pages must never compete with what the user is doing.
          ...(gentle ? { priority: 'low' as RequestPriority } : {}),
        });
        clearTimeout(timeoutTimer);
        if (abortSignal) {
          abortSignal.removeEventListener('abort', abortHandler);
        }

        if (response.ok) {
          const blob = await response.blob();
          // Gentle mode accepts only the coloured WebP pages; a PNG here
          // would be the old black-and-white fallback, which does not
          // count as downloaded and would be re-fetched every open.
          if (blob && blob.size > 1000 && (!gentle || blob.type.includes('webp'))) {
            // 1. Save to IndexedDB (safe, permanent)
            const saved = await savePageToIDB(pageNum, blob);
            if (!saved) return false;

            // 2. Also cache in CacheStorage if supported (manual only:
            // duplicating 604 coloured pages would double ~102 MB)
            if (!gentle && 'caches' in window) {
              try {
                const cache = await caches.open(PAGES_CACHE_NAME);
                const cacheRes = new Response(blob, {
                  headers: {
                    'Content-Type': 'image/png',
                    'Cache-Control': 'public, max-age=31536000, immutable',
                  },
                });
                await cache.put(directUrl, cacheRes);
              } catch {}
            }

            return true;
          }
        }
      } catch {
        clearTimeout(timeoutTimer);
        if (abortSignal) {
          abortSignal.removeEventListener('abort', abortHandler);
        }
      }
    }

    return false;
  }

  async function worker(): Promise<void> {
    while (index < pagesToDownload.length) {
      if (abortSignal?.aborted) return;
      await waitWhilePaused();
      if (abortSignal?.aborted) return;

      const currentIndex = index++;
      if (currentIndex >= pagesToDownload.length) return;

      const pageNum = pagesToDownload[currentIndex];
      if (!pageNum) return;

      onProgress({
        current: downloadedCount,
        total: TOTAL_QURAN_PAGES,
        percentage: Math.round((downloadedCount / TOTAL_QURAN_PAGES) * 100),
        currentPage: pageNum,
        isCompleted: false,
        isPaused: false,
      });

      const success = await fetchAndStoreSinglePage(pageNum);

      if (success) {
        downloadedCount++;
        onProgress({
          current: downloadedCount,
          total: TOTAL_QURAN_PAGES,
          percentage: Math.round((downloadedCount / TOTAL_QURAN_PAGES) * 100),
          currentPage: pageNum,
          isCompleted: downloadedCount >= TOTAL_QURAN_PAGES,
          isPaused: false,
        });
      } else {
        failedPages.push(pageNum);
      }

      // Throttle to keep UI ultra responsive (gentle: a real breathing
      // pause between pages so reading/navigation always win)
      await new Promise((res) => setTimeout(res, gentle ? 400 : 25));
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, () => worker());
  await Promise.all(workers);

  if (abortSignal?.aborted) {
    return false;
  }

  // Second pass for failed pages
  if (failedPages.length > 0 && !abortSignal?.aborted) {
    for (const pageNum of failedPages) {
      if (abortSignal?.aborted) break;
      await waitWhilePaused();
      if (abortSignal?.aborted) break;

      onProgress({
        current: downloadedCount,
        total: TOTAL_QURAN_PAGES,
        percentage: Math.round((downloadedCount / TOTAL_QURAN_PAGES) * 100),
        currentPage: pageNum,
        isCompleted: false,
        isPaused: false,
      });

      const success = await fetchAndStoreSinglePage(pageNum);
      if (success) {
        downloadedCount++;
        onProgress({
          current: downloadedCount,
          total: TOTAL_QURAN_PAGES,
          percentage: Math.round((downloadedCount / TOTAL_QURAN_PAGES) * 100),
          currentPage: pageNum,
          isCompleted: downloadedCount >= TOTAL_QURAN_PAGES,
          isPaused: false,
        });
      }
      await new Promise((res) => setTimeout(res, 40));
    }
  }

  const finalCheck = await checkOfflineProgress();
  return finalCheck.isComplete;
}

/**
 * Removes all offline stored pages from both IndexedDB and CacheStorage
 */
export async function clearOfflinePages(): Promise<void> {
  if (typeof window === 'undefined') return;
  // Deliberate deletion: automatic download must not undo the user's choice.
  setPagesAutoDownloadOptedOut(true);

  try {
    if ('indexedDB' in window) {
      await new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase(IDB_NAME);
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
        req.onblocked = () => resolve();
      });
    }

    if ('caches' in window) {
      await caches.delete(PAGES_CACHE_NAME);
      await caches.delete('noor-mushaf-pages-v1');
    }
  } catch (err) {
    console.warn('Failed to clear offline pages:', err);
  }
}
