"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { detectCountry, detectTimezone } from "./geo";
import type { ExamRecord, MistakeEntry, ProfileState, Question, ReviewItem, SessionUser, SkillStat, SubjectId } from "./types";
import { ibLevelForPct, levelForXp } from "./types";
import { isYesterday, nextDue, todayKey } from "./srs";
import { READING_ATTEMPTS_CAP } from "./reading-comfort";
import { enqueueAnswer, startOfflineSync } from "./offline";

/** Legacy pre-account localStorage key — read once at signup to import old progress. */
export const LEGACY_STORAGE_KEY = "setu-state-v1";

export const DEFAULT_STATE: ProfileState = {
  name: "",
  grade: "Grade 7",
  onboarded: false,
  goals: [],
  plan: "free",
  xp: 0,
  streak: 0,
  lastStudyDay: "",
  lessonProgress: {},
  mastery: {},
  skillStats: {},
  seenQuestions: {},
  unitTests: {},
  mistakes: [],
  reviewQueue: [],
  examHistory: [],
  notes: {},
  settings: {},
};

interface SetuCtx {
  state: ProfileState;
  user: SessionUser | null;
  ready: boolean;
  update: (fn: (s: ProfileState) => ProfileState) => void;
  setUser: (u: SessionUser | null) => void;
}

const Ctx = createContext<SetuCtx | null>(null);

export function SetuProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProfileState>(DEFAULT_STATE);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);
  const hydrated = useRef(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate: who is logged in, and what's their saved state?
  useEffect(() => {
    (async () => {
      try {
        const me = await fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json());
        const sessionUser: SessionUser | null = me?.user ?? null;
        if (sessionUser) {
          setUser(sessionUser);
          const st = await fetch("/api/state").then((r) => r.json());
          if (st.state) setState({ ...DEFAULT_STATE, ...st.state, settings: { ...st.state.settings } });
        }
      } catch {
        // offline / server hiccup — stay logged out
      }
      hydrated.current = true;
      setReady(true);
    })();
  }, []);

  // Country is inferred from the browser timezone rather than asked for — signup is
  // already the narrowest part of the funnel, and this costs the student nothing.
  // Only ever fills a BLANK field, so anything they typed themselves is untouched.
  useEffect(() => {
    if (!ready || !user) return;
    setState((s) => {
      if (s.personalization?.country) return s;
      const country = detectCountry();
      if (!country) return s;
      return {
        ...s,
        personalization: { ...s.personalization, country, timezone: detectTimezone() ?? undefined },
      };
    });
  }, [ready, user]);

  // Persist: debounced server save on every change.
  //
  // The debounce batches bursts (answering questions, dragging units) into one write,
  // but it means there's always a window where the newest change only exists in memory.
  // If the tab is closed or hard-navigated inside that window the change used to be lost
  // silently — so anything still pending is flushed on pagehide with `keepalive`, which
  // browsers allow to outlive the document.
  const pending = useRef<ProfileState | null>(null);

  const flush = (keepalive: boolean): Promise<void> => {
    const body = pending.current;
    if (!body) return Promise.resolve();
    pending.current = null;
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }
    return fetch("/api/state", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state: body }),
      // keepalive caps the body at ~64KB. A big profile would be rejected, so only ask
      // for it on the unload path where a normal request wouldn't survive anyway.
      ...(keepalive ? { keepalive: true } : {}),
    })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
      })
      .catch(() => {
        // Offline or the save failed: keep it, and try again when the network is back.
        if (!pending.current) pending.current = body;
      });
  };

  // Offline answer queue (src/lib/offline.ts): who is signed in, and a retry of any
  // unsaved progress when the phone comes back online.
  useEffect(() => {
    startOfflineSync(user?.role === "student" ? user.id : null);
    const onOnline = () => void flush(false);
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [user]);

  useEffect(() => {
    if (!hydrated.current || !user) return;
    pending.current = state;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => flush(false), 600);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [state, user]);

  // Last chance to save: the tab is being hidden, closed, or navigated away from.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") flush(true);
    };
    const onPageHide = () => flush(true);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  const update = (fn: (s: ProfileState) => ProfileState) => setState((s) => fn(s));

  return <Ctx.Provider value={{ state, user, ready, update, setUser }}>{children}</Ctx.Provider>;
}

