'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  startAutomaticOfflineSync,
  stopAutomaticOfflineSync,
  getAutoSyncStatus,
  type AutoSyncStatus,
} from '@/lib/auto-offline-sync';
import { cleanUpInvalidRifatOfflineAudio } from '@/lib/offline-audio-manager';
import {
  isPagesAutoDownloadOptedOut,
  isPagesAutoDownloadPaused,
  setPagesAutoDownloadPaused,
} from '@/lib/offline-manager';

/**
 * AutoOfflineSync Component:
 * After install/first open, downloads the 604 coloured mushaf pages
 * automatically in the background at low priority (one page at a time,
 * pauses while reading the mushaf). Starts only once the UI has settled
 * (15s + idle), shows a small progress pill with pause/resume, resumes
 * where it stopped, and never restarts after the user deleted the pages.
 */
export default function AutoOfflineSync() {
  const pathname = usePathname();
  const [status, setStatus] = useState<AutoSyncStatus | null>(null);
  const [paused, setPaused] = useState(false);
  const [optedOut, setOptedOut] = useState(true);

  useEffect(() => {
    cleanUpInvalidRifatOfflineAudio().catch(() => {});
    setPaused(isPagesAutoDownloadPaused());
    setOptedOut(isPagesAutoDownloadOptedOut());
    setStatus(getAutoSyncStatus());

    const onStatus = (e: Event) => {
      setStatus((e as CustomEvent<AutoSyncStatus>).detail);
      setOptedOut(isPagesAutoDownloadOptedOut());
    };
    const onPaused = () => setPaused(isPagesAutoDownloadPaused());
    window.addEventListener('noor-auto-sync-updated', onStatus);
    window.addEventListener('noor-pages-auto-paused-changed', onPaused);

    let idleId: number | undefined;
    const start = () => {
      startAutomaticOfflineSync().catch((err) => {
        console.warn('AutoOfflineSync startup notice:', err);
      });
    };
    // Wait until the interface has fully settled before touching the
    // network/storage: 15 seconds, then an idle moment if available.
    const timer = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(start, { timeout: 10000 });
      } else {
        start();
      }
    }, 15000);

    const handleOnline = () => start();
    window.addEventListener('online', handleOnline);

    return () => {
      clearTimeout(timer);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('noor-auto-sync-updated', onStatus);
      window.removeEventListener('noor-pages-auto-paused-changed', onPaused);
      stopAutomaticOfflineSync();
    };
  }, []);

  const togglePause = () => {
    const next = !paused;
    setPagesAutoDownloadPaused(next);
    setPaused(next);
    if (!next) {
      // Resume: if the loop is waiting it continues by itself; if it had
      // not started yet (paused before first run), start it now.
      startAutomaticOfflineSync().catch(() => {});
    }
  };

  const cached = status?.mushafPagesCached ?? 0;
  const complete = status?.mushafComplete || cached >= 604;
  const showPill =
    !optedOut &&
    !complete &&
    !pathname?.startsWith('/mushaf') &&
    (status?.isSyncing || paused);

  if (!showPill) return null;

  const percentage = Math.round((cached / 604) * 100);

  return (
    <div
      dir="rtl"
      style={{
        position: 'fixed',
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 10px)',
        insetInlineStart: '10px',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: 'rgba(18, 59, 42, 0.92)',
        color: '#F5EFE0',
        border: '1px solid rgba(200, 168, 91, 0.55)',
        borderRadius: '999px',
        padding: '6px 12px',
        fontSize: '12px',
        fontFamily: "'Tajawal', sans-serif",
        boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
        maxWidth: 'calc(100vw - 20px)',
      }}
      role="status"
      aria-live="polite"
    >
      <span>
        {paused ? '⏸️' : '📥'} تحميل صفحات المصحف: {cached}/604 ({percentage}%)
      </span>
      <button
        type="button"
        onClick={togglePause}
        style={{
          backgroundColor: 'rgba(200, 168, 91, 0.25)',
          color: '#F5EFE0',
          border: '1px solid rgba(200, 168, 91, 0.6)',
          borderRadius: '999px',
          padding: '2px 10px',
          fontSize: '12px',
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {paused ? 'استئناف' : 'إيقاف'}
      </button>
    </div>
  );
}
