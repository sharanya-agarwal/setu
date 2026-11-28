/** Spaced-repetition intervals in days (per spec: 1 / 3 / 7 / 14). */
export const SRS_INTERVALS = [1, 3, 7, 14];

const DAY = 24 * 60 * 60 * 1000;

export function nextDue(step: number, from = Date.now()): number {
  const days = SRS_INTERVALS[Math.min(step, SRS_INTERVALS.length - 1)];
  return from + days * DAY;
}

export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function isYesterday(dayKey: string, now = new Date()): boolean {
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  return dayKey === todayKey(y);
}
