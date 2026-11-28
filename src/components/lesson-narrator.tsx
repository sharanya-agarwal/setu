"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useT } from "@/lib/i18n";
import { GraduationIcon, PauseIcon, PlayIcon, SpeakerIcon } from "@/components/icons";
import type { GradeBand } from "@/lib/types";
import { createSpeaker, splitSentences, speakableText, voiceSupported, type Speaker } from "@/lib/voice";
import { useVoicePrefs } from "@/lib/use-voice-prefs";

const HUSH_EVENT = "setu:narrator-hush";

/**
 * Stop Setu Didi mid-sentence without turning her off: the current card goes
 * quiet, and if the student is following along she still reads the next card.
 * Called when a video starts playing or a check is answered.
 */
export function hushNarrator(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(HUSH_EVENT));
}

/** Strip the markdown-lite markers (**bold**, *italic*, `code`) so speech reads cleanly. */
const plainText = speakableText;

/** Break a block into speakable sentences (the unit she reads, prefetches and highlights). */
const sentences = splitSentences;

interface NarratorLesson {
  title: string;
  objectives: string[];
  sections: { title: string; body: string }[];
  vocabulary?: { term: string; definition: string }[];
}

interface Chunk {
  text: string;
  /** Index into lesson.sections, if this chunk belongs to a section (drives highlight). */
  sectionIndex?: number;
}

/** Younger learners get a gentler, warmer, slightly higher voice and chattier connective lines. */
function isYoung(band?: GradeBand | null): boolean {
  return band === "g1-2" || band === "g3-5";
}

