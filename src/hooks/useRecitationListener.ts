'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  type QuranWord,
  type VerificationResult,
  splitQuranWords,
  verifyRecitation,
} from '@/lib/recitation-verifier';
import {
  requestNativeAudioPermission,
  startNativeSpeechRecognition,
  stopNativeSpeechRecognition,
  addNativeSpeechListener,
} from '@/lib/athkar-native-bridge';

// Interface for Web Speech API SpeechRecognition
interface IWindow extends Window {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  webkitSpeechRecognition?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  SpeechRecognition?: any;
}

interface UseRecitationListenerProps {
  verseText: string;
  verseKey?: string;
  // When true (a next verse exists), a fully correct recitation keeps the
  // microphone running: after the modal advances, listening resumes on the
  // next verse without the reader tapping the mic again (user 2026-12-31).
  autoContinueOnComplete?: boolean;
  onComplete?: (result: VerificationResult) => void;
  onErrorDetected?: (error: VerificationResult['lastError']) => void;
}

/**
 * Selects the best-aligning transcript across Google SpeechRecognition's
 * multiple acoustic alternatives (maxAlternatives = 5) segment-by-segment.
 * Preserves 100% honest error detection when the reader genuinely mispronounces or skips words.
 */
interface AltSegment {
  text: string;
  confidence: number;
}

function selectBestAlternativeTranscript(
  _verseWords: QuranWord[],
  basePrefix: string,
  segments: string[][]
): string {
  // STRICT (2026-12-31): use only the recognizer's top alternative.
  // Picking whichever alternative best matches the verse would mask a
  // genuine mispronunciation whenever the language model guesses the
  // correct word among its alternatives.
  let runningText = basePrefix.trim();
  for (const alts of segments) {
    if (!alts || alts.length === 0) continue;
    runningText = `${runningText} ${alts[0]}`.trim();
  }
  return runningText;
}

// STRICT (2027-01-01): the recognizer's language model often "corrects" a
// deliberate mispronunciation into the expected word in its top alternative,
// while a nearly-as-confident alternative still shows what was actually
// said. Surface those strong alternatives so they can veto a false pass.
// Weak alternatives (low confidence, or far below the top) are ignored so a
// correct recitation is not stopped by recognizer noise.
function strongAlternativeTranscripts(
  basePrefix: string,
  segments: AltSegment[][]
): string[] {
  const tops = segments.map((alts) => alts[0]?.text || '');
  const out: string[] = [];
  segments.forEach((alts, segIdx) => {
    if (!alts || alts.length < 2) return;
    const topConf = alts[0].confidence || 0;
    for (const alt of alts.slice(1)) {
      const conf = alt.confidence || 0;
      if (conf >= 0.8 && conf >= topConf - 0.03 && alt.text && alt.text !== alts[0].text) {
        const parts = tops.slice();
        parts[segIdx] = alt.text;
        out.push(`${basePrefix} ${parts.join(' ')}`.trim());
      }
    }
  });
  return out;
}

