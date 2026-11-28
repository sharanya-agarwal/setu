"use client";

import { useEffect, useRef, useState } from "react";
import { useSetu } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { useCapabilities } from "@/lib/capabilities";
import { studentBand } from "@/lib/band";
import { GlassCard, SectionTitle } from "@/components/ui";
import { CheckIcon, SpeakerIcon } from "@/components/icons";
import { VOICE_SAMPLE, createSpeaker, roboticVoiceAllowed, setRoboticVoiceAllowed, voiceSupported, type Speaker } from "@/lib/voice";
import { useVoicePrefs } from "@/lib/use-voice-prefs";
import { DEFAULT_SETU_DIDI_VOICE, SETU_DIDI_VOICES, VOICE_RATES, type TtsVoice } from "@/lib/voice-shared";

/**
 * Settings: which voice Setu Didi reads with, and how fast. Saved in the student's
 * personalization, so it follows them to every device. "Hear it" plays a short
 * sample in that voice (the device's own voice when the natural ones are off).
 */
export function VoiceSettings() {
  const [roboticOk, setRoboticOk] = useState(false);
  useEffect(() => setRoboticOk(roboticVoiceAllowed()), []);
  const { state, update } = useSetu();
  const { lang, t } = useLanguage();
  const caps = useCapabilities();
  const prefs = useVoicePrefs();
  const chosen: TtsVoice = prefs.voice ?? DEFAULT_SETU_DIDI_VOICE;
  const young = ["g1-2", "g3-5"].includes(studentBand(state));

  const speakerRef = useRef<Speaker | null>(null);
  const [supported, setSupported] = useState(false);
  /** Which voice's sample is playing, if any. */
  const [sampling, setSampling] = useState<TtsVoice | null>(null);

  useEffect(() => {
    if (!voiceSupported()) return;
    const sp = createSpeaker();
    speakerRef.current = sp;
    setSupported(true);
    return () => {
      sp.stop();
      if (speakerRef.current === sp) speakerRef.current = null;
    };
  }, []);

  function sample(voice: TtsVoice, rate = prefs.rate, toggle = true) {
    const sp = speakerRef.current;
    if (!sp) return;
    if (toggle && sampling === voice) {
      sp.stop();
      setSampling(null);
      return;
    }
    setSampling(voice);
    sp.speak([VOICE_SAMPLE], { voice, rate, young, onEnd: () => setSampling(null) });
  }

  function chooseVoice(voice: TtsVoice) {
    update((s) => ({ ...s, personalization: { ...s.personalization, setuDidiVoice: voice } }));
  }

  function chooseRate(rate: number) {
    update((s) => ({ ...s, personalization: { ...s.personalization, voiceRate: rate } }));
    // Let them hear the new speed straight away.
    sample(chosen, rate, false);
  }

  if (!supported) return null;

  return (
    <GlassCard className="space-y-4 p-6">
      <SectionTitle>{t("settings.voice", "Setu Didi's voice")}</SectionTitle>
      <p className="t-meta">
        {t("settings.voiceHelp", "Choose how Setu Didi, your AI tutor, sounds when she reads to you.")}
      </p>

      <div role="radiogroup" aria-label={t("settings.voice", "Setu Didi's voice")} className="grid gap-3 sm:grid-cols-3">
        {SETU_DIDI_VOICES.map((v) => {
          const active = chosen === v.id;
          const playing = sampling === v.id;
          return (
            <div
              key={v.id}
              className={`flex flex-col gap-2 rounded-[var(--radius-control)] border p-3 transition ${
                active ? "border-royal-500 bg-royal-500/[0.06] shadow-[inset_0_0_0_1px_var(--c-royal-500)]" : "border-[var(--hairline-strong)] bg-[var(--c-surface)] hover:border-royal-500/45"
              }`}
            >
              <button
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => chooseVoice(v.id)}
                className="flex min-h-11 items-center gap-2 rounded-lg text-left"
              >
                <span
                  aria-hidden
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    active ? "on-accent border-royal-500 bg-royal-500" : "border-[var(--hairline-strong)]"
                  }`}
                >
                  {active && <CheckIcon className="h-3 w-3" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white">{lang === "hi" ? v.labelHi : v.label}</span>
                  <span className="block text-xs text-gray-500">{lang === "hi" ? v.noteHi : v.note}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => sample(v.id)}
                aria-pressed={playing}
                className="btn-secondary btn-sm"
              >
                <SpeakerIcon className="h-4 w-4 shrink-0" />{" "}
                {playing ? t("learn.stop", "Stop") : t("settings.hearIt", "Hear it")}
              </button>
            </div>
          );
        })}
      </div>

      {!caps.tts && (
        <div className="space-y-2">
          <p className="text-xs text-gray-500">
            {t(
              "settings.voiceDevice2",
              "Her natural voices are not switched on yet. If this device only has a robotic-sounding voice, Setu Didi shows her words as captions instead of speaking.",
            )}
          </p>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-gray-300">
            <input
              type="checkbox"
              className="h-5 w-5 accent-[var(--c-royal-500,#5b3fd4)]"
              checked={roboticOk}
              onChange={(e) => {
                setRoboticVoiceAllowed(e.target.checked);
                setRoboticOk(e.target.checked);
              }}
            />
            {t("settings.voiceRobotic", "Use this device's own voice anyway")}
          </label>
        </div>
      )}

      <div className="space-y-2">
        <div className="t-label">{t("settings.voiceSpeed", "Speed")}</div>
        <div className="flex flex-wrap gap-2">
          {VOICE_RATES.map((r) => {
            const active = Math.abs(prefs.rate - r.value) < 0.01;
            return (
              <button
                key={r.value}
                type="button"
                aria-pressed={active}
                onClick={() => chooseRate(r.value)}
                className="pick min-w-24"
              >
                {active && <CheckIcon className="h-3.5 w-3.5 text-royal-500" />}
                {lang === "hi" ? r.labelHi : r.label}
              </button>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}
