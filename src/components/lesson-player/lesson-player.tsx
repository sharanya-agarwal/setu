"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useSetu } from "@/lib/store";
import { useLanguage, useT } from "@/lib/i18n";
import { renderRich } from "@/lib/rich";
import { LessonNarrator, hushNarrator } from "@/components/lesson-narrator";
import { GlassCard } from "@/components/ui";
import { ActionBar, FocusTopBar } from "@/components/learn-chrome";
import { ChunkedText } from "@/components/reading-comfort";
import {
  ArrowRightIcon,
  BoltIcon,
  BookIcon,
  CheckIcon,
  ChevronLeftIcon,
  CloseIcon,
  FileIcon,
  QuestionIcon,
  RefreshIcon,
  TargetIcon,
} from "@/components/icons";
import type { GradeBand, Lesson, LessonSection } from "@/lib/types";
import { SECTION_META } from "./section-meta";
import { AnnounceContext, CHECK_LABEL, CheckView, shuffleIdx, type Resolved } from "./checks";
import { readPosition, writePosition, type CheckOutcome } from "./storage";
import { ImageCard, TrickCard, VideoCard, WidgetCard } from "./media";
import { hindiForRead, speakable, stepKey } from "./text";
import { challengeView } from "./challenge";
import { challengeKey, hasChallenge, isCheck, isChoice, isChoiceAsk, isGated, needsOutcome, type BarFigure, type LessonChecks, type LessonStep } from "./types";

/**
 * The interactive lesson: one card at a time, a check after every idea.
 *
 * Read cards are slices of the lesson's own sections; checks block Continue until
 * they are answered (or revealed after two tries). Check answers are learning
 * checks, not assessment — they award a little XP (once per check, ever, per
 * student per browser) and never touch mastery, skill stats, mistakes or the
 * review queue. The end-of-lesson practice, hint ladder and completion flow are
 * untouched and still live in the lesson page; this component hands over with
 * onStartPractice.
 *
 * A widget challenge (types.ts) is recorded exactly like a check, in its own slot
 * (challengeKey(stepKey)) next to the card's question: XP once ever, never mastery.
 */

/** XP for a check: deliberately small next to practice (10 per question) and completion (25). */
const XP_FIRST_TRY = 2;
const XP_SECOND_TRY = 1;

type DisplayLesson = Pick<Lesson, "title" | "objectives" | "sections" | "vocabulary">;

