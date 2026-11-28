"use client";

import { useEffect, useState } from "react";
import { cachedChecks, hasChecks, loadChecks } from "@/content/checks";
import type { LessonChecks } from "./types";

/**
 * The checks for one lesson.
 *  - "none": not converted — render the classic page straight away.
 *  - "loading": converted, chunk on its way (usually one short round trip).
 *  - "ready": `checks` is set.
 * A failed load falls back to "none", never to an error screen.
 */
export function useLessonChecks(
  subjectId: string | undefined,
  lessonId: string | undefined
): { status: "none" | "loading" | "ready"; checks: LessonChecks | null } {
  const converted = hasChecks(subjectId, lessonId);
  const [checks, setChecks] = useState<LessonChecks | null>(() =>
    converted && subjectId && lessonId ? cachedChecks(subjectId, lessonId) : null
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    if (!converted || !subjectId || !lessonId) {
      setChecks(null);
      return;
    }
    const hit = cachedChecks(subjectId, lessonId);
    if (hit) {
      setChecks(hit);
      return;
    }
    let alive = true;
    loadChecks(subjectId, lessonId).then((c) => {
      if (!alive) return;
      if (c && c.steps.length) setChecks(c);
      else setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [converted, subjectId, lessonId]);

  if (!converted || failed) return { status: "none", checks: null };
  if (!checks) return { status: "loading", checks: null };
  return { status: "ready", checks };
}

/* ------------------------------------------------------------ resume position */

/**
 * Where the student is in a lesson, per browser AND per signed-in student.
 *
 * localStorage, not the synced profile: this is a convenience (resume at the same
 * card), and a lost value just means starting from card 1 again. Every access is
 * wrapped because storage throws in private windows and blocked-storage modes.
 *
 * The key includes the student's id: siblings on one family browser must not
 * resume at each other's card or inherit each other's paid-XP record.
 *
 * Everything is keyed by STEP KEY (a hash of the step's content, text.ts), not by
 * index, so editing a lesson never shifts saved state onto a different check:
 * unchanged steps keep their answers and paid XP, edited steps start fresh.
 *
 * `xp` records which checks have ALREADY paid out XP, and survives finishing the
 * lesson and Start over, so replaying a lesson for revision can't farm XP.
 */
export interface SavedPosition {
  /** Format marker. */
  s: 2;
  /** Step key of the current card; "end" = the "lesson done" card. */
  at: string;
  /** Step key -> outcome of the checks answered so far (so Back and revisits show them answered). */
  done: Record<string, CheckOutcome>;
  /** Step keys of checks that have already awarded XP. */
  xp: string[];
  /** The student has reached the end of the cards at least once. */
  finished?: boolean;
}

export type CheckOutcome = "right" | "revealed" | "seen";

const OUTCOMES = new Set<string>(["right", "revealed", "seen"]);
const key = (userId: string | null | undefined, subjectId: string, lessonId: string) =>
  `setu-lesson-pos:${userId || "guest"}:${subjectId}/${lessonId}`;

export function readPosition(userId: string | null | undefined, subjectId: string, lessonId: string): SavedPosition | null {
  try {
    const raw = localStorage.getItem(key(userId, subjectId, lessonId));
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<SavedPosition>;
    if (typeof p !== "object" || !p || p.s !== 2) return null;
    const done: Record<string, CheckOutcome> = {};
    if (p.done && typeof p.done === "object") {
      for (const [k, v] of Object.entries(p.done)) if (OUTCOMES.has(v as string)) done[k] = v as CheckOutcome;
    }
    return {
      s: 2,
      at: typeof p.at === "string" ? p.at : "",
      done,
      xp: Array.isArray(p.xp) ? p.xp.filter((k): k is string => typeof k === "string") : [],
      finished: p.finished === true,
    };
  } catch {
    return null;
  }
}

export function writePosition(userId: string | null | undefined, subjectId: string, lessonId: string, pos: SavedPosition): void {
  try {
    localStorage.setItem(key(userId, subjectId, lessonId), JSON.stringify(pos));
  } catch {
    /* private mode / quota — resume is a nicety */
  }
}
