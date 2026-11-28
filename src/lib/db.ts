import { promises as fs } from "fs";
import type { AuditEntry, ParentLinkRequest, SecurityMeta, SessionMeta } from "./auth-types";
import type { BirthInfo, ChildConsent, ConsentRecord } from "./consent";
import path from "path";
import { randomBytes, scrypt, scryptSync, timingSafeEqual } from "crypto";
import type { TranslationFlag, WordCard } from "./word-bridge";
import type { AnswerLogEntry, ContactEntry, DeviceLink, SmsEntry } from "./reach-types";
import type { ActivityRecord, GradeBand, HomeworkAssignment, Notification, Plan, ProfileState, ProgressReport, Role } from "./types";

/**
 * Server-side store for accounts, sessions and per-user progress: one JSON file
 * (data/setu-db.json), read and written whole through readDb/writeDb.
 *
 * This is a local prototype store. Writes are atomic (temp file + rename) and
 * serialised, so a reader never sees half a file. A file that exists but cannot be
 * parsed is an error, never an empty database: treating it as empty would let the
 * next save erase everything in it.
 */

export interface DbUser {
  id: string;
  email: string;
  passHash: string;
  salt: string;
  name: string;
  grade: string;
  goals: string[];
  source?: string;
  plan: Plan;
  role: Role;
  /** Blocked accounts cannot sign in. */
  blocked?: boolean;
  /** Parent accounts: linked student user ids. */
  children?: string[];
  /** Educator (teacher) accounts: teaching profile. */
  educator?: {
    subjects: string[];
    rate: number;
    bio?: string;
    /** Grade bands this educator teaches (editable in Settings). Empty = all grades. */
    grades?: GradeBand[];
  };
  createdAt: number;
  /** When the password was last set (signup, change or reset). */
  passwordChangedAt?: number;
  /**
   * Students: birth month and year only. Decides whether a parent's consent is
   * needed (src/lib/consent.ts).
   */
  birth?: BirthInfo;
  /** Students under 18: their parent's consent and the optional features it opens. */
  consent?: ChildConsent;
  /**
   * Parent accounts: the student who was signed in on the browser this parent account
   * was created from. A yes from it for that student is recorded as "same device".
   */
  madeOnStudentSession?: string;
  /** Students: the school class they belong to (db.schoolClasses). */
  classId?: string;
  /** Students: a contact number for the family's phone (demo data uses visibly fake numbers). */
  parentPhone?: string;
  /** Marks accounts created by scripts/seed-demo.mjs. */
  demo?: boolean;
}

/** A teacher's class: the group a teacher looks after, independent of age or grade. */
export interface SchoolClass {
  id: string;
  name: string;
  teacherId: string;
  studentIds: string[];
  createdAt: number;
  demo?: boolean;
  /** The language most children speak at home, chosen by the teacher (free text, any language). */
  homeLanguage?: string;
  /** The language lessons are taught in (default Hindi for the worked example). */
  teachingLanguage?: string;
}

/** A single-use, expiring password reset token. */
export interface ResetToken {
  token: string;
  userId: string;
  at: number;
  usedAt?: number;
  /** True when no email provider was configured and a human has to deliver the link. */
  needsManualDelivery?: boolean;
}

export interface Db {
  users: DbUser[];
  /** session token -> user id */
  sessions: Record<string, string>;
  /** user id -> saved profile state */
  states: Record<string, ProfileState>;
  homework: HomeworkAssignment[];
  /** cached AI progress reports (newest kept) */
  reports: ProgressReport[];
  /** teachers' classes */
  schoolClasses?: SchoolClass[];
  /** per-user in-app notifications */
  notifications?: Notification[];
  /** per-user, per-day active-time + feature telemetry */
  activity?: ActivityRecord[];
  /** single-use password reset tokens */
  resetTokens?: ResetToken[];
  /** session key -> created / last-seen times, for expiry (see src/lib/auth-session.ts) */
  sessionMeta?: Record<string, SessionMeta>;
  /** security-relevant account actions (see src/lib/auth-audit.ts) */
  auditLog?: AuditEntry[];
  /** account-count bookkeeping */
  securityMeta?: SecurityMeta;
  /** parents waiting for a student to accept their link request */
  parentLinkRequests?: ParentLinkRequest[];
  /**
   * Parental consent history (src/lib/consent.ts): who said yes, withdrew, changed a
   * feature or deleted an account, when, under which notice. Ids only, never an IP.
   */
  consentLog?: ConsentRecord[];
  /** Word bridge cards, per class and lesson (src/lib/word-bridge.ts). Only approved ones reach children. */
  wordCards?: WordCard[];
  /** Teachers' notes that part of a lesson's Hindi version reads wrong. */
  translationFlags?: TranslationFlag[];
  /** Answers received through POST /api/sync, one per client uuid (src/lib/reach-types.ts). */
  answerLog?: AnswerLogEntry[];
  /** Teachers' logged calls to families. */
  contactLog?: ContactEntry[];
  /** SIMULATED SMS, out (closure kit) and in (replies to /api/sms). No gateway is connected. */
  smsLog?: SmsEntry[];
  /** Shared phones that may open listed profiles without a password. */
  deviceLinks?: DeviceLink[];
  /** Teacher-only reading notes a teacher has dismissed (src/app/api/teacher/notes). */
  gentleDismissed?: { teacherId: string; studentId: string; at: number }[];
}

