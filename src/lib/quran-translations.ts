'use client';

import type { Verse } from '@/types/quran';
import type { SupportedLanguage } from '@/lib/i18n';

export type TranslationLang = Exclude<SupportedLanguage, 'ar'>;
export type TranslationDisplayMode = 'arabic' | 'both' | 'translation';

export interface TranslationEditionInfo {
  lang: TranslationLang;
  edition: string;
  qfResourceId: number;
  translatorName: string;
  nativeTranslatorName: string;
  dir: 'rtl' | 'ltr';
}

export const TRANSLATION_EDITIONS: Record<TranslationLang, TranslationEditionInfo> = {
  en: {
    lang: 'en',
    edition: 'en.sahih',
    qfResourceId: 20,
    translatorName: 'Saheeh International',
    nativeTranslatorName: 'Saheeh International',
    dir: 'ltr',
  },
  fr: {
    lang: 'fr',
    edition: 'fr.hamidullah',
    qfResourceId: 31,
    translatorName: 'Muhammad Hamidullah',
    nativeTranslatorName: 'Muhammad Hamidullah',
    dir: 'ltr',
  },
  tr: {
    lang: 'tr',
    edition: 'tr.diyanet',
    qfResourceId: 77,
    translatorName: 'Diyanet İşleri',
    nativeTranslatorName: 'Diyanet İşleri Meali',
    dir: 'ltr',
  },
  ur: {
    lang: 'ur',
    edition: 'ur.jalandhry',
    qfResourceId: 234,
    translatorName: 'Fateh Muhammad Jalandhry',
    nativeTranslatorName: 'فتح محمد جالندھری',
    dir: 'rtl',
  },
  it: {
    lang: 'it',
    edition: 'it.piccardo',
    qfResourceId: 153,
    translatorName: 'Hamza Roberto Piccardo',
    nativeTranslatorName: 'Hamza Roberto Piccardo',
    dir: 'ltr',
  },
  de: {
    lang: 'de',
    edition: 'de.bubenheim',
    qfResourceId: 27,
    translatorName: 'Frank Bubenheim & Nadeem Elyas',
    nativeTranslatorName: 'Frank Bubenheim & Nadeem Elyas',
    dir: 'ltr',
  },
};

export function isTranslationLanguage(lang: SupportedLanguage): lang is TranslationLang {
  return lang === 'en' || lang === 'fr' || lang === 'tr' || lang === 'ur' || lang === 'it' || lang === 'de';
}

const DISPLAY_MODE_STORAGE_KEY = 'noor_mushaf_translation_mode';

export function getSavedTranslationDisplayMode(): TranslationDisplayMode {
  if (typeof window === 'undefined') return 'both';
  try {
    const val = localStorage.getItem(DISPLAY_MODE_STORAGE_KEY);
    if (val === 'arabic' || val === 'both' || val === 'translation') {
      return val;
    }
  } catch {}
  return 'both';
}

export function saveTranslationDisplayMode(mode: TranslationDisplayMode): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(DISPLAY_MODE_STORAGE_KEY, mode);
  } catch {}
}

// IndexedDB for permanent offline storage of translations and Arabic page verses
const IDB_NAME = 'NoorQuranTranslationsDB';
const IDB_VERSION = 1;
const STORE_TRANSLATIONS = 'pageTranslations';
const STORE_ARABIC_PAGES = 'pageVersesArabic';

interface CachedPageTranslation {
  key: string; // `${lang}:${page}`
  lang: TranslationLang;
  page: number;
  edition: string;
  translatorName: string;
  dir: 'rtl' | 'ltr';
  translations: Record<string, string>;
  updatedAt: number;
}

interface CachedArabicPage {
  page: number;
  verses: Verse[];
  updatedAt: number;
}

const memoryTranslationCache = new Map<string, CachedPageTranslation>();

function openTranslationsDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_TRANSLATIONS)) {
          db.createObjectStore(STORE_TRANSLATIONS, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_ARABIC_PAGES)) {
          db.createObjectStore(STORE_ARABIC_PAGES, { keyPath: 'page' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function getArabicPageFromIDB(page: number): Promise<Verse[] | null> {
  const db = await openTranslationsDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_ARABIC_PAGES, 'readonly');
      const store = tx.objectStore(STORE_ARABIC_PAGES);
      const req = store.get(page);
      req.onsuccess = () => {
        const res = req.result as CachedArabicPage | undefined;
        resolve(res && Array.isArray(res.verses) && res.verses.length > 0 ? res.verses : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveArabicPageToIDB(page: number, verses: Verse[]): Promise<void> {
  if (!verses || verses.length === 0) return;
  const db = await openTranslationsDB();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_ARABIC_PAGES, 'readwrite');
      const store = tx.objectStore(STORE_ARABIC_PAGES);
      store.put({ page, verses, updatedAt: Date.now() } satisfies CachedArabicPage);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function getTranslationFromIDB(lang: TranslationLang, page: number): Promise<CachedPageTranslation | null> {
  const key = `${lang}:${page}`;
  if (memoryTranslationCache.has(key)) {
    return memoryTranslationCache.get(key)!;
  }

  const db = await openTranslationsDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_TRANSLATIONS, 'readonly');
      const store = tx.objectStore(STORE_TRANSLATIONS);
      const req = store.get(key);
      req.onsuccess = () => {
        const res = req.result as CachedPageTranslation | undefined;
        if (res && res.translations && Object.keys(res.translations).length > 0) {
          memoryTranslationCache.set(key, res);
          resolve(res);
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

async function saveTranslationToIDB(entry: CachedPageTranslation): Promise<void> {
  memoryTranslationCache.set(entry.key, entry);
  const db = await openTranslationsDB();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_TRANSLATIONS, 'readwrite');
      const store = tx.objectStore(STORE_TRANSLATIONS);
      store.put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

function cleanTranslationText(raw: string): string {
  return raw
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface PageTranslationResult {
  translations: Record<string, string>;
  translatorName: string;
  dir: 'rtl' | 'ltr';
  fromCache: boolean;
}

export async function fetchPageTranslation(
  page: number,
  lang: TranslationLang
): Promise<PageTranslationResult | null> {
  const config = TRANSLATION_EDITIONS[lang];
  if (!config || page < 1 || page > 604) return null;

  // 1. Check in-memory + IndexedDB offline cache first
  const cached = await getTranslationFromIDB(lang, page);
  if (cached) {
    return {
      translations: cached.translations,
      translatorName: cached.translatorName || config.nativeTranslatorName,
      dir: cached.dir || config.dir,
      fromCache: true,
    };
  }

  // If device knows it's offline and cache missed, return null cleanly
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return null;
  }

  // 2. Fetch via app API route (with dual-source server fallback)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(`/api/quran/translations/${page}?lang=${lang}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = (await res.json()) as {
        translations?: Record<string, string>;
        translatorName?: string;
        dir?: 'rtl' | 'ltr';
      };
      if (json.translations && Object.keys(json.translations).length > 0) {
        const entry: CachedPageTranslation = {
          key: `${lang}:${page}`,
          lang,
          page,
          edition: config.edition,
          translatorName: json.translatorName || config.nativeTranslatorName,
          dir: json.dir || config.dir,
          translations: json.translations,
          updatedAt: Date.now(),
        };
        await saveTranslationToIDB(entry);
        return {
          translations: entry.translations,
          translatorName: entry.translatorName,
          dir: entry.dir,
          fromCache: false,
        };
      }
    }
  } catch {
    // Fall through to direct client fallback
  }

  // 3. Direct client fallback to api.alquran.cloud (e.g. if local API unavailable)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const directRes = await fetch(
      `https://api.alquran.cloud/v1/page/${page}/${config.edition}`,
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (directRes.ok) {
      const data = (await directRes.json()) as {
        code?: number;
        data?: {
          ayahs?: Array<{
            text: string;
            numberInSurah: number;
            surah?: { number: number };
          }>;
        };
      };
      const ayahs = data?.data?.ayahs || [];
      if (ayahs.length > 0) {
        const map: Record<string, string> = {};
        for (const a of ayahs) {
          if (a.surah?.number && a.numberInSurah && a.text) {
            map[`${a.surah.number}:${a.numberInSurah}`] = cleanTranslationText(a.text);
          }
        }
        if (Object.keys(map).length > 0) {
          const entry: CachedPageTranslation = {
            key: `${lang}:${page}`,
            lang,
            page,
            edition: config.edition,
            translatorName: config.nativeTranslatorName,
            dir: config.dir,
            translations: map,
            updatedAt: Date.now(),
          };
          await saveTranslationToIDB(entry);
          return {
            translations: map,
            translatorName: entry.translatorName,
            dir: entry.dir,
            fromCache: false,
          };
        }
      }
    }
  } catch {
    // Network unreachable
  }

  return null;
}

export async function prefetchPageTranslation(page: number, lang: TranslationLang): Promise<void> {
  if (page < 1 || page > 604) return;
  const cached = await getTranslationFromIDB(lang, page);
  if (cached) return;
  try {
    await fetchPageTranslation(page, lang);
  } catch {
    // Silent prefetch failure is safe
  }
}
