import { newId, type Db } from "./db";
import type { Notification } from "./types";

/**
 * Append an in-app notification for one user. A dedupe key that already exists
 * (read or unread) is skipped, so an event is recorded at most once.
 */
export function push(
  db: Db,
  userId: string,
  n: { kind: Notification["kind"]; title: string; body?: string; href?: string; dedupe?: string },
): void {
  db.notifications ??= [];
  if (n.dedupe && db.notifications.some((x) => x.userId === userId && x.dedupe === n.dedupe)) return;
  db.notifications.push({ id: newId(), userId, at: Date.now(), read: false, kind: n.kind, title: n.title, body: n.body, href: n.href, dedupe: n.dedupe });
  const mine = db.notifications.filter((x) => x.userId === userId);
  if (mine.length > 100) {
    const drop = new Set(mine.slice(0, mine.length - 100).map((x) => x.id));
    db.notifications = db.notifications.filter((x) => !drop.has(x.id));
  }
}

/** "today", "tomorrow" or a short date, for a due time. */
export function dueLabel(due: number, now: number = Date.now()): string {
  const day = (t: number) => Math.floor((t - new Date(t).getTimezoneOffset() * 60_000) / 86_400_000);
  const diff = day(due) - day(now);
  if (diff <= 0) return "today";
  if (diff === 1) return "tomorrow";
  return new Date(due).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