export function useRecitationListener({
  verseText,
  verseKey,
  autoContinueOnComplete = false,
  onComplete,
  onErrorDetected,
}: UseRecitationListenerProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeechActive, setIsSpeechActive] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [lastErrorMsg, setLastErrorMsg] = useState<string | null>(null);
  const [finishedWithErrors, setFinishedWithErrors] = useState(false);
  const finishedWithErrorsRef = useRef(false);

  const verseWordsRef = useRef<QuranWord[]>([]);
  const [verification, setVerification] = useState<VerificationResult>({
    words: [],
    currentWordIndex: 0,
    correctCount: 0,
    totalWords: 0,
    accuracyPercentage: 0,
    isComplete: false,
    hasErrors: false,
    lastError: null,
    fullTranscript: '',
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const shouldListenRef = useRef(false);
  const completedSessionTextRef = useRef('');
  const currentSessionTextRef = useRef('');
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const usingNativeRef = useRef(false);
  const nativeSubsRef = useRef<{ remove?: () => void }[]>([]);
  const isCompleteRef = useRef(false);
  const continueAfterCompleteRef = useRef(false);
  const verificationRef = useRef<VerificationResult | null>(null);
  const recognitionEpochRef = useRef(0);
  const startListeningRef = useRef<(() => Promise<void>) | null>(null);

  const clearRestartTimer = useCallback(() => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const cleanupNativeListeners = useCallback(() => {
    for (const sub of nativeSubsRef.current) {
      try {
        sub?.remove?.();
      } catch {
        // ignore
      }
    }
    nativeSubsRef.current = [];
  }, []);

  // Initialize verse words whenever the verse changes. If the previous
  // verse was recited correctly and auto-continue is on, the microphone
  // stays on: the old recognition session is restarted internally for the
  // new verse so the reader just keeps reciting (user 2026-12-31).
  useEffect(() => {
    const shouldContinue =
      continueAfterCompleteRef.current && shouldListenRef.current;
    continueAfterCompleteRef.current = false;
    clearRestartTimer();
    if (!shouldContinue) {
      shouldListenRef.current = false;
      setIsListening(false);
    }
    setIsSpeechActive(false);
    completedSessionTextRef.current = '';
    currentSessionTextRef.current = '';
    isCompleteRef.current = false;
    finishedWithErrorsRef.current = false;
    setFinishedWithErrors(false);
    recognitionEpochRef.current += 1;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (usingNativeRef.current) {
      stopNativeSpeechRecognition().catch(() => {});
      cleanupNativeListeners();
      usingNativeRef.current = false;
    }

    const words = splitQuranWords(verseText);
    verseWordsRef.current = words;
    const initial = verifyRecitation(words, '');
    verificationRef.current = initial;
    setVerification(initial);
    setTranscript('');
    setLastErrorMsg(null);

    if (shouldContinue) {
      // Fresh internal session for the next verse; isListening stays true
      // so the mic button never appears to close.
      restartTimerRef.current = setTimeout(() => {
        if (shouldListenRef.current && !finishedWithErrorsRef.current) {
          startListeningRef.current?.().catch(() => {});
        }
      }, 120);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verseText, verseKey, clearRestartTimer, cleanupNativeListeners]);

  // Check browser/native support on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as IWindow;
    const SpeechClass = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechClass && !Capacitor.isNativePlatform()) {
      setIsSupported(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    recognitionEpochRef.current += 1;
    clearRestartTimer();
    continueAfterCompleteRef.current = false;
    shouldListenRef.current = false;
    setIsListening(false);
    setIsSpeechActive(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (usingNativeRef.current) {
      stopNativeSpeechRecognition().catch(() => {});
      cleanupNativeListeners();
      usingNativeRef.current = false;
    }
  }, [clearRestartTimer, cleanupNativeListeners]);

  const handleResult = useCallback(
    (newTranscript: string, isFinal = false, strongAlts: string[] = [], allowInterimEnd = false) => {
      if (finishedWithErrorsRef.current) return;
      setTranscript(newTranscript);
      let res = verifyRecitation(verseWordsRef.current, newTranscript);
      // Strong-alternative veto: if the top transcript passes but a
      // nearly-as-confident alternative shows a different (wrong) word in
      // the part already counted correct, trust the alternative: the
      // language model likely auto-corrected a real mispronunciation.
      if (!res.hasErrors && strongAlts.length > 0) {
        for (const altText of strongAlts) {
          const altRes = verifyRecitation(verseWordsRef.current, altText);
          if (
            altRes.hasErrors &&
            altRes.lastError &&
            altRes.lastError.wordIndex < Math.max(res.correctCount, 1)
          ) {
            res = altRes;
            break;
          }
        }
      }
      verificationRef.current = res;
      setVerification(res);

      if (res.lastError && onErrorDetected) {
        onErrorDetected(res.lastError);
      }

      // FINAL BEHAVIOUR (user 2027-01-01): an error during the verse does
      // NOT stop the microphone. The wrong word turns red immediately and
      // listening continues to the end of the verse so every error in the
      // verse is shown red together. Only when the verse ends with errors
      // does the microphone stop (no advance); a fully correct verse
      // advances after one second with the microphone still running.
      // Verse end = every word accounted for (correct or incorrect).
      // If the last word itself is incorrect, wait for the recognizer to
      // finalize so a half-spoken interim word is not judged early.
      if (res.hasErrors && res.totalWords > 0) {
        const reachedEnd = res.words.every(
          (w) => w.status === 'correct' || w.status === 'incorrect'
        );
        const lastWordIncorrect =
          res.words[res.words.length - 1]?.status === 'incorrect';
        if (reachedEnd && (isFinal || (allowInterimEnd && !lastWordIncorrect))) {
          finishedWithErrorsRef.current = true;
          setFinishedWithErrors(true);
          stopListening();
          return;
        }
      }

      if (res.isComplete && !res.hasErrors) {
        isCompleteRef.current = true;
        if (autoContinueOnComplete && shouldListenRef.current) {
          // Correct verse: keep the microphone running. Further results
          // are ignored until the modal advances after one second, then
          // the verse-change effect restarts listening on the next verse.
          continueAfterCompleteRef.current = true;
        } else {
          stopListening();
        }
        if (onComplete) {
          onComplete(res);
        }
      }
    },
    [autoContinueOnComplete, onComplete, onErrorDetected, stopListening]
  );

  const startNativeListenerSession = useCallback(async () => {
    cleanupNativeListeners();
    usingNativeRef.current = true;

    const partialSub = addNativeSpeechListener('onSpeechPartial', (data: { text?: string }) => {
      if (!data?.text || isCompleteRef.current) return;
      const combined = `${completedSessionTextRef.current} ${data.text}`.trim();
      currentSessionTextRef.current = combined;
      setIsSpeechActive(true);
      handleResult(combined, false);
    });

    const resultSub = addNativeSpeechListener(
      'onSpeechResult',
      (data: { text?: string; matches?: string[] }) => {
        if (isCompleteRef.current) return;
        const alts =
          Array.isArray(data?.matches) && data.matches.length > 0
            ? data.matches
            : data?.text
            ? [data.text]
            : [];
        if (alts.length > 0) {
          const best = selectBestAlternativeTranscript(
            verseWordsRef.current,
            completedSessionTextRef.current,
            [alts]
          );
          completedSessionTextRef.current = best;
          currentSessionTextRef.current = best;
          handleResult(best, true);
        }
        setIsSpeechActive(false);
        if (shouldListenRef.current && (!isCompleteRef.current || continueAfterCompleteRef.current) && !finishedWithErrorsRef.current) {
          restartTimerRef.current = setTimeout(() => {
            if (shouldListenRef.current && (!isCompleteRef.current || continueAfterCompleteRef.current) && !finishedWithErrorsRef.current) {
              startNativeSpeechRecognition({ language: 'ar-SA', forceDialog: false }).catch(() => {});
            }
          }, 120);
        } else {
          setIsListening(false);
        }
      }
    );

    const errSub = addNativeSpeechListener('onSpeechError', (data: { message?: string }) => {
      setIsListening(false);
      setIsSpeechActive(false);
      shouldListenRef.current = false;
      if (data?.message) setLastErrorMsg(data.message);
    });

    nativeSubsRef.current = [partialSub, resultSub, errSub];
    setIsListening(true);
    shouldListenRef.current = true;
    setLastErrorMsg(null);
    await startNativeSpeechRecognition({ language: 'ar-SA', forceDialog: false });
  }, [cleanupNativeListeners, handleResult]);

  const startListening = useCallback(async () => {
    if (typeof window === 'undefined') return;

    // After completion or a verse that ended with errors, tapping the
    // mic restarts the tasmee' from the beginning of the verse.
    if (isCompleteRef.current || finishedWithErrorsRef.current) {
      continueAfterCompleteRef.current = false;
      finishedWithErrorsRef.current = false;
      setFinishedWithErrors(false);
      completedSessionTextRef.current = '';
      currentSessionTextRef.current = '';
      isCompleteRef.current = false;
      setTranscript('');
      const initial = verifyRecitation(verseWordsRef.current, '');
      verificationRef.current = initial;
      setVerification(initial);
    }

    if (Capacitor.isNativePlatform()) {
      const granted = await requestNativeAudioPermission();
      if (!granted) {
        setLastErrorMsg('يرجى السماح بالوصول إلى الميكروفون للبدء في الاستماع وتصحيح التلاوة.');
        return;
      }
    }

    const win = window as unknown as IWindow;
    const SpeechClass = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechClass) {
      if (Capacitor.isNativePlatform()) {
        await startNativeListenerSession();
        return;
      }
      setIsSupported(false);
      setLastErrorMsg('المتصفح الحالي لا يدعم التعرف على الصوت المباشر. يُرجى استخدام متصفح حديث مثل Chrome أو Edge أو Safari.');
      return;
    }

    try {
      clearRestartTimer();
      recognitionEpochRef.current += 1;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }

      const createAndStartRecognition = () => {
        const epoch = recognitionEpochRef.current;
        const recognition = new SpeechClass();
        recognition.lang = 'ar-SA';
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 5;

        recognition.onstart = () => {
          setIsListening(true);
          shouldListenRef.current = true;
          setLastErrorMsg(null);
        };

        recognition.onspeechstart = () => {
          setIsSpeechActive(true);
        };

        recognition.onspeechend = () => {
          setIsSpeechActive(false);
        };

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onresult = (event: any) => {
          if (epoch !== recognitionEpochRef.current || isCompleteRef.current) return;
          setIsSpeechActive(true);

          const segments: string[][] = [];
          const altSegments: AltSegment[][] = [];
          for (let i = 0; i < event.results.length; i++) {
            const resultItem = event.results[i];
            const alts: string[] = [];
            const altSeg: AltSegment[] = [];
            const len = Math.min(resultItem.length || 1, 5);
            for (let a = 0; a < len; a++) {
              const t = resultItem[a]?.transcript?.trim();
              if (t && !alts.includes(t)) {
                alts.push(t);
                altSeg.push({ text: t, confidence: resultItem[a]?.confidence || 0 });
              }
            }
            if (alts.length > 0) {
              segments.push(alts);
              altSegments.push(altSeg);
            }
          }

          const bestFull = selectBestAlternativeTranscript(
            verseWordsRef.current,
            completedSessionTextRef.current,
            segments
          );
          currentSessionTextRef.current = bestFull;
          const lastResult = event.results[event.results.length - 1];
          const strongAlts = lastResult?.isFinal
            ? strongAlternativeTranscripts(completedSessionTextRef.current, altSegments)
            : [];
          handleResult(bestFull, Boolean(lastResult?.isFinal), strongAlts, true);
        };

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onerror = (event: any) => {
          if (epoch !== recognitionEpochRef.current) return;
          console.warn('Speech recognition event error:', event.error);
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setLastErrorMsg('يرجى السماح بالوصول إلى الميكروفون للبدء في الاستماع وتصحيح التلاوة.');
            setIsListening(false);
            setIsSpeechActive(false);
            shouldListenRef.current = false;
          } else if (event.error === 'no-speech' || event.error === 'aborted') {
            // Normal pause or intentional stop; keep flow smooth
          } else if (event.error === 'network') {
            setLastErrorMsg('يرجى التحقق من اتصال الإنترنت لضمان دقة التعرف على التلاوة.');
          } else {
            setLastErrorMsg(`تنبيه: ${event.error || 'تعذر التقاط الصوت'}`);
          }
        };

        recognition.onend = () => {
          if (epoch !== recognitionEpochRef.current) return;
          setIsSpeechActive(false);
          // Session ended (pause) with the whole verse accounted for and
          // errors present: the verse is over, so the microphone stops
          // with every error shown red (user 2027-01-01).
          const lastRes = verificationRef.current;
          if (
            shouldListenRef.current &&
            lastRes?.hasErrors &&
            lastRes.totalWords > 0 &&
            lastRes.words.every((w) => w.status === 'correct' || w.status === 'incorrect')
          ) {
            finishedWithErrorsRef.current = true;
            setFinishedWithErrors(true);
            stopListening();
            return;
          }
          // Commit the completed recognition session text cleanly so restarts never drop or duplicate words
          if (currentSessionTextRef.current) {
            completedSessionTextRef.current = currentSessionTextRef.current;
          }

          if (shouldListenRef.current && (!isCompleteRef.current || continueAfterCompleteRef.current) && !finishedWithErrorsRef.current) {
            clearRestartTimer();
            restartTimerRef.current = setTimeout(() => {
              if (shouldListenRef.current && (!isCompleteRef.current || continueAfterCompleteRef.current) && !finishedWithErrorsRef.current) {
                try {
                  createAndStartRecognition();
                } catch {
                  setIsListening(false);
                  shouldListenRef.current = false;
                }
              }
            }, 80);
          } else {
            setIsListening(false);
          }
        };

        recognitionRef.current = recognition;
        recognition.start();
      };

      shouldListenRef.current = true;
      createAndStartRecognition();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setLastErrorMsg('تعذر تشغيل الميكروفون. يرجى التأكد من صلاحيات الميكروفون في المتصفح.');
      setIsListening(false);
    }
  }, [clearRestartTimer, handleResult, startNativeListenerSession]);

  useEffect(() => {
    startListeningRef.current = startListening;
  }, [startListening]);

  const resetRecitation = useCallback(() => {
    stopListening();
    completedSessionTextRef.current = '';
    currentSessionTextRef.current = '';
    isCompleteRef.current = false;
    finishedWithErrorsRef.current = false;
    setFinishedWithErrors(false);
    setTranscript('');
    setLastErrorMsg(null);
    const words = splitQuranWords(verseText);
    verseWordsRef.current = words;
    const initial = verifyRecitation(words, '');
    verificationRef.current = initial;
    setVerification(initial);
  }, [verseText, stopListening]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      recognitionEpochRef.current += 1;
      clearRestartTimer();
      shouldListenRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
      if (usingNativeRef.current) {
        stopNativeSpeechRecognition().catch(() => {});
        cleanupNativeListeners();
      }
    };
  }, [clearRestartTimer, cleanupNativeListeners]);

  return {
    isListening,
    isSpeechActive,
    isSupported,
    transcript,
    verification,
    lastErrorMsg,
    finishedWithErrors,
    startListening,
    stopListening,
    resetRecitation,
  };
}