export function LessonNarrator({
  lesson,
  band,
  onActiveSection,
  card,
}: {
  lesson: NarratorLesson;
  band?: GradeBand | null;
  onActiveSection?: (i: number | null) => void;
  /**
   * Card mode (the interactive lesson player): read only the card on screen.
   * Once the student presses "Read to me", every teaching card (read, trick,
   * picture, video, widget) is read as it appears, until they press Stop.
   * On a "check" card she pauses: the question is theirs to read, and "Read the
   * question" reads it on request. Younger learners (Grades 1-5) hear the
   * question read automatically, because a child who cannot read it yet cannot
   * answer it. `key` must change whenever the card does.
   */
  card?: { key: string; texts: string[]; kind?: "teach" | "check" };
}) {
  const t = useT();
  const [supported, setSupported] = useState(false);
  const [status, setStatus] = useState<"idle" | "playing" | "paused">("idle");
  /** Setu Didi's voice: the natural server voice when available, else the device's best voice. */
  const speakerRef = useRef<Speaker | null>(null);
  const prefs = useVoicePrefs();
  const idxRef = useRef(0);
  /** Card mode: keep reading each new card until the student presses Stop. */
  const followRef = useRef(false);
  /** Mirrors followRef for rendering: between cards the "stop reading cards" control must stay visible. */
  const [following, setFollowingState] = useState(false);
  const setFollowing = (v: boolean) => {
    followRef.current = v;
    setFollowingState(v);
  };

  const young = isYoung(band);
  const cardMode = !!card;
  const cardTexts = card?.texts;
  /** This card waits for the student instead of being read automatically. */
  const cardWaits = cardMode && card?.kind === "check" && !young;
  const cardWaitsRef = useRef(cardWaits);
  cardWaitsRef.current = cardWaits;

  // Build the full script the teacher reads, in order, tagged with section indices.
  const chunks = useMemo<Chunk[]>(() => {
    if (cardTexts) return cardTexts.flatMap((x) => sentences(x)).map((text) => ({ text }));
    const out: Chunk[] = [];
    out.push({ text: `Hi! I'm Setu Didi, your teacher for today.` });
    out.push({ text: `Let's learn about ${plainText(lesson.title)} together!` });
    if (lesson.objectives.length) {
      out.push({ text: young ? `Here's what we'll be able to do by the end.` : `By the end of this lesson, you'll be able to:` });
      for (const o of lesson.objectives) out.push({ text: plainText(o) });
    }
    lesson.sections.forEach((sec, i) => {
      out.push({ text: plainText(sec.title), sectionIndex: i });
      for (const sen of sentences(sec.body)) out.push({ text: sen, sectionIndex: i });
      if (young && i < lesson.sections.length - 1) out.push({ text: "Got it? Let's keep going!", sectionIndex: i });
    });
    if (lesson.vocabulary && lesson.vocabulary.length) {
      out.push({ text: young ? `Now some special words to remember.` : `Some key words to remember:` });
      for (const v of lesson.vocabulary) out.push({ text: `${plainText(v.term)}. ${plainText(v.definition)}` });
    }
    out.push({
      text: young
        ? `Great listening! Now let's try some questions together. You can do it!`
        : `Nice work. Now let's put it into practice with some questions.`,
    });
    return out;
  }, [lesson, young, cardTexts]);

  // One speaker per narrator. It plays the natural server voice when there is one
  // and the device's best voice otherwise; unmounting stops it.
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

  /** The student's voice and speed from Settings, read at the moment reading starts. */
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;

  const speakFrom = useCallback(
    (start: number) => {
      const sp = speakerRef.current;
      if (!sp) return;
      const script = chunks.slice(start);
      sp.speak(
        script.map((c) => c.text),
        {
          voice: prefsRef.current.voice,
          rate: prefsRef.current.rate,
          young,
          onSentence: (i) => {
            idxRef.current = start + i;
            onActiveSection?.(script[i]?.sectionIndex ?? null);
          },
          onEnd: () => {
            setStatus("idle");
            onActiveSection?.(null);
            idxRef.current = 0;
          },
        },
      );
    },
    [chunks, young, onActiveSection]
  );

  // Card mode: a new card cancels the old one and, if the student is following
  // along, starts reading the new one. The latest speakFrom is read through a ref
  // so this runs on card changes only.
  const speakFromRef = useRef(speakFrom);
  speakFromRef.current = speakFrom;
  const cardKey = card?.key;
  useEffect(() => {
    if (!cardMode || !speakerRef.current) return;
    speakerRef.current.stop();
    if (!followRef.current || cardWaitsRef.current) {
      setStatus("idle");
      return;
    }
    setStatus("playing");
    // Start once the new card has rendered.
    const timer = setTimeout(() => {
      if (followRef.current) speakFromRef.current(0);
    }, 150);
    return () => clearTimeout(timer);
  }, [cardKey, cardMode]);

  // A hush (a video started, a check answered): stop this card, keep following.
  useEffect(() => {
    if (!cardMode || typeof window === "undefined") return;
    const onHush = () => {
      speakerRef.current?.stop();
      setStatus("idle");
    };
    window.addEventListener(HUSH_EVENT, onHush);
    return () => window.removeEventListener(HUSH_EVENT, onHush);
  }, [cardMode]);

  /** "Read the question": read the current card once, on request, without changing follow mode. */
  function readThisCard() {
    setStatus("playing");
    speakFrom(0);
  }

  function play() {
    if (cardMode) setFollowing(true);
    setStatus("playing");
    speakFrom(0);
  }
  function pause() {
    speakerRef.current?.pause();
    setStatus("paused");
  }
  function resume() {
    speakerRef.current?.resume();
    setStatus("playing");
  }
  function stop() {
    setFollowing(false);
    speakerRef.current?.stop();
    setStatus("idle");
    onActiveSection?.(null);
    idxRef.current = 0;
  }

  if (!supported) return null;

  return (
    // A quiet row, not a banner: the lesson card is the hero (DESIGN.md v2 > Lesson page chrome).
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[var(--radius-card)] border border-[var(--hairline-strong)] px-3 py-2.5 sm:px-4">
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
          status === "playing" ? "bg-royal-500 on-accent" : "bg-royal-500/10 text-royal-300"
        }`}
      >
        {status === "playing" ? <SpeakerIcon className="h-[18px] w-[18px]" /> : <GraduationIcon className="h-[18px] w-[18px]" />}
      </span>
      <div className="min-w-0 flex-1 basis-40">
        <div className="text-[0.8125rem] font-semibold text-white">{t("learn.setuDidi", "Setu Didi — your AI teacher")}</div>
        <div className="t-meta" aria-live="polite">
          {cardMode
            ? status === "idle"
              ? following
                ? card?.kind === "check"
                  ? t("player.narratorYourTurn", "Your turn. I'll wait while you answer, then read the next card.")
                  : t("player.narratorNext", "Press Continue and I'll read the next card.")
                : t("player.narratorIdle", "Prefer to listen? I'll read each card aloud.")
              : status === "paused"
                ? t("learn.narratorPaused", "Paused — press resume when you're ready.")
                : t("player.narratorPlaying", "Reading this card…")
            : status === "idle"
              ? young
                ? t("learn.narratorYoung", "I'll read the whole lesson out loud for you — just press play!")
                : t("learn.narratorIdle", "Prefer to listen? I'll read this lesson aloud.")
              : status === "paused"
                ? t("learn.narratorPaused", "Paused — press resume when you're ready.")
                : t("learn.narratorPlaying", "Reading the lesson… follow along below")}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {status === "idle" && !(cardMode && following) && (
          <button type="button" onClick={play} className="btn-secondary btn-sm">
            <PlayIcon className="h-4 w-4 shrink-0" /> {t("learn.readToMe", "Read to me")}
          </button>
        )}
        {status === "idle" && cardMode && following && card?.kind === "check" && card.texts.length > 0 && (
          <button type="button" onClick={readThisCard} className="btn-secondary btn-sm">
            <SpeakerIcon className="h-4 w-4 shrink-0" /> {t("player.readQuestion", "Read the question")}
          </button>
        )}
        {status === "idle" && cardMode && following && (
          // Between cards: reading has finished but will start again on the next
          // card. This is the way to say "no more".
          <button type="button" onClick={stop} className="btn-text btn-sm">
            {t("player.stopReading", "Stop reading cards")}
          </button>
        )}
        {status === "playing" && (
          <button type="button" onClick={pause} className="btn-secondary btn-sm">
            <PauseIcon className="h-4 w-4 shrink-0" /> {t("learn.pause", "Pause")}
          </button>
        )}
        {status === "paused" && (
          <button type="button" onClick={resume} className="btn-secondary btn-sm">
            <PlayIcon className="h-4 w-4 shrink-0" /> {t("learn.resume", "Resume")}
          </button>
        )}
        {status !== "idle" && (
          <button type="button" onClick={stop} className="btn-text btn-sm">
            {t("learn.stop", "Stop")}
          </button>
        )}
      </div>
    </div>
  );
}
