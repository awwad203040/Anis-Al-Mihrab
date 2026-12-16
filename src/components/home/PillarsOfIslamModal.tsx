'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  getLocalizedIslamPillars,
  getLocalizedPillarsHadith,
  type IslamPillar,
} from '@/lib/pillars-of-islam-data';
import { triggerHaptic } from '@/lib/accessibility';
import { useTranslation } from '@/lib/i18n';

interface PillarsOfIslamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PillarsOfIslamModal({ isOpen, onClose }: PillarsOfIslamModalProps) {
  const { lang } = useTranslation();
  const isFr = lang === 'fr';
  const isIt = lang === 'it';
  const isDe = lang === 'de';
  const isLtr = isFr || isIt || isDe;
  const [selectedPillarId, setSelectedPillarId] = useState<IslamPillar['id'] | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Reset to main 5-pillars window whenever modal closes
  useEffect(() => {
    if (!isOpen) {
      setSelectedPillarId(null);
    }
  }, [isOpen]);

  // Scroll smoothly to top when switching between pillars or returning to main grid
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedPillarId]);

  if (!isOpen) return null;

  const pillars = getLocalizedIslamPillars(lang);
  const hadith = getLocalizedPillarsHadith(lang);
  const selectedPillar = selectedPillarId
    ? pillars.find((p) => p.id === selectedPillarId) ?? null
    : null;

  const handleSelectPillar = (id: IslamPillar['id']) => {
    triggerHaptic('tap');
    setSelectedPillarId(id);
  };

  const handleBackToPillars = () => {
    triggerHaptic('tap');
    setSelectedPillarId(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pillars-islam-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-1.5 sm:p-4 overflow-y-auto animate-in fade-in"
      onClick={onClose}
      dir={isLtr ? 'ltr' : 'rtl'}
    >
      <div
        ref={scrollContainerRef}
        className={`relative bg-[#123B2A] border-2 border-[#C8A85B] rounded-2xl sm:rounded-3xl w-full max-w-2xl ${
          !selectedPillar ? 'h-[97dvh] sm:h-auto sm:max-h-[94vh]' : 'max-h-[97dvh] sm:max-h-[94vh]'
        } my-auto p-3 sm:p-5 pb-3.5 sm:pb-5 text-white shadow-2xl flex flex-col gap-2.5 sm:gap-3 overflow-y-auto overscroll-contain flash-modal-window`}
        onClick={(e) => e.stopPropagation()}
        style={{ fontFamily: "'Tajawal', sans-serif", WebkitOverflowScrolling: 'touch' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C8A85B]/35 pb-2 shrink-0 flash-modal-header">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-2xl sm:text-3xl shrink-0">
              {selectedPillar ? selectedPillar.icon : '🕋'}
            </span>
            <div className="min-w-0">
              <h2
                id="pillars-islam-title"
                className="text-xl sm:text-2xl font-black text-[#F7EED8] truncate"
                style={{ fontFamily: isLtr ? "'Tajawal', sans-serif" : "'Amiri', serif" }}
              >
                {selectedPillar
                  ? `${selectedPillar.numberLabel}: ${selectedPillar.title}`
                  : isFr
                  ? 'Piliers de l’Islam'
                  : isIt
                  ? 'Pilastri dell’Islam'
                  : isDe
                  ? 'Säulen des Islam'
                  : 'أركان الإسلام'}
              </h2>
              <p className="text-xs sm:text-sm text-[#C8A85B] font-bold truncate">
                {selectedPillar
                  ? selectedPillar.fullTitle
                  : isFr
                  ? 'Les 5 Piliers • Règles islamiques & Sources fiables'
                  : isIt
                  ? 'I 5 pilastri • Regole islamiche e fonti affidabili'
                  : isDe
                  ? 'Die 5 Säulen • Islamische Regeln und vertrauenswürdige Quellen'
                  : 'الأركان الخمسة • الأحكام الشرعية والروابط الموثوقة'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {selectedPillar && (
              <button
                type="button"
                onClick={handleBackToPillars}
                className="px-3 py-1.5 rounded-full bg-[#C8A85B]/25 hover:bg-[#C8A85B]/40 text-[#F5D88A] border border-[#C8A85B]/60 text-xs sm:text-sm font-black cursor-pointer transition active:scale-95 flex items-center gap-1"
                title={isFr ? 'Retour aux cinq piliers' : isIt ? 'Torna ai cinque pilastri' : isDe ? 'Zurück zu den fünf Säulen' : 'العودة إلى النوافذ الخمس'}
              >
                <span>{isLtr ? '←' : '→'}</span>
                <span>{isFr ? 'Piliers' : isIt ? 'Pilastri' : isDe ? 'Säulen' : 'الأركان'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isFr ? 'Fermer' : isIt ? 'Chiudi' : isDe ? 'Schließen' : 'إغلاق'}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer text-sm sm:text-base font-black transition active:scale-95"
            >
              ✕
            </button>
          </div>
        </div>

        {/* MAIN VIEW: 5 WINDOWS FOR THE FIVE PILLARS (FULL SCREEN, ALL 5 VISIBLE WITHOUT SCROLLING) */}
        {!selectedPillar ? (
          <div className="flex-1 min-h-0 flex flex-col gap-2.5">
            {/* Prophetic Hadith Intro Card */}
            <div className="bg-gradient-to-br from-[#184E38] via-[#0E3827] to-[#0A261B] p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#C8A85B]/65 shadow-inner text-center shrink-0">
              <p
                className="text-[15px] sm:text-lg font-extrabold text-[#F7EED8] leading-snug sm:leading-relaxed"
                style={{ fontFamily: isLtr ? "'Tajawal', sans-serif" : "'Amiri', serif" }}
              >
                {hadith.text}
              </p>
              <p className="text-[11px] sm:text-xs text-[#C8A85B] font-extrabold mt-1">
                {hadith.source}
              </p>
            </div>

            {/* 5 Interactive Pillar Windows filling remaining screen height */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5 flex-1 min-h-0 auto-rows-fr">
              {pillars.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`group relative flex flex-col justify-between p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border-2 border-[#C8A85B] hover:scale-[1.015] active:scale-[0.98] transition-all shadow-md hover:shadow-xl cursor-pointer ${
                    isLtr ? 'text-left' : 'text-right'
                  } overflow-hidden ${
                    idx === 4 ? 'col-span-2' : ''
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, #FFFDF8 0%, #F8F2E2 50%, #EFE4C8 100%)',
                  }}
                >
                  <div className="flex items-center justify-between w-full gap-1 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xl sm:text-2xl filter drop-shadow shrink-0 window-icon-animated icon-delay-${(idx % 4) + 1}`}>{pillar.icon}</span>
                      <span className="text-[10px] sm:text-xs font-black text-[#FFD700] bg-[#123B2A] px-2 py-0.5 rounded-full border border-[#C8A85B]/60 shadow-xs whitespace-nowrap">
                        {pillar.numberLabel}
                      </span>
                    </div>
                    <span className="text-[10px] sm:text-xs font-black text-[#123B2A] bg-[#C8A85B]/30 px-2 py-0.5 rounded-full border border-[#C8A85B]/60 whitespace-nowrap">
                      {isFr ? 'Règles →' : isIt ? 'Regole →' : isDe ? 'Regeln →' : 'الأحكام ←'}
                    </span>
                  </div>

                  <div className="my-auto">
                    <h3
                      className="text-lg sm:text-xl font-black text-[#123B2A] leading-tight"
                      style={{ fontFamily: isLtr ? "'Tajawal', sans-serif" : "'Amiri', serif" }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#5C410D] font-extrabold mt-0.5 leading-snug">
                      {pillar.summary}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* DETAIL VIEW: SELECTED PILLAR RULINGS & TRUSTED LINKS */
          <div className="flex flex-col gap-3">
            {/* Quick Pillar Switcher Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {pillars.map((p) => {
                const isActive = p.id === selectedPillar.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPillar(p.id)}
                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border transition cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#C8A85B] text-[#123B2A] border-[#F7EED8] shadow-md'
                        : 'bg-black/35 text-[#F7EED8]/90 border-[#C8A85B]/40 hover:bg-black/50'
                    }`}
                  >
                    <span>{p.icon}</span>
                    <span>{p.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Quranic / Hadith Evidence Box */}
            <div className="bg-gradient-to-br from-[#184E38] via-[#0E3827] to-[#0A261B] p-3.5 sm:p-4 rounded-2xl border border-[#C8A85B]/75 shadow-sm">
              <div className="flex items-center gap-1.5 text-sm sm:text-base font-black text-[#F5D88A] mb-1.5">
                <span>📖</span>
                <span>{selectedPillar.evidenceTitle}</span>
              </div>
              <p
                className="text-base sm:text-xl text-[#FFFDF8] leading-loose font-extrabold"
                style={{ fontFamily: isLtr ? "'Tajawal', sans-serif" : "'Amiri', serif" }}
              >
                {selectedPillar.evidenceText}
              </p>
              <p className="text-xs sm:text-sm text-[#C8A85B] font-extrabold mt-1.5">
                {selectedPillar.evidenceSource}
              </p>
            </div>

            {/* Sharia Rulings Sections */}
            <div className="flex flex-col gap-3">
              {selectedPillar.sections.map((section) => (
                <div
                  key={section.title}
                  className="bg-[#0D281C] border border-[#C8A85B]/55 rounded-2xl p-3.5 sm:p-4 shadow-xs"
                >
                  <h3
                    className="text-base sm:text-lg font-black text-[#F5D88A] flex items-center gap-2 mb-2.5 border-b border-[#C8A85B]/25 pb-2"
                    style={{ fontFamily: isLtr ? "'Tajawal', sans-serif" : "'Amiri', serif" }}
                  >
                    <span>{section.icon}</span>
                    <span>{section.title}</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {section.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-[15px] sm:text-base font-bold text-[#FFFDF8] leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-[#FFD700] font-black mt-0.5 shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Trusted Islamic Reference Links */}
            <div className="bg-black/40 border-2 border-[#C8A85B]/65 rounded-2xl p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-3 border-b border-[#C8A85B]/25 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🔗</span>
                  <h3
                    className="text-base sm:text-lg font-black text-[#FFD700]"
                    style={{ fontFamily: isLtr ? "'Tajawal', sans-serif" : "'Amiri', serif" }}
                  >
                    {isFr
                      ? `Sources islamiques fiables : ${selectedPillar.title}`
                      : isIt
                      ? `Fonti islamiche affidabili: ${selectedPillar.title}`
                      : isDe
                      ? `Vertrauenswürdige islamische Quellen: ${selectedPillar.title}`
                      : `مواقع إسلامية موثوقة لأحكام ${selectedPillar.title}`}
                  </h3>
                </div>
                <span className="text-[11px] sm:text-xs bg-emerald-900/90 text-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-500/40 font-black shrink-0">
                  {isFr ? 'Sources vérifiées' : isIt ? 'Fonti verificate' : isDe ? 'Geprüfte Quellen' : 'مصادر معتمدة'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedPillar.trustedLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => triggerHaptic('tap')}
                    className="flex flex-col justify-between p-3.5 rounded-xl border border-[#C8A85B]/60 hover:border-[#FFD700] bg-gradient-to-br from-[#FFFDF8] to-[#F5EAD0] text-[#123B2A] shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] sm:text-xs font-black bg-[#123B2A] text-[#FFD700] px-2.5 py-0.5 rounded-full border border-[#C8A85B]/60">
                        {link.sourceName}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-[#7A5C1E]">
                        {isFr ? 'Ouvrir ↗' : isIt ? 'Apri ↗' : isDe ? 'Öffnen ↗' : 'فتح الموقع ↗'}
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-black text-[#123B2A] leading-snug">
                      {link.title}
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#5C410D] font-bold mt-1 leading-relaxed">
                      {link.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Back to 5 Pillars Button */}
            <button
              type="button"
              onClick={handleBackToPillars}
              className="w-full py-2.5 sm:py-3 rounded-xl font-black text-sm sm:text-base bg-white/15 hover:bg-white/25 text-[#F7EED8] border border-[#C8A85B]/60 transition cursor-pointer text-center"
            >
              {isFr
                ? '← Retour à la liste des cinq piliers de l’Islam'
                : isIt
                ? '← Torna all’elenco dei cinque pilastri dell’Islam'
                : isDe
                ? '← Zurück zur Liste der fünf Säulen des Islam'
                : '→ العودة إلى قائمة أركان الإسلام الخمسة'}
            </button>
          </div>
        )}

        {/* Close Modal Button */}
        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            onClose();
          }}
          className="w-full py-2.5 sm:py-3 rounded-xl font-black text-sm sm:text-base bg-[#C8A85B] text-[#123B2A] hover:bg-[#dfc278] active:scale-[0.99] transition cursor-pointer shadow-md text-center shrink-0 mt-0.5"
        >
          {isFr ? 'Terminé et fermer' : isIt ? 'Fatto e chiudi' : isDe ? 'Fertig und schließen' : 'تم وإغلاق'}
        </button>
      </div>
    </div>
  );
}