export function LessonPlayer({
  subjectId,
  lessonId,
  checks,
  lesson,
  sourceSections,
  band,
  questionsCount,
  adaptiveNote,
  chrome,
  intro,
  onStartPractice,
  onShowText,
}: {
  subjectId: string;
  lessonId: string;
  checks: LessonChecks;
  /** The lesson as displayed (Hindi where the pack has it). */
  lesson: DisplayLesson;
  /** The canonical English sections — read cards are matched against these. */
  sourceSections: LessonSection[];
  band: GradeBand | null;
  questionsCount: number;
  adaptiveNote?: ReactNode;
  /** The focus-mode top bar's contents (learn-chrome.tsx): where (x) goes, and the title. */
  chrome: { exitHref: string; exitLabel: string; context?: string; title: string };
  /** Shown above the narrator: the lesson's framing line. */
  intro?: ReactNode;
  onStartPractice: () => void;
  onShowText: () => void;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const { awardXp, markLessonStarted, user, ready, state } = useSetu();
  const reduce = useReducedMotion();
  const steps = checks.steps;
  const total = steps.length;
  const userId = user?.id ?? null;
  const completedBefore = !!state.lessonProgress[lessonId]?.completed;

  /** Content keys: saved progress follows the step, not its position (storage.ts). */
  const keys = useMemo(() => steps.map(stepKey), [steps]);
  /**
   * The on-screen order of every choice check's options, chosen once per lesson
   * visit and shared by the check and the read-aloud, so Setu Didi reads the
   * options in the order the student sees them.
   */
  const orders = useMemo(
    () =>
      steps.map((s) =>
        isChoice(s)
          ? shuffleIdx(s.options.length)
          : s.kind === "widget" && s.question
            ? shuffleIdx(s.question.options.length)
            : undefined
      ),
    [steps]
  );
  /** The same for a multiple-choice challenge ask (a card can have a question too). */
  const challengeOrders = useMemo(
    () =>
      steps.map((s) => {
        if (!hasChallenge(s) || !isChoiceAsk(s.challenge.ask)) return undefined;
        const n = s.challenge.ask.options.length;
        // keepOrder: lettered options (A-D stages) read as a mistake when shuffled.
        return s.challenge.ask.keepOrder ? Array.from({ length: n }, (_, k) => k) : shuffleIdx(n);
      }),
    [steps]
  );

  const [loaded, setLoaded] = useState(false);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [outcomes, setOutcomes] = useState<Record<number, Resolved>>({});
  /** Widget challenges, by step index (their own slot: a card can also have a question). */
  const [challenges, setChallenges] = useState<Record<number, Resolved>>({});
  const [xpGiven, setXpGiven] = useState<string[]>([]);
  const [resumed, setResumed] = useState(false);
  const [finishedBefore, setFinishedBefore] = useState(false);
  const [glossary, setGlossary] = useState(false);
  const [objectivesOpen, setObjectivesOpen] = useState(false);
  const [sessionXp, setSessionXp] = useState(0);
  const [live, setLive] = useState("");

  const rootRef = useRef<HTMLDivElement>(null);
  const navigated = useRef(false);
  const justResolved = useRef(false);

  // Restore the saved position once we know who is signed in (client only, after
  // mount, so SSR markup is stable). Runs again if the student changes.
  useEffect(() => {
    if (!ready) return;
    const saved = readPosition(userId, subjectId, lessonId);
    let at = 0;
    const restored: Record<number, Resolved> = {};
    const restoredChallenges: Record<number, Resolved> = {};
    if (saved) {
      at = saved.at === "end" ? total : Math.max(0, keys.indexOf(saved.at));
      keys.forEach((k, n) => {
        const v = saved.done[k];
        if (v && needsOutcome(steps[n])) restored[n] = { outcome: v, xp: 0 };
        const c = saved.done[challengeKey(k)];
        if (c && hasChallenge(steps[n])) restoredChallenges[n] = { outcome: c, xp: 0 };
      });
    }
    // Paid-XP records of steps (and their challenges) that still exist.
    const live = new Set(keys.flatMap((k) => [k, challengeKey(k)]));
    setI(at);
    setResumed(at > 0);
    setOutcomes(restored);
    setChallenges(restoredChallenges);
    setXpGiven(saved ? saved.xp.filter((k) => live.has(k)) : []);
    setFinishedBefore(!!saved?.finished);
    setSessionXp(0);
    setLoaded(true);
  }, [ready, userId, subjectId, lessonId, keys, steps, total]);

  const doneByKey = useCallback(
    (o: Record<number, Resolved>, c: Record<number, Resolved>) => {
      const done: Record<string, CheckOutcome> = {};
      for (const [k, v] of Object.entries(o)) {
        const key = keys[Number(k)];
        if (key) done[key] = v.outcome;
      }
      for (const [k, v] of Object.entries(c)) {
        const key = keys[Number(k)];
        if (key) done[challengeKey(key)] = v.outcome;
      }
      return done;
    },
    [keys]
  );

  // Persist on every move / answer.
  useEffect(() => {
    if (!loaded) return;
    writePosition(userId, subjectId, lessonId, {
      s: 2,
      at: i >= total ? "end" : keys[i],
      done: doneByKey(outcomes, challenges),
      xp: xpGiven,
      finished: finishedBefore,
    });
  }, [loaded, i, outcomes, challenges, xpGiven, finishedBefore, userId, subjectId, lessonId, keys, total, doneByKey]);

  const step = i < total ? steps[i] : undefined;
  const atEnd = i >= total;
  const canContinue =
    atEnd ||
    (!!step && (!isGated(step) || ((!needsOutcome(step) || !!outcomes[i]) && (!hasChallenge(step) || !!challenges[i]))));

  const go = useCallback(
    (delta: 1 | -1) => {
      setDir(delta);
      setResumed(false);
      navigated.current = true;
      setI((cur) => Math.max(0, Math.min(total, cur + delta)));
    },
    [total]
  );

  const finish = useCallback(() => {
    // Next visit starts from card 1, with the checks still shown as answered so
    // revising is a quick run of Continue (Start over really resets). XP already
    // paid stays paid.
    writePosition(userId, subjectId, lessonId, {
      s: 2,
      at: keys[0] ?? "end",
      done: doneByKey(outcomes, challenges),
      xp: xpGiven,
      finished: true,
    });
    onStartPractice();
  }, [userId, subjectId, lessonId, keys, doneByKey, outcomes, challenges, xpGiven, onStartPractice]);

  const next = useCallback(() => {
    if (!canContinue) return;
    if (atEnd) finish();
    else go(1);
  }, [canContinue, atEnd, finish, go]);

  const back = useCallback(() => {
    if (i > 0) go(-1);
  }, [i, go]);

  // After a move: bring the top of the player back into view on a long card
  // (clear of the 59px focus top bar).
  useEffect(() => {
    if (!navigated.current) return;
    const root = rootRef.current;
    if (root) {
      const top = root.getBoundingClientRect().top;
      if (top < 64) window.scrollTo({ top: window.scrollY + top - 76, behavior: reduce ? "auto" : "smooth" });
    }
  }, [i, reduce]);

  // After a check settles: on a phone the outcome panel can sit under the sticky
  // bottom bar (and the tutor button above it). Scroll just enough to bring the
  // outcome above the bar, without pushing its top under the top bar.
  useEffect(() => {
    if (!justResolved.current) return;
    justResolved.current = false;
    const raf = requestAnimationFrame(() => {
      // The LAST outcome: on a challenge card the challenge's outcome (settled first,
      // above) is already there when the question below it settles.
      const all = rootRef.current?.querySelectorAll<HTMLElement>("[data-outcome]");
      const outcome = all && all.length ? all[all.length - 1] : null;
      if (!outcome) return;
      const box = outcome.getBoundingClientRect();
      const barTop = window.innerHeight - 80 - 16;
      const overflow = box.bottom - barTop;
      if (overflow <= 0) return;
      const room = Math.max(0, box.top - 76);
      const by = Math.min(overflow, room);
      if (by > 0) window.scrollBy({ top: by, behavior: reduce ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  }, [outcomes, challenges, reduce]);

  // Focus each NEW card's heading once it mounts (after the exit animation), so
  // screen readers announce it and Enter continues. A stable callback ref runs only
  // on mount/unmount — answering inside a card never yanks focus out of an input.
  const cardRef = useCallback((el: HTMLDivElement | null) => {
    if (!el || !navigated.current) return;
    const target = el.querySelector<HTMLElement>("[data-card-focus]") ?? el;
    target.focus({ preventScroll: true });
  }, []);

  // One live region, always mounted: checks speak their feedback through it.
  const liveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const announce = useCallback((msg: string) => {
    if (liveTimer.current) clearTimeout(liveTimer.current);
    setLive("");
    // Clear first, then set: the same words twice in a row are still announced.
    liveTimer.current = setTimeout(() => setLive(msg), 60);
  }, []);
  useEffect(() => () => {
    if (liveTimer.current) clearTimeout(liveTimer.current);
  }, []);

  // Keyboard: Enter / Space / Right arrow continue, Left arrow goes back. Typing
  // in a field and pressing a focused button keep their normal behaviour.
  const keyRef = useRef({ next, back, canContinue });
  keyRef.current = { next, back, canContinue };
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el?.isContentEditable) return;
      const onControl = tag === "BUTTON" || tag === "A" || tag === "SUMMARY";
      if (e.key === "ArrowRight") {
        e.preventDefault();
        keyRef.current.next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        keyRef.current.back();
      } else if ((e.key === "Enter" || e.key === " ") && !onControl && keyRef.current.canContinue) {
        // Only claim Space when it does something; otherwise it still scrolls the page.
        e.preventDefault();
        keyRef.current.next();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Swipe: left = continue, right = back. Horizontal and deliberate only, so
  // scrolling a long card never turns the page.
  const touch = useRef<{ x: number; y: number } | null>(null);
  function onTouchStart(e: TouchEvent) {
    // A drag on a slider, number line or video is that control's, not a page turn.
    if ((e.target as HTMLElement | null)?.closest?.("[data-no-swipe], input, iframe")) {
      touch.current = null;
      return;
    }
    const p = e.touches[0];
    touch.current = p ? { x: p.clientX, y: p.clientY } : null;
  }
  function onTouchEnd(e: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    const p = e.changedTouches[0];
    if (!start || !p) return;
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) next();
    else back();
  }

  /** Settle a step's check (or, with part "challenge", its widget challenge). */
  function resolve(index: number, outcome: CheckOutcome, firstTry: boolean, part?: "challenge") {
    const slot = part === "challenge" ? challenges : outcomes;
    if (slot[index]) return;
    // The student has answered: Setu Didi stops talking over the outcome.
    hushNarrator();
    // Work done here keeps this unit open if the student later reorders units.
    markLessonStarted(lessonId);
    const k = keys[index] && (part === "challenge" ? challengeKey(keys[index]) : keys[index]);
    let xp = 0;
    if (outcome === "right" && k && !xpGiven.includes(k)) {
      xp = firstTry ? XP_FIRST_TRY : XP_SECOND_TRY;
      awardXp(xp);
      setXpGiven((g) => [...g, k]);
      setSessionXp((s) => s + xp);
    }
    justResolved.current = true;
    (part === "challenge" ? setChallenges : setOutcomes)((o) => ({ ...o, [index]: { outcome, xp } }));
  }

  function startOver() {
    setOutcomes({});
    setChallenges({});
    setResumed(false);
    setFinishedBefore(false);
    setDir(-1);
    navigated.current = true;
    setI(0);
  }

  // What the read card shows: Hindi where a matching chunk exists, else the
  // English slice — and then the English title too, so one card never mixes a
  // Hindi heading with English text.
  const readView = useMemo(() => {
    if (step?.kind === "trick") {
      const body = lang === "hi" && step.hi?.trim() ? step.hi : step.body;
      return { body, title: step.title, sectionTitle: sourceSections[step.sectionIndex]?.title ?? "" };
    }
    if (!step || step.kind !== "read") return undefined;
    const enSection = sourceSections[step.sectionIndex];
    const english = {
      body: step.body,
      title: step.title ?? (step.part === 0 ? enSection?.title : undefined),
      sectionTitle: enSection?.title ?? "",
    };
    if (lang !== "hi") return english;
    const hiSection = lesson.sections[step.sectionIndex];
    const hi = hindiForRead(step, enSection?.body ?? "", hiSection?.body);
    if (hi === null) return english;
    return {
      body: hi,
      title: step.title ?? (step.part === 0 ? hiSection?.title : undefined),
      sectionTitle: hiSection?.title ?? english.sectionTitle,
    };
  }, [step, lang, sourceSections, lesson.sections]);

  // A widget challenge's scenario, in the display language: Setu Didi reads it with the card.
  const challengeScenario = hasChallenge(step) ? challengeView(step.challenge, lang).scenario : undefined;

  const narration = useMemo(
    () => ({
      key: `${lessonId}:${i}`,
      texts: atEnd
        ? [t("player.readyTitle", "That's the lesson done."), t("player.readyBody", "Now try the practice questions — these are the ones that count towards your mastery.")]
        : speakable(step, readView?.title, readView?.body ?? challengeScenario, orders[i], {
            trueOrFalse: t("player.trueFalse", "True or false?"),
            ratioTo: t("player.ratioTo", "to"),
            trick: {
              shortcut: t("player.trickShortcut", "Quick trick"),
              memory: t("player.trickMemory", "Remember it"),
              mistake: t("player.trickMistake", "Watch out"),
            },
            videoIntro: t("player.videoIntro", "Here's a short video from {channel}: {title}. Tap play when you're ready."),
            challenge: t("challenge.label", "Challenge"),
          }),
      kind: narrationKind(step),
    }),
    [lessonId, i, atEnd, step, readView, challengeScenario, orders, t]
  );

  const showSkip = loaded && !atEnd && (finishedBefore || completedBefore);
  const answeredAny = Object.keys(outcomes).length > 0 || Object.keys(challenges).length > 0;
  const hasVocab = !!lesson.vocabulary && lesson.vocabulary.length > 0;

  // Escape closes the key-words popover.
  useEffect(() => {
    if (!glossary) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setGlossary(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [glossary]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Focus-mode top bar: (x), the title, key words, the step count and progress. */}
      <FocusTopBar
        exitHref={chrome.exitHref}
        exitLabel={chrome.exitLabel}
        context={chrome.context}
        title={chrome.title}
        count={`${atEnd ? total : i + 1} of ${total}`}
        progress={Math.min(1, (i + (canContinue && !atEnd ? 1 : 0)) / total)}
        progressLabel={t("player.progress", "Lesson progress")}
        tools={
          hasVocab ? (
            <button
              type="button"
              onClick={() => setGlossary((g) => !g)}
              aria-expanded={glossary}
              aria-controls="lesson-key-words"
              aria-label={t("player.keyWords", "Key words")}
              className={`flex h-11 shrink-0 items-center gap-1.5 rounded-[var(--radius-control)] px-2.5 text-[0.8125rem] font-medium transition-colors hover:bg-[var(--c-sunken)] ${
                glossary ? "bg-[var(--c-sunken)] text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              <BookIcon className="h-[18px] w-[18px] shrink-0" />
              <span className="hidden md:inline">{t("player.keyWords", "Key words")}</span>
            </button>
          ) : undefined
        }
      />

      {/* Key words: a popover under the top bar, so it opens where the button is. */}
      {glossary && lesson.vocabulary && (
        <div className="fixed inset-x-0 top-[calc(var(--va,0px)+3.6875rem)] z-30 px-3 pt-2">
          <div
            id="lesson-key-words"
            role="dialog"
            aria-label={t("learn.keyVocabulary", "Key vocabulary")}
            className="float mx-auto max-h-[min(60vh,28rem)] max-w-[680px] overflow-y-auto overscroll-contain p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="t-h2">{t("learn.keyVocabulary", "Key vocabulary")}</h2>
              <button
                type="button"
                onClick={() => setGlossary(false)}
                aria-label={t("common.close", "Close")}
                className="-mr-2 flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-gray-400 hover:bg-[var(--c-sunken)] hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <dl className="row-list mt-2 border-t border-[var(--hairline)]">
              {lesson.vocabulary.map((v) => (
                <div key={v.term} className="py-3">
                  <dt className="t-h3 !text-base">{v.term}</dt>
                  <dd className="mt-0.5 text-base leading-relaxed text-gray-300">{v.definition}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      <div ref={rootRef} className="space-y-4">
        {intro}

        <LessonNarrator
          lesson={{
            title: lesson.title,
            objectives: lesson.objectives,
            sections: lesson.sections.map((s) => ({ title: s.title, body: s.body })),
            vocabulary: lesson.vocabulary,
          }}
          band={band}
          card={narration}
        />

        {lesson.objectives.length > 0 && (
          <div className="flex items-start gap-2 text-[0.8125rem] text-gray-400">
            <TargetIcon className="mt-[3px] h-4 w-4 shrink-0 text-royal-300" />
            <p className={`min-w-0 flex-1 leading-relaxed ${objectivesOpen ? "" : "line-clamp-1"}`}>
              <span className="font-medium text-gray-300">{t("player.youllBeAble", "You'll be able to:")}</span>{" "}
              {lesson.objectives.join("; ")}
            </p>
            <button
              type="button"
              onClick={() => setObjectivesOpen((o) => !o)}
              aria-expanded={objectivesOpen}
              className="-my-3 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center px-2 text-[0.8125rem] font-medium text-royal-300"
            >
              {objectivesOpen ? t("player.less", "Less") : t("player.more", "More")}
            </button>
          </div>
        )}

        {(resumed || showSkip) && (
          <div className="t-meta flex flex-wrap items-center gap-x-3">
            <span>
              {resumed ? t("player.resumed", "Picked up where you left off.") : t("player.doneBefore", "You've been through this lesson before.")}
            </span>
            {showSkip && (
              <button type="button" onClick={onStartPractice} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-royal-300">
                <TargetIcon className="h-4 w-4 shrink-0" />
                {t("player.skipToPractice", "Skip to practice")}
              </button>
            )}
            {(resumed || answeredAny) && (
              <button type="button" onClick={startOver} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-royal-300">
                <RefreshIcon className="h-4 w-4 shrink-0" />
                {t("player.startOver", "Start over")}
              </button>
            )}
          </div>
        )}

        {/* Feedback for screen readers: one region, always mounted (checks.tsx). */}
        <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {live}
        </div>

        {/* The card */}
        <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="min-h-[16rem]">
          {loaded ? (
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={i}
                custom={dir}
                initial={{ opacity: 0, x: dir * 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -16 }}
                transition={{ duration: 0.16 }}
              >
                <div ref={cardRef} tabIndex={-1} className="rounded-[var(--radius-card)] focus:outline-none">
                  {atEnd ? (
                    <GlassCard className="flex flex-col items-center gap-3 p-6 text-center sm:p-8">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint-400/10 text-mint-300">
                        <CheckIcon className="h-6 w-6" />
                      </span>
                      <h2 tabIndex={-1} data-card-focus className="t-h2 focus:outline-none">
                        {t("player.readyTitle", "That's the lesson done.")}
                      </h2>
                      <p className="t-read max-w-md">
                        {t("player.readyBody", "Now try the practice questions — these are the ones that count towards your mastery.")}
                      </p>
                      {sessionXp > 0 && (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-royal-300">
                          <BoltIcon className="h-4 w-4 shrink-0" />+{sessionXp} XP {t("player.fromChecks", "from checks")}
                        </span>
                      )}
                      {adaptiveNote}
                    </GlassCard>
                  ) : step && step.kind === "trick" && readView ? (
                    <TrickCard step={step} body={readView.body} />
                  ) : step && step.kind === "image" ? (
                    <ImageCard step={step} />
                  ) : step && step.kind === "video" ? (
                    <VideoCard step={step} />
                  ) : step && step.kind === "widget" ? (
                    <AnnounceContext.Provider value={announce}>
                      <WidgetCard
                        key={i}
                        step={step}
                        index={i}
                        order={orders[i]}
                        challengeOrder={challengeOrders[i]}
                        resolved={outcomes[i] ?? null}
                        onResolve={(o, first) => resolve(i, o, first)}
                        challengeResolved={challenges[i] ?? null}
                        onResolveChallenge={(o, first) => resolve(i, o, first, "challenge")}
                      />
                    </AnnounceContext.Provider>
                  ) : step && step.kind === "read" && readView ? (
                    <ReadCard
                      kind={sourceSections[step.sectionIndex]?.kind ?? "concept"}
                      title={readView.title}
                      sectionTitle={readView.sectionTitle}
                      body={readView.body}
                      figure={step.figure}
                    />
                  ) : step && isCheck(step) ? (
                    <GlassCard className="p-5 sm:p-7">
                      <div className="t-label mb-3 flex items-center gap-2 !text-royal-300">
                        <QuestionIcon className="h-4 w-4 shrink-0" />
                        {t(CHECK_LABEL[step.kind][0], CHECK_LABEL[step.kind][1])}
                      </div>
                      <AnnounceContext.Provider value={announce}>
                        <CheckView
                          key={i}
                          step={step}
                          index={i}
                          order={orders[i]}
                          resolved={outcomes[i] ?? null}
                          onResolve={(o, first) => resolve(i, o, first)}
                        />
                      </AnnounceContext.Provider>
                    </GlassCard>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <GlassCard className="h-64 animate-pulse p-6">
              <span className="sr-only">{t("player.loading", "Loading the lesson…")}</span>
            </GlassCard>
          )}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onShowText}
            className="inline-flex min-h-11 items-center gap-1.5 text-[0.8125rem] font-medium text-gray-400 hover:text-white"
          >
            <FileIcon className="h-4 w-4 shrink-0" />
            {t("player.showText", "Show the whole lesson as text")}
          </button>
        </div>
      </div>

      {/* The sticky bottom bar: Back, and the one main action. */}
      <ActionBar>
        <button
          type="button"
          onClick={back}
          disabled={i === 0}
          aria-label={t("player.back", "Back")}
          className="btn-secondary !h-14 shrink-0 !px-4"
        >
          <ChevronLeftIcon className="h-5 w-5 shrink-0" />
          <span className="hidden min-[400px]:inline">{t("player.back", "Back")}</span>
        </button>
        <button type="button" onClick={next} disabled={!canContinue} className="btn-primary !h-14 min-w-0 flex-1 text-base">
          {atEnd ? (
            <>
              {t("learn.startPractice", "Start practice")}
              <span className="tabular rounded-md bg-white/20 px-1.5 text-[0.8125rem] on-accent">{questionsCount}</span>
            </>
          ) : canContinue ? (
            <>
              {t("player.continue", "Continue")}
              <ArrowRightIcon className="h-[18px] w-[18px] shrink-0" />
            </>
          ) : step?.kind === "widget" ? (
            <span className="truncate">{t("player.finishToContinue", "Finish the activity to continue")}</span>
          ) : (
            <span className="truncate">{t("player.answerToContinue", "Answer to continue")}</span>
          )}
        </button>
      </ActionBar>
    </MotionConfig>
  );
}

/**
 * Setu Didi reads teaching cards as they appear and pauses on anything the
 * student has to answer (lesson-narrator.tsx). An explore widget with a question
 * is still a teaching card: she reads its title and instructions, not the question.
 */
function narrationKind(step: LessonStep | undefined): "teach" | "check" {
  return step && isCheck(step) ? "check" : "teach";
}

function ReadCard({
  kind,
  title,
  sectionTitle,
  body,
  figure,
}: {
  kind: string;
  title?: string;
  /** Always the card's heading for assistive tech; shown only when `title` is. */
  sectionTitle: string;
  body: string;
  figure?: BarFigure;
}) {
  const t = useT();
  const meta = SECTION_META[kind] ?? SECTION_META.concept;
  return (
    <GlassCard className="p-5 sm:p-7">
      <div className="t-label mb-2.5 flex items-center gap-2" style={{ color: meta.accent }}>
        <meta.Icon className="h-4 w-4 shrink-0" />
        {t(meta.k, meta.label)}
      </div>
      {title ? (
        <h2 tabIndex={-1} data-card-focus className="t-h2 mb-3 focus:outline-none">
          {title}
        </h2>
      ) : (
        // A continuation card still has a heading, so focus lands on something
        // with a name and heading navigation finds every card.
        <h2 tabIndex={-1} data-card-focus className="sr-only">
          {sectionTitle}
        </h2>
      )}
      <div className="t-read rc-text"><ChunkedText text={body} /></div>
      {figure?.kind === "bar" && <BarModel figure={figure} />}
    </GlassCard>
  );
}

const BAR_TONES = [
  "border-royal-400/60 bg-royal-500/20",
  "border-mint-400/60 bg-mint-400/15",
  "border-gold-400/60 bg-gold-400/15",
  "border-electric-400/60 bg-electric-500/15",
];

/** A bar model: one row per part, every box the same size, so the parts compare at a glance. */
function BarModel({ figure }: { figure: BarFigure }) {
  const t = useT();
  const max = Math.max(1, ...figure.parts.map((p) => p.count));
  const described = figure.parts.map((p) => `${p.label} ${p.count}`).join(", ");
  return (
    <figure className="glass-sunken mt-5 p-3 sm:p-4" role="img" aria-label={`${t("player.barModel", "Bar model")}: ${described}`}>
      <div className="space-y-2">
        {figure.parts.map((p, pi) => (
          <div key={pi} className="flex items-center gap-3">
            <span className="w-12 shrink-0 truncate text-sm font-semibold text-gray-300">{p.label}</span>
            <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }}>
              {Array.from({ length: p.count }, (_, b) => (
                <span key={b} className={`h-8 rounded-md border ${BAR_TONES[pi % BAR_TONES.length]}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
