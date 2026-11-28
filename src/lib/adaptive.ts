import type { ProfileState, Question } from "./types";

/**
 * Adaptive difficulty. Every practice set is pitched to the learner:
 *  - a baseline from AGE (or year group if age isn't set), then
 *  - shifted up/down by how they're actually performing on that skill.
 * Younger / struggling learners get gentler questions first; older / confident
 * learners get stretched with harder ones.
 */

/** Best-effort age from the profile: explicit age → parsed from grade → sensible default. */
export function learnerAge(state: ProfileState): number {
  const a = state.personalization?.age;
  if (a && a >= 5 && a <= 20) return a;
  // "MYP 2 (Grade 7)" → 7 → age ~12 (Grade + 5). "Grade 9" → 14.
  const m = state.grade?.match(/grade\s*(\d+)/i);
  if (m) return Math.min(19, Math.max(8, parseInt(m[1], 10) + 5));
  return 12;
}

/**
 * Target difficulty on a 1–3 scale for this learner (optionally for one skill).
 * Baseline rises with age; performance nudges it (mastery high → harder, low → easier).
 */
export function targetDifficulty(state: ProfileState, skill?: string): number {
  const age = learnerAge(state);
  // age 8 → ~1.0, age 11 → ~1.6, age 14 → ~2.2, age 17+ → ~2.8
  const base = 1 + Math.min(1.8, Math.max(0, (age - 8) * 0.2));

  // Performance signal: the skill's mastery if we have it, else average mastery.
  const values = Object.values(state.mastery ?? {});
  const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 50;
  const mastery = skill != null && state.mastery?.[skill] != null ? state.mastery[skill] : avg;
  const perfShift = (mastery - 50) / 100; // -0.5 … +0.5

  return Math.min(3, Math.max(1, base + perfShift));
}

/**
 * Order a question list so the best-pitched questions come first for this learner:
 * closest to the target difficulty, with easier ones breaking ties (gentle warm-up).
 * Stable-ish and deterministic given the same inputs.
 */
// Generic in the element type: this only reorders, so a caller passing questions
// carrying extra fields (localized display labels, say) gets them back intact
// rather than widened away to bare Question.
export function orderByAdaptive<T extends Question>(questions: T[], state: ProfileState, skill?: string): T[] {
  const target = targetDifficulty(state, skill);
  return [...questions].sort((a, b) => {
    const da = Math.abs(a.difficulty - target);
    const db = Math.abs(b.difficulty - target);
    if (Math.abs(da - db) > 0.001) return da - db;
    return a.difficulty - b.difficulty;
  });
}

/**
 * Select `count` questions from a pool, biased toward the learner's target
 * difficulty but still spanning the range (for mock papers). Keeps some spread
 * so an exam never becomes all one level.
 */
export function selectAdaptive(pool: Question[], count: number, state: ProfileState): Question[] {
  const target = Math.round(targetDifficulty(state));
  const byDiff: Record<number, Question[]> = { 1: [], 2: [], 3: [] };
  for (const q of pool) (byDiff[q.difficulty] ??= []).push(q);
  const shuffle = <T,>(arr: T[]) => {
    const r = [...arr];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };
  // Weight: ~55% at target level, the rest spread to neighbours.
  const order = [target, target === 1 ? 2 : target - 1, target === 3 ? 2 : target + 1];
  const weights = [0.55, 0.3, 0.15];
  const picked: Question[] = [];
  // Track the question OBJECTS, not their ids. A mock pool spans a whole subject, and
  // AI-written lessons all number their questions q1..q8 — deduping by id let only one
  // lesson's "q1" onto a paper, so papers drawn from generated units could come up short.
  const used = new Set<Question>();
  order.forEach((lvl, i) => {
    const want = Math.round(count * weights[i]);
    for (const q of shuffle(byDiff[lvl] ?? [])) {
      if (picked.length >= count || used.has(q)) continue;
      if (picked.filter((p) => p.difficulty === lvl).length >= want) break;
      picked.push(q);
      used.add(q);
    }
  });
  // Top up from anything remaining if short.
  for (const q of shuffle(pool)) {
    if (picked.length >= count) break;
    if (!used.has(q)) {
      picked.push(q);
      used.add(q);
    }
  }
  return picked.slice(0, count);
}

/** Human label for the current pitch, e.g. "Foundational", "On level", "Stretch". */
export function difficultyLabel(state: ProfileState): string {
  const t = targetDifficulty(state);
  if (t < 1.6) return "Foundational";
  if (t < 2.3) return "On level";
  return "Stretch";
}
