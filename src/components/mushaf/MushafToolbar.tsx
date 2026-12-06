'use client';

import { useTranslation } from '@/lib/i18n';
import type { TranslationDisplayMode } from '@/lib/quran-translations';
import AnimatedLogo from '@/components/common/AnimatedLogo';

interface MushafToolbarProps {
  currentPage: number;
  surahName: string;
  juzNumber?: number;
  hizbNumber?: number;
  onBack: () => void;
  onSettings: () => void;
  onSearch: () => void;
  onOpenCorrection?: () => void;
  onOpenPageJump?: () => void;
  onOpenOfflineModal?: () => void;
  onOpenCopyModal?: () => void;
  translationDisplayMode?: TranslationDisplayMode;
  onChangeTranslationDisplayMode?: (mode: TranslationDisplayMode) => void;
  translatorName?: string;
}

export default function MushafToolbar({
  currentPage,
  surahName,
  juzNumber,
  hizbNumber,
  onBack,
  onSettings,
  onSearch,
  onOpenCorrection,
  onOpenPageJump,
  onOpenOfflineModal,
  onOpenCopyModal,
  translationDisplayMode = 'both',
  onChangeTranslationDisplayMode,
  translatorName,
}: MushafToolbarProps) {
  const { t, isRtl, lang } = useTranslation();

  const translationModes: { mode: TranslationDisplayMode; label: string }[] = [
    { mode: 'arabic', label: t('mushaf_mode_arabic_only') },
    { mode: 'both', label: t('mushaf_mode_arabic_and_trans') },
    { mode: 'translation', label: t('mushaf_mode_trans_only') },
  ];

  return (
    <div
      className="sticky top-0 z-20 shadow-sm"
      style={{ backgroundColor: '#123B2A', color: 'white' }}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <header className="flex items-center justify-between px-3 sm:px-4 py-2.5">
      {/* Back button + Title + Horizontal Details */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        <button
          onClick={onBack}
          aria-label={t('back')}
          className="p-2 rounded-full hover:bg-white/10 transition-colors shrink-0"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={isRtl ? "9 18 15 12 9 6" : "15 18 9 12 15 6"} />
          </svg>
        </button>
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <AnimatedLogo size="sm" />
            <h1 className="text-base sm:text-lg font-bold leading-tight" style={{ fontFamily: "'Tajawal', sans-serif" }}>
              {t('app_name')}
            </h1>
          </div>
          {/* Page Details in a horizontal row below title */}
          <button
            type="button"
            onClick={onOpenPageJump}
            className={`flex items-center gap-1 text-[11px] sm:text-xs text-white/90 hover:text-white transition cursor-pointer leading-tight mt-0.5 active:scale-95 group ${isRtl ? 'text-right' : 'text-left'}`}
            title={t('jump_to_page_hint')}
          >
            <span className="font-bold text-[#C8A85B]">{t('page')} {currentPage}</span>
            <span className="text-white/40">•</span>
            <span className="font-medium text-white/95" style={{ fontFamily: "'Amiri', serif" }}>{surahName}</span>
            {juzNumber && (
              <>
                <span className="text-white/40">•</span>
                <span className="text-white/80">{t('juz')} {juzNumber}</span>
              </>
            )}
            {hizbNumber && (
              <>
                <span className="text-white/40">•</span>
                <span className="text-white/80">{t('hizb')} {hizbNumber}</span>
              </>
            )}
            <span className="text-[10px] text-[#C8A85B] group-hover:translate-y-0.5 transition-transform">▾</span>
          </button>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-1.5">
        {onOpenOfflineModal && (
          <button
            onClick={onOpenOfflineModal}
            aria-label={t('download_offline_mushaf')}
            title={t('download_offline_mushaf')}
            className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-colors text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
        )}
        {onOpenCorrection && (
          <button
            onClick={onOpenCorrection}
            aria-label={t('verses_correction')}
            title={t('verses_correction')}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-[#C8A85B]"
          >
            <span className="text-lg">🎙️</span>
          </button>
        )}
        {onOpenCopyModal && (
          <button
            onClick={onOpenCopyModal}
            aria-label={t('copy_any_ayah')}
            title={t('copy_any_ayah')}
            className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-colors text-[#C8A85B]"
          >
            <span className="text-base sm:text-lg">📋</span>
          </button>
        )}
        <button
          onClick={onSearch}
          aria-label={t('search')}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <button
          onClick={onSettings}
          aria-label={t('settings')}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </div>
    </header>
      {lang !== 'ar' && onChangeTranslationDisplayMode && (
        <div
          data-testid="translation-mode-bar"
          className="flex items-center justify-between gap-2 px-3 sm:px-4 py-1.5 border-t border-white/10 bg-[#0D2D20]"
        >
          <div
            className="inline-flex items-center gap-1 p-0.5 rounded-full bg-black/25 border border-[#C8A85B]/35 mx-auto sm:mx-0"
            role="group"
            aria-label={t('translation_source_label')}
          >
            {translationModes.map(({ mode, label }) => {
              const active = translationDisplayMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  data-translation-mode={mode}
                  aria-pressed={active}
                  onClick={() => onChangeTranslationDisplayMode(mode)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C8A85B] text-[#123B2A] shadow-xs'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ fontFamily: "'Tajawal', sans-serif" }}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {translatorName && translationDisplayMode !== 'arabic' && (
            <span
              className="hidden sm:inline-block text-[11px] text-[#C8A85B]/90 truncate max-w-[220px]"
              style={{ fontFamily: "'Tajawal', sans-serif" }}
            >
              {t('translation_source_label')} {translatorName}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
