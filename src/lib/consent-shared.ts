/**
 * Parental consent for students under 18: the parts both the browser and the server use.
 *
 * Why this exists: India's Digital Personal Data Protection Act 2023, section 9, asks for
 * the verifiable consent of a parent or lawful guardian before a child's (under 18)
 * personal data is processed, and bars tracking, behavioural monitoring and targeted
 * advertising directed at children. The DPDP Rules 2025 (notified 13 November 2025) set
 * out how; Rule 10 (verifiable consent) applies from May 2027. Server rules live in
 * src/lib/consent.ts. Setu never claims to be "compliant" or "certified": the pages
 * describe what Setu does.
 *
 * The model:
 *  - A student gives their birth month and year at sign-up (nothing finer). Under 18
 *    means the account starts CONSENT-PENDING: lessons and progress work, every optional
 *    feature below is off, and the student is shown how to ask a parent.
 *  - A parent says yes from a parent account (an invite code from the child, an email
 *    link when email is configured, or a child already linked to them). Setu records
 *    who, when, which notice version and how: never an IP address.
 *  - The parent can switch optional features on and off, download the data, withdraw
 *    consent, or delete the child's account.
 */

/** Bump when the wording of /privacy or /terms changes in a way a parent agrees to. */
export const NOTICE_VERSION = "2026-11-23";

/**
 * Everything a child can use only once a parent has said yes. Each one is checked ON THE
 * SERVER (featureOn in src/lib/consent.ts). Notes a child writes or saves (the notebook)
 * are core learning data, like progress, so they are not on this list.
 */
export const OPTIONAL_FEATURES = ["analytics", "readingNote"] as const;
export type OptionalFeature = (typeof OPTIONAL_FEATURES)[number];

export function isOptionalFeature(x: unknown): x is OptionalFeature {
  return typeof x === "string" && (OPTIONAL_FEATURES as readonly string[]).includes(x);
}

/**
 * not-needed  an adult, a parent/educator/staff account, or an admin's preview
 * age-needed  a student account from before birth dates were asked (treated as pending)
 * pending     under 18, no parent has said yes yet
 * given       a parent said yes
 * withdrawn   a parent said yes, then withdrew it
 */
export type ConsentStatus = "not-needed" | "age-needed" | "pending" | "given" | "withdrawn";

/**
 * How the parent reached the child. None of these proves who the parent is: see
 * ConsentRecord.emailVerified / sameDevice in src/lib/consent.ts, and the lawyer note
 * "consent.verify".
 */
export type ConsentMethod = "invite-code" | "email-link" | "linked-parent";

/** What the app needs to know about the signed-in student. Never holds the birth date. */
export interface ConsentView {
  status: ConsentStatus;
  /** True while optional features are held back (age-needed, pending, withdrawn). */
  limited: boolean;
  /**
   * The birth year given says 18 or older, but the grade says school: Setu asks a
   * parent anyway (see ageLooksWrongForGrade).
   */
  ageDoubt: boolean;
  /** Effective switches: what the student can use right now. */
  features: Record<OptionalFeature, boolean>;
  /** A parent account is linked to this student (it may or may not have said yes). */
  parentLinked: boolean;
  /** An invite code is live, and when it stops working. */
  inviteExpiresAt: number | null;
  /** Email to a parent works on this server (RESEND_API_KEY set). */
  emailAvailable: boolean;
}

export const ALL_ON: Record<OptionalFeature, boolean> = {
  analytics: true,
  readingNote: true,
};

export const ALL_OFF: Record<OptionalFeature, boolean> = {
  analytics: false,
  readingNote: false,
};

/**
 * Stable error codes the consent APIs send next to their English `error`, so each
 * screen can show the message in the reader's language (unknown codes fall back to
 * the English text).
 */
