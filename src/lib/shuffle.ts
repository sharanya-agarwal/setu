import type { Question } from "./types";

/**
 * Deterministic option shuffling for multiple-choice questions.
 *
 * The authored content has the correct answer as the FIRST option in 74% of its 564
 * MCQs, so a student who always picks A scores 74% without reading anything. That
 * makes practice scores meaningless and mastery tracking a lie.
 *
 * Shuffling happens at render time rather than by rewriting the content: `answer` is
 * matched by TEXT everywhere in the app, never by index, so display order is free to
 * change. The order is seeded by question id so it's stable — the same question looks
 * the same every time a student meets it, rather than jumping around between renders.
 */

/** Cheap string hash (FNV-1a). */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Small deterministic PRNG. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates with a seeded PRNG. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  const out = [...items];
  const rnd = mulberry32(hash(seed));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The options for a question, in a stable shuffled order.
 * Returns undefined for non-MCQ questions so callers can keep using `q.choices`.
 */
export function shuffledChoices(q: Pick<Question, "id" | "choices">): string[] | undefined {
  if (!q.choices || q.choices.length < 2) return q.choices;
  return seededShuffle(q.choices, q.id);
}