/** Count today towards the streak: a day in a row adds one, a gap starts again at 1. */
function touchStreak(s: ProfileState): ProfileState {
  const today = todayKey();
  if (s.lastStudyDay === today) return s;
  const streak = isYesterday(s.lastStudyDay) ? s.streak + 1 : 1;
  return { ...s, streak, lastStudyDay: today };
}

/** Record XP against today's bucket for engagement/consistency charts. */
function logDailyXp(s: ProfileState, xp: number): ProfileState {
  const today = todayKey();
  const daily = { ...(s.dailyActivity ?? {}) };
  daily[today] = (daily[today] ?? 0) + xp;
  return { ...s, dailyActivity: daily };
}

function bumpMastery(mastery: Record<string, number>, skill: string, correct: boolean) {
  const old = mastery[skill] ?? 20;
  const next = correct ? old + (100 - old) * 0.25 : Math.max(0, old - old * 0.2);
  return { ...mastery, [skill]: Math.round(Math.min(100, next)) };
}

/** Honest running tally per skill: correct out of attempted. Drives the accuracy labels. */
function bumpStat(stats: Record<string, SkillStat> | undefined, skill: string, correct: boolean): Record<string, SkillStat> {
  const cur = stats?.[skill] ?? { correct: 0, attempts: 0 };
  return { ...(stats ?? {}), [skill]: { correct: cur.correct + (correct ? 1 : 0), attempts: cur.attempts + 1 } };
}

export interface AnswerRecord {
  subjectId: SubjectId;
  lessonId: string;
  question: Question;
  correct: boolean;
  given: string;
  hintsUsed: number;
  /**
   * The student's own material (a notes pack): no XP unless `earnsXp`, and the answer
   * does not move curriculum mastery or skill accuracy, whose skill names belong to
   * the syllabus. The mistake notebook and revision queue still get it.
   */
  ownMaterial?: { earnsXp: boolean };
  /**
   * Read-aloud was used on this question before it was answered. Kept as a plain fact
   * (ProfileState.readingAttempts) for the teacher-only note; the server drops it unless
   * a parent switched the "readingNote" feature on (src/app/api/state/route.ts).
   */
  readAloud?: boolean;
}

/**
 * Main hook. All pages use this to read state and record learning events.
 *
 *   const { state, user, ready, level, dueReviews, recordAnswer, completeLesson, recordExam, logout } = useSetu();
 */