export type ConsentErrorCode =
  | "bad-code"
  | "not-linked"
  | "other-parent"
  | "tick-both"
  | "confirm-name"
  | "no-consent"
  | "child-limit"
  | "gone"
  | "adult"
  | "birth-earlier"
  | "birth-saved"
  | "bad-birth"
  | "no-mail"
  | "mail-failed"
  | "bad-confirm"
  | "too-many";

/** An invite code or email link works for this long. */
export const INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** No 0/O, 1/I/L: a parent may type it from a phone screen. */
export const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const CODE_LENGTH = 8;

/** "k7m2 q9xd" or "K7M2-Q9XD" -> "K7M2Q9XD" (or "" if it can't be a code). */
export function normaliseCode(raw: unknown): string {
  const s = String(raw ?? "").toUpperCase().replace(/[\s-]/g, "");
  if (s.length !== CODE_LENGTH) return "";
  for (const ch of s) if (!CODE_ALPHABET.includes(ch)) return "";
  return s;
}

/** "K7M2Q9XD" -> "K7M2-Q9XD" for showing. */
export function formatCode(code: string): string {
  return code.length === CODE_LENGTH ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
}

/**
 * Under 18 on `now`, from a birth month and year only. The day is unknown, so a
 * birthday month counts as still 17 until it is over: Setu treats someone as an adult
 * only from the first day of the month after their 18th birthday month.
 */
export function isUnder18(birthYear: number, birthMonth: number, now: number = Date.now()): boolean {
  const adultFrom = Date.UTC(birthYear + 18, birthMonth, 1); // month is 1-12, so this is the month AFTER
  return now < adultFrom;
}

/** Whole years old, at least (the youngest they could be, given only month and year). */
export function ageFrom(birthYear: number, birthMonth: number, now: number = Date.now()): number {
  const d = new Date(now);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + 1;
  return y - birthYear - (m <= birthMonth ? 1 : 0);
}

/**
 * A birth month and year from untrusted input, or null. Students are 4 to 100: younger
 * than 4 is a typo, and a learning app has no 100-year-old students worth a special case.
 */
export function parseBirth(yearIn: unknown, monthIn: unknown, now: number = Date.now()): { birthYear: number; birthMonth: number } | null {
  const birthYear = Number(yearIn);
  const birthMonth = Number(monthIn);
  if (!Number.isInteger(birthYear) || !Number.isInteger(birthMonth)) return null;
  if (birthMonth < 1 || birthMonth > 12) return null;
  const thisYear = new Date(now).getUTCFullYear();
  if (birthYear > thisYear - 4 || birthYear < thisYear - 100) return null;
  return { birthYear, birthMonth };
}

/** A birth month and year as one comparable number: bigger means born later (younger). */
export function birthKey(b: { birthYear: number; birthMonth: number }): number {
  return b.birthYear * 12 + (b.birthMonth - 1);
}

/**
 * Self-declared age is the weak point of the whole flow (a child can pick an older
 * year). This catches the plain cases: 18 or older by the birth year given, but in a
 * school grade that is 8 or more years younger than that age (Grade 10 at 18, Grade 12
 * at 20). Setu then still asks a parent, gently. `gradeNum` is from gradeNumberFrom;
 * null (no school grade) never raises a doubt.
 */
export function ageLooksWrongForGrade(
  birth: { birthYear: number; birthMonth: number },
  gradeNum: number | null,
  now: number = Date.now(),
): boolean {
  if (gradeNum === null || !Number.isFinite(gradeNum)) return false;
  if (isUnder18(birth.birthYear, birth.birthMonth, now)) return false;
  return ageFrom(birth.birthYear, birth.birthMonth, now) - gradeNum >= 8;
}

/** sessionStorage key: the /consent page a signed-out parent was on, resumed after sign-in. */
export const CONSENT_RESUME_KEY = "setu-consent-resume";

/** The error a gated API answers with: the app shows the consent card on this code. */
export const CONSENT_CODE = "consent-needed";