const DB_PATH = path.join(process.cwd(), "data", "setu-db.json");

function emptyDb(): Db {
  return { users: [], sessions: {}, states: {}, homework: [], reports: [], schoolClasses: [], notifications: [], activity: [] };
}

/**
 * Process-wide state on globalThis, not in module scope: Next can load this module
 * more than once (separate route bundles, dev reloads), and two write queues or two
 * locks would be no queue and no lock at all.
 */
const g = globalThis as typeof globalThis & {
  __setuWriteQueue?: Promise<void>;
  __setuDbLock?: Promise<unknown>;
};

function parseDb(raw: string): Db {
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.users)) throw new Error("not a Setu database");
  const db: Db = { ...emptyDb(), ...parsed };
  for (const u of db.users) u.role ??= "student";
  return db;
}

/** Read the database. Only a file that does not exist yet reads as empty. */
export async function readDb(): Promise<Db> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return parseDb(await fs.readFile(DB_PATH, "utf8"));
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code === "ENOENT") return emptyDb();
      lastError = err;
      await new Promise((r) => setTimeout(r, 50 * (attempt + 1)));
    }
  }
  throw new Error(`${path.relative(process.cwd(), DB_PATH)} cannot be read; refusing to treat it as empty.`, { cause: lastError });
}

/** Save the database atomically (temp file + rename). Writes are queued one at a time. */
export async function writeDb(db: Db): Promise<void> {
  const run = (g.__setuWriteQueue ?? Promise.resolve()).then(async () => {
    const text = JSON.stringify(db, null, 2);
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    const tmp = `${DB_PATH}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`;
    await fs.writeFile(tmp, text, "utf8");
    await fs.rename(tmp, DB_PATH);
  });
  g.__setuWriteQueue = run.catch(() => undefined);
  return run;
}

/**
 * Run a read -> modify -> write against the db one at a time within this server
 * process. Without it, two routes that read the same snapshot each write their own
 * copy back and the later one silently erases the earlier one's change.
 *
 * Never await withDbLock from inside a withDbLock callback: it would wait on itself.
 */
export function withDbLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = (g.__setuDbLock ?? Promise.resolve()).then(fn, fn);
  g.__setuDbLock = run.catch(() => undefined);
  return run;
}

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const s = salt ?? randomBytes(16).toString("hex");
  const hash = scryptSync(password, s, 64).toString("hex");
  return { hash, salt: s };
}

export function verifyPassword(password: string, user: DbUser): boolean {
  const { hash } = hashPassword(password, user.salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(user.passHash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * The same hash as hashPassword, computed on libuv's thread pool instead of the main
 * thread: a burst of sign-ins then can't freeze every other request while it hashes.
 */
export function hashPasswordAsync(password: string, salt?: string): Promise<{ hash: string; salt: string }> {
  const s = salt ?? randomBytes(16).toString("hex");
  return new Promise((resolve, reject) =>
    scrypt(password, s, 64, (err, key) => (err ? reject(err) : resolve({ hash: key.toString("hex"), salt: s }))),
  );
}

export async function verifyPasswordAsync(password: string, user: Pick<DbUser, "passHash" | "salt">): Promise<boolean> {
  const { hash } = await hashPasswordAsync(password, user.salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(user.passHash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function newToken(): string {
  return randomBytes(32).toString("hex");
}

export function newId(): string {
  return randomBytes(8).toString("hex");
}

export const SESSION_COOKIE = "setu_session";

/**
 * The signed-in user, or null. Session rules (hashed tokens, absolute and idle
 * expiry, blocked accounts signed out) live in src/lib/auth-session.ts; imported
 * lazily so the two modules never load each other at start-up.
 */
export async function userFromRequest(req: Request): Promise<DbUser | null> {
  const { sessionUser } = await import("./auth-session");
  return sessionUser(req);
}

export function publicUser(u: DbUser) {
  return { id: u.id, email: u.email, name: u.name, plan: u.plan, role: u.role ?? "student" };
}
