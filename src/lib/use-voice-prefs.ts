"use client";

import { useSetu } from "@/lib/store";
import { clampRate, isTtsVoice, type TtsVoice } from "@/lib/voice-shared";

/** The student's chosen voice and speed for Setu Didi (Settings), ready to pass to speak(). */
export function useVoicePrefs(): { voice?: TtsVoice; rate: number } {
  const { state } = useSetu();
  const p = state.personalization;
  return {
    voice: isTtsVoice(p?.setuDidiVoice) ? p.setuDidiVoice : undefined,
    rate: clampRate(p?.voiceRate),
  };
}
