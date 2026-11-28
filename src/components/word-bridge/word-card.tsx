"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon, PauseIcon, PlayIcon, SpeakerIcon } from "@/components/icons";
import { deviceVoiceFor } from "@/lib/voice";
import { cardTagKey, type StudentWordCard } from "@/lib/word-bridge";
import { useWbT } from "@/lib/word-bridge-i18n";
import { clipUrl } from "./use-word-cards";

/** What a tapped word opens: the teacher-approved card, or the lesson's own glossary entry. */
export interface WordEntry {
  termIndex: number;
  card?: StudentWordCard;
  glossary: { hiTerm: string; hiDefinition: string; enTerm: string; enDefinition: string };
}

/** Speak Hindi on the device's own voice (works offline when the phone has a Hindi voice). */
function useDeviceSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [problem, setProblem] = useState<"noHindi" | "none" | null>(null);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  function speak(text: string) {
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (!synth) return setProblem("none");
    synth.cancel();
    const { voice, hindi } = deviceVoiceFor(text);
    if (hindi && !voice) return setProblem("noHindi");
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || (hindi ? "hi-IN" : "en-IN");
    u.rate = 0.9;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setProblem(null);
    setSpeaking(true);
    synth.speak(u);
  }
  function stop() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }
  return { speak, stop, speaking, problem };
}

export function WordCardSheet({ entry, onClose }: { entry: WordEntry; onClose: () => void }) {
  const w = useWbT();
  const { card, glossary } = entry;
  const { speak, stop, speaking, problem } = useDeviceSpeech();
  const [clipState, setClipState] = useState<"idle" | "loading" | "playing" | "missing">("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      audioRef.current?.pause();
    };
  }, [onClose]);

  const hiTerm = card?.hiTerm || glossary.hiTerm || glossary.enTerm;
  const enTerm = card?.enTerm || glossary.enTerm;
  const meaning = card?.simpleHi || glossary.hiDefinition;
  const tag = card ? cardTagKey({ status: "approved", origin: card.origin, editedByTeacher: card.editedByTeacher }) : { key: "wb.tag.glossary", en: "From the lesson glossary" };

  async function playClip() {
    if (!card?.audio) return;
    if (clipState === "playing") {
      audioRef.current?.pause();
      setClipState("idle");
      return;
    }
    setClipState("loading");
    const src = await clipUrl(card.audio.url);
    if (!src) return setClipState("missing");
    const a = new Audio(src);
    audioRef.current = a;
    a.onended = () => setClipState("idle");
    a.onerror = () => setClipState("missing");
    await a.play().then(() => setClipState("playing")).catch(() => setClipState("idle"));
  }

  const spoken = [hiTerm, meaning, card?.exampleHi].filter(Boolean).join("। ");

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center" role="presentation">
      <button type="button" aria-label={w("wb.card.close", "Close")} className="absolute inset-0 bg-black/40" onClick={onClose} tabIndex={-1} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="word-card-title"
        className="glass-raised relative w-full max-w-[440px] rounded-t-[var(--radius-card,16px)] p-5 sm:rounded-[var(--radius-card,16px)] sm:p-6"
      >
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <span className={`chip ${card ? "!border-mint-400/30 !bg-mint-400/10 !text-mint-300" : ""}`}>{w(tag.key, tag.en)}</span>
            <h2 id="word-card-title" lang="hi" className="t-h1 mt-2 break-words">
              {hiTerm}
            </h2>
            {enTerm && (
              <p className="t-meta mt-0.5" lang="en">
                {w("wb.card.english", "In English")}: <span className="font-medium text-gray-300">{enTerm}</span>
              </p>
            )}
            {card?.homeTerm && (
              <p className="t-meta mt-0.5">
                {w("wb.card.home", "In {lang}", { lang: card.homeLanguage || w("wb.card.homeFallback", "your home language") })}:{" "}
                <span className="font-medium text-gray-300">{card.homeTerm}</span>
              </p>
            )}
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="btn-ghost btn-sm !px-2" aria-label={w("wb.card.close", "Close")}>
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {meaning && (
          <div className="mt-4">
            <h3 className="t-label">{w("wb.card.meaning", "In simple words")}</h3>
            <p lang="hi" className="t-read mt-1">
              {meaning}
            </p>
          </div>
        )}
        {card?.exampleHi && (
          <div className="mt-3">
            <h3 className="t-label">{w("wb.card.example", "In everyday life")}</h3>
            <p lang="hi" className="t-read mt-1">
              {card.exampleHi}
            </p>
          </div>
        )}
        {!card && glossary.enDefinition && (
          <p className="t-meta mt-3" lang="en">
            {glossary.enDefinition}
          </p>
        )}
        {!card && <p className="t-meta mt-3">{w("wb.card.glossaryNote", "Your teacher hasn't checked a card for this word yet, so this is the lesson's own meaning.")}</p>}

        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" className="btn-secondary btn-sm" onClick={() => (speaking ? stop() : speak(spoken))}>
            {speaking ? <PauseIcon className="h-4 w-4" /> : <SpeakerIcon className="h-4 w-4" />}
            {speaking ? w("wb.card.stop", "Stop") : w("wb.card.hear", "Hear it")}
          </button>
          {card?.audio && (
            <button type="button" className="btn-primary btn-sm" onClick={playClip} disabled={clipState === "loading"}>
              {clipState === "playing" ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
              {w("wb.card.teacherClip", "Teacher's voice: {lang}", { lang: card.audio.language })}
            </button>
          )}
        </div>
        {problem === "noHindi" && <p className="t-meta mt-2">{w("wb.card.noHindiVoice", "This phone has no Hindi voice. Try reading the word, or ask your teacher.")}</p>}
        {problem === "none" && <p className="t-meta mt-2">{w("wb.card.noVoice", "Read-aloud doesn't work on this phone.")}</p>}
        {clipState === "missing" && (
          <p className="t-meta mt-2">{w("wb.card.clipOffline", "Your teacher's clip isn't saved on this phone yet. Play it once when you have internet.")}</p>
        )}
      </div>
    </div>
  );
}