export function useSetu() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSetu must be used inside <SetuProvider>");
  const { state, user, ready, update, setUser } = ctx;

  const level = levelForXp(state.xp);
  const now = Date.now();
  const dueReviews = state.reviewQueue.filter((r) => r.due <= now);

  function awardXp(n: number) {
    update((s) => logDailyXp(touchStreak({ ...s, xp: s.xp + n }), n));
  }

  /**
   * Note that the student has worked inside this lesson (first answer only). It keeps
   * the lesson's unit open if they later reorder units (unit-sequence.ts). A no-op
   * once set, so it costs one state write per lesson, ever.
   */
  function markLessonStarted(lessonId: string) {
    if (state.lessonsStarted?.[lessonId]) return;
    update((s) =>
      s.lessonsStarted?.[lessonId] ? s : { ...s, lessonsStarted: { ...(s.lessonsStarted ?? {}), [lessonId]: Date.now() } }
    );
  }

  /** Record a practice answer: updates XP, streak, mastery, mistakes, and the review queue. Returns XP earned. */
  function recordAnswer(rec: AnswerRecord): number {
    const own = rec.ownMaterial;
    const baseXp = own && !own.earnsXp ? 0 : rec.correct ? (rec.hintsUsed === 0 ? 10 : rec.hintsUsed === 1 ? 8 : 5) : 2;
    const xpEarned = baseXp;
    // Every practice answer also goes to the device queue, which reaches the teacher's
    // class view through /api/sync even after a stretch offline.
    if (!own && user?.role === "student")
      enqueueAnswer({ childId: user.id, subjectId: rec.subjectId, lessonId: rec.lessonId, questionId: rec.question.id, skill: rec.question.skill, correct: rec.correct });
    update((s) => {
      let next = logDailyXp(touchStreak({ ...s, xp: s.xp + xpEarned }), baseXp);
      const key = `${rec.subjectId}/${rec.lessonId}/${rec.question.id}`;
      next = {
        ...next,
        ...(own
          ? {}
          : {
              mastery: bumpMastery(next.mastery, rec.question.skill, rec.correct),
              skillStats: bumpStat(next.skillStats, rec.question.skill, rec.correct),
            }),
        seenQuestions: { ...(next.seenQuestions ?? {}), [key]: Date.now() },
      };
      if (!own && rec.readAloud !== undefined) {
        const attempt = { at: Date.now(), lessonId: rec.lessonId, questionId: rec.question.id, skill: rec.question.skill, readAloud: rec.readAloud, correct: rec.correct };
        next = { ...next, readingAttempts: [...(next.readingAttempts ?? []), attempt].slice(-READING_ATTEMPTS_CAP) };
      }

      const queue = next.reviewQueue.filter((r) => r.key !== key);
      const existing = next.reviewQueue.find((r) => r.key === key);

      if (!rec.correct) {
        const mistake: MistakeEntry = {
          id: `${Date.now()}-${rec.question.id}`,
          at: Date.now(),
          subjectId: rec.subjectId,
          lessonId: rec.lessonId,
          questionId: rec.question.id,
          skill: rec.question.skill,
          prompt: rec.question.prompt,
          yourAnswer: rec.given,
          correctAnswer: rec.question.answer,
          explanation: rec.question.explanation,
          misconception: rec.question.misconception,
        };
        const item: ReviewItem = {
          key,
          subjectId: rec.subjectId,
          lessonId: rec.lessonId,
          questionId: rec.question.id,
          skill: rec.question.skill,
          due: nextDue(0),
          step: 0,
        };
        next = {
          ...next,
          mistakes: [mistake, ...next.mistakes].slice(0, 200),
          reviewQueue: [...queue, item],
        };
      } else if (existing) {
        const step = existing.step + 1;
        const item: ReviewItem = { ...existing, step, due: nextDue(step) };
        next = { ...next, reviewQueue: [...queue, item] };
      }
      return next;
    });
    return xpEarned;
  }

  /** Mark a lesson finished with a 0..100 practice score. Returns XP earned. */
  function completeLesson(lessonId: string, score: number): number {
    const bonus = 25;
    update((s) => {
      const prev = s.lessonProgress[lessonId];
      const bestScore = Math.max(prev?.bestScore ?? 0, score);
      const progress = {
        lessonId,
        completed: true,
        bestScore,
        attempts: (prev?.attempts ?? 0) + 1,
        lastAt: Date.now(),
        level: ibLevelForPct(bestScore),
        completedAt: prev?.completedAt ?? Date.now(),
      };
      return logDailyXp(
        touchStreak({
          ...s,
          xp: s.xp + bonus,
          lessonProgress: { ...s.lessonProgress, [lessonId]: progress },
        }),
        25
      );
    });
    return bonus;
  }

  /** Save a finished mock exam (questions were already recorded via recordAnswer). */
  function recordExam(rec: ExamRecord) {
    const bonus = 15;
    update((s) =>
      logDailyXp(
        touchStreak({
          ...s,
          xp: s.xp + bonus,
          examHistory: [rec, ...s.examHistory].slice(0, 50),
        }),
        15
      )
    );
  }

  async function logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {}
    setUser(null);
    update(() => ({ ...DEFAULT_STATE }));
  }

  function resetProfile() {
    update(() => ({ ...DEFAULT_STATE, name: state.name, grade: state.grade, goals: state.goals, plan: state.plan, onboarded: true }));
  }

  return {
    state,
    user,
    ready,
    update,
    setUser,
    level,
    dueReviews,
    awardXp,
    markLessonStarted,
    recordAnswer,
    completeLesson,
    recordExam,
    logout,
    resetProfile,
  };
}

/** Normalized answer check shared by practice + revision + exam screens. */
export function checkAnswer(q: Question, given: string): boolean {
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");
  if (q.type === "numeric") {
    const g = parseFloat(given.replace(/[, ]/g, ""));
    const a = parseFloat(q.answer);
    if (!isNaN(g) && !isNaN(a)) return Math.abs(g - a) < 1e-6;
  }
  const candidates = [q.answer, ...(q.acceptable ?? [])].map(norm);
  return candidates.includes(norm(given));
}
