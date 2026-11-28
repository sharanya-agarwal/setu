/**
 * Level groups for a mixed-age class, and "who has dropped off".
 *
 * Groups come from the child's answers, never from their class or age: one room can
 * hold a Class 5 child who needs the starting work and a Class 3 child ready for more.
 * The cut-offs (45% and 70% right) are our own guess at a useful split, not a
 * validated scale; a teacher can move a child by talking to them.
 */

export type LevelId = "new" | "start" | "build" | "ready";

export const LEVEL_ORDER: LevelId[] = ["start", "build", "ready", "new"];

/** Fewer answers than this and we do not guess a level. */
export const MIN_ANSWERS_FOR_LEVEL = 4;

export function levelFor(correct: number, attempts: number): LevelId {
  if (attempts < MIN_ANSWERS_FOR_LEVEL) return "new";
  const pct = correct / attempts;
  if (pct < 0.45) return "start";
  if (pct < 0.7) return "build";
  return "ready";
}

/** A child counts as "not reached" after this many days with no contact of any kind. */
export const NOT_REACHED_DAYS = 7;

export const DAY_MS = 86_400_000;

/** Noon on a yyyy-mm-dd day (local time), or null. Noon keeps "days ago" stable. */
export function dayToMs(day: string | undefined | null): number | null {
  if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d, 12).getTime();
}

function startOfDay(ms: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Calendar days between `then` and `now` (0 = today or later), or null for never. */
export function daysSince(then: number | null, now: number): number | null {
  if (then === null) return null;
  return Math.max(0, Math.round((startOfDay(now) - startOfDay(then)) / DAY_MS));
}
