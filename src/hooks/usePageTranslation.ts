'use client';

import { useState, useEffect, useCallback } from 'react';
import type { SupportedLanguage } from '@/lib/i18n';
import {
  TRANSLATION_EDITIONS,
  isTranslationLanguage,
  fetchPageTranslation,
  prefetchPageTranslation,
} from '@/lib/quran-translations';

interface PageTranslationState {
  translations: Record<string, string>;
  translatorName: string;
  dir: 'rtl' | 'ltr';
  isLoading: boolean;
  isUnavailable: boolean;
}

export function usePageTranslation(
  currentPage: number,
  lang: SupportedLanguage,
  enabled: boolean
) {
  const isTransLang = isTranslationLanguage(lang);
  const defaultMeta = isTransLang ? TRANSLATION_EDITIONS[lang] : null;

  const [state, setState] = useState<PageTranslationState>({
    translations: {},
    translatorName: defaultMeta?.nativeTranslatorName || '',
    dir: defaultMeta?.dir || 'ltr',
    isLoading: false,
    isUnavailable: false,
  });

  const loadTranslation = useCallback(async () => {
    if (!enabled || !isTranslationLanguage(lang)) {
      return;
    }

    const meta = TRANSLATION_EDITIONS[lang];
    setState((prev) => ({
      ...prev,
      translatorName: meta.nativeTranslatorName,
      dir: meta.dir,
      isLoading: true,
      isUnavailable: false,
    }));

    const result = await fetchPageTranslation(currentPage, lang);
    if (result) {
      setState({
        translations: result.translations,
        translatorName: result.translatorName,
        dir: result.dir,
        isLoading: false,
        isUnavailable: false,
      });
    } else {
      setState({
        translations: {},
        translatorName: meta.nativeTranslatorName,
        dir: meta.dir,
        isLoading: false,
        isUnavailable: true,
      });
    }
  }, [currentPage, lang, enabled]);

  useEffect(() => {
    let active = true;

    async function run() {
      if (!enabled || !isTranslationLanguage(lang)) {
        if (active) {
          setState((prev) => ({ ...prev, isLoading: false, isUnavailable: false }));
        }
        return;
      }

      const meta = TRANSLATION_EDITIONS[lang];
      setState((prev) => ({
        ...prev,
        translatorName: meta.nativeTranslatorName,
        dir: meta.dir,
        isLoading: true,
        isUnavailable: false,
      }));

      const result = await fetchPageTranslation(currentPage, lang);
      if (!active) return;

      if (result) {
        setState({
          translations: result.translations,
          translatorName: result.translatorName,
          dir: result.dir,
          isLoading: false,
          isUnavailable: false,
        });

        // Silently prefetch adjacent page translations for smooth offline reading
        if (currentPage < 604) prefetchPageTranslation(currentPage + 1, lang);
        if (currentPage > 1) prefetchPageTranslation(currentPage - 1, lang);
      } else {
        setState({
          translations: {},
          translatorName: meta.nativeTranslatorName,
          dir: meta.dir,
          isLoading: false,
          isUnavailable: true,
        });
      }
    }

    run();
    return () => {
      active = false;
    };
  }, [currentPage, lang, enabled]);

  return {
    ...state,
    refetchTranslation: loadTranslation,
  };
}
