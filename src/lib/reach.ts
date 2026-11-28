import type { Db, DbUser, SchoolClass } from "./db";
import { NOT_REACHED_DAYS, dayToMs, daysSince, levelFor, type LevelId } from "./levels";

/**
 * Server-side: one line per child for the teacher's class view, built from what the
 * database actually holds. "Last contact" is the newest of:
 *   - the day the child last studied (their saved progress),
 *   - the last time answers from their device reached the server (/api/sync),
 *   - the last SMS reply from their family's number (/api/sms, simulated gateway),
 *   - the last call the teacher logged as "reached".
 * A call logged as "not reached" is shown, but does not count as contact.
 */

export type ContactSource = "studied" | "synced" | "sms" | "call";

export interface RosterChild {
  id: string;
  name: string;
  grade: string;
  demo: boolean;
  phone: string | null;
  /** Other children in the class on the same phone number. */
  sharesPhoneWith: string[];
  level: LevelId;
  correct: number;
  attempts: number;
  lastContactAt: number | null;
  lastContactBy: ContactSource | null;
  daysSinceContact: number | null;
  notReached: boolean;
  lastCall: { at: number; outcome: "reached" | "not_reached" } | null;
  lastSmsReply: { at: number; text: string } | null;
}

export interface RosterClass {
  id: string;
  name: string;
  demo: boolean;
  children: RosterChild[];
}

export function teacherClasses(db: Db, teacherId: string): SchoolClass[] {
  return (db.schoolClasses ?? []).filter((k) => k.teacherId === teacherId);
}

/** Every number is compared without spaces or dashes. */
export function phoneKey(phone: string | null | undefined): string {
  return String(phone ?? "").replace(/[^\d+]/g, "");
}

export function buildRoster(db: Db, klass: SchoolClass, now: number = Date.now()): RosterClass {
  const users = klass.studentIds
    .map((id) => db.users.find((u) => u.id === id))
    .filter((u): u is DbUser => !!u && u.role === "student");

  const lastSync = new Map<string, number>();
  for (const a of db.answerLog ?? []) lastSync.set(a.childId, Math.max(lastSync.get(a.childId) ?? 0, a.syncedAt));

  const lastSms = new Map<string, { at: number; text: string }>();
  const smsRight = new Map<string, { correct: number; attempts: number }>();
  for (const m of db.smsLog ?? []) {
    if (m.dir !== "in") continue;
    for (const cid of m.childIds) {
      const prev = lastSms.get(cid);
      if (!prev || m.at > prev.at) lastSms.set(cid, { at: m.at, text: m.text });
      if (m.parsed) {
        const t = smsRight.get(cid) ?? { correct: 0, attempts: 0 };
        t.attempts += 1;
        if (m.parsed.correct) t.correct += 1;
        smsRight.set(cid, t);
      }
    }
  }

  const lastCall = new Map<string, { at: number; outcome: "reached" | "not_reached" }>();
  const lastReachedCall = new Map<string, number>();
  for (const c of db.contactLog ?? []) {
    const prev = lastCall.get(c.childId);
    if (!prev || c.at > prev.at) lastCall.set(c.childId, { at: c.at, outcome: c.outcome });
    if (c.outcome === "reached") lastReachedCall.set(c.childId, Math.max(lastReachedCall.get(c.childId) ?? 0, c.at));
  }

  const byPhone = new Map<string, string[]>();
  for (const u of users) {
    const k = phoneKey(u.parentPhone);
    if (!k) continue;
    byPhone.set(k, [...(byPhone.get(k) ?? []), u.id]);
  }

  const children = users.map((u): RosterChild => {
    const st = db.states[u.id];
    const stats = Object.values(st?.skillStats ?? {});
    const sms = smsRight.get(u.id) ?? { correct: 0, attempts: 0 };
    const correct = stats.reduce((n, s) => n + s.correct, 0) + sms.correct;
    const attempts = stats.reduce((n, s) => n + s.attempts, 0) + sms.attempts;

    const candidates: [ContactSource, number | null][] = [
      ["studied", dayToMs(st?.lastStudyDay)],
      ["synced", lastSync.get(u.id) ?? null],
      ["sms", lastSms.get(u.id)?.at ?? null],
      ["call", lastReachedCall.get(u.id) ?? null],
    ];
    let lastContactAt: number | null = null;
    let lastContactBy: ContactSource | null = null;
    for (const [src, at] of candidates) {
      if (at !== null && (lastContactAt === null || at > lastContactAt)) {
        lastContactAt = at;
        lastContactBy = src;
      }
    }
    const days = daysSince(lastContactAt, now);
    const k = phoneKey(u.parentPhone);
    return {
      id: u.id,
      name: u.name,
      grade: u.grade,
      demo: !!u.demo,
      phone: u.parentPhone ?? null,
      sharesPhoneWith: k ? (byPhone.get(k) ?? []).filter((id) => id !== u.id) : [],
      level: levelFor(correct, attempts),
      correct,
      attempts,
      lastContactAt,
      lastContactBy,
      daysSinceContact: days,
      notReached: days === null || days >= NOT_REACHED_DAYS,
      lastCall: lastCall.get(u.id) ?? null,
      lastSmsReply: lastSms.get(u.id) ?? null,
    };
  });

  return { id: klass.id, name: klass.name, demo: !!klass.demo, children };
}

/** The students (of any of this teacher's classes) whose family uses this number. */
export function childrenOnPhone(db: Db, phone: string): DbUser[] {
  const k = phoneKey(phone);
  if (!k) return [];
  return db.users.filter((u) => u.role === "student" && phoneKey(u.parentPhone) === k);
}
