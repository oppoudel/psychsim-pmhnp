import { useEffect, useState } from 'react';
import { hashStringToUint32 } from '../engine/deterministicOrder';

/**
 * Optional, off-by-default standardized patient text-to-speech helper backed by
 * the browser's local SpeechSynthesis API (zero network / zero AI calls).
 */
export function usePatientVoice(
  patientName: string,
  latestResponse: string | undefined,
  turnCount: number,
) {
  const supported =
    typeof window !== 'undefined' &&
    typeof window.speechSynthesis !== 'undefined' &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const toggleVoice = () => {
    if (!supported) return;
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        window.speechSynthesis.cancel();
      }
      return next;
    });
  };

  useEffect(() => {
    if (!supported || !voiceEnabled || !latestResponse || turnCount === 0) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(latestResponse);
    const voices = window.speechSynthesis
      .getVoices()
      .filter((v) => v.lang.toLowerCase().startsWith('en'));
    if (voices.length > 0) {
      const idx = hashStringToUint32(patientName) % voices.length;
      utterance.voice = voices[idx];
    }
    utterance.rate = 0.98;
    window.speechSynthesis.speak(utterance);
  }, [supported, voiceEnabled, latestResponse, turnCount, patientName]);

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supported]);

  return { supported, voiceEnabled, toggleVoice };
}
