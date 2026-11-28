import { createHash, randomBytes, randomInt } from "crypto";
import { newId, type Db, type DbUser } from "./db";
import { push } from "./notify";
import { childLimitFor } from "./parent-link";
import { mailConfigured } from "./mailer";
import { revokeAllForUser } from "./auth-session";
import { gradeNumberFrom } from "./curricula";
import {
  ALL_OFF,
  ALL_ON,
  CODE_ALPHABET,
  CODE_LENGTH,
  CONSENT_CODE,
  INVITE_TTL_MS,
  NOTICE_VERSION,
  OPTIONAL_FEATURES,
  ageFrom,
  ageLooksWrongForGrade,
  birthKey,
  isOptionalFeature,
  isUnder18,
  type ConsentErrorCode,
  type ConsentMethod,
  type ConsentStatus,
  type ConsentView,
  type OptionalFeature,
} from "./consent-shared";
import type { ProfileState } from "./types";

/**
 * Parental consent, server side (see src/lib/consent-shared.ts for the model).
 *
 * Rules that are load-bearing:
 *  - Only a birth MONTH and YEAR are kept (db user.birth), never a day, and never shown
 *    to other students.
 *  - Until a parent says yes, every optional feature is off ON THE SERVER (featureOn), not
 *    just hidden in the app. A switched-off feature also has its stored traces removed
 *    where that is safe (applyFeaturesOff).
 *  - A consent record holds the parent's account id, the time, the notice version and
 *    the method, plus two honesty flags: emailVerified (the parent clicked a link sent
 *    to their own account's address) and sameDevice (the parent account was made while
 *    the child was signed in). Never an IP address, never the parent's email.
 *  - Invite codes and email tokens are stored only as SHA-256 hashes, expire after 7
 *    days, and are single-use.
 *  - One parent account per student. A parent who never said yes can be replaced by
 *    one who holds the child's code; a parent who said yes (or withdrew) can't be
 *    swapped out by whoever holds a new code.
 */

/** A student's birth month and year (only those two numbers). */
export interface BirthInfo {
  birthYear: number;
  /** 1-12 */
  birthMonth: number;
}

/** A yes waiting for the parent to click the link sent to their own account's address. */
interface PendingConfirm {
  parentId: string;
  tokenHash: string;
  at: number;
  method: ConsentMethod;
  features: Partial<Record<OptionalFeature, boolean>>;
}

/** The consent state kept on a student's account. */
export interface ChildConsent {
  status: "pending" | "given" | "withdrawn";
  /** The parent account that said yes (kept after a withdrawal, for the record). */
  parentId?: string;
  givenAt?: number;
  noticeVersion?: string;
  method?: ConsentMethod;
  /** The parent confirmed from their account's own inbox (only when email is configured). */
  emailVerified?: boolean;
  /** The parent account was created while this child was signed in on that browser. */
  sameDevice?: boolean;
  withdrawnAt?: number;
  /** The parent's switches, every feature written out when they say yes. Missing means off. */
  features?: Partial<Record<OptionalFeature, boolean>>;
  /** The live invite: hashes only. */
  invite?: { codeHash: string; tokenHash?: string; at: number; emailedAt?: number };
  /** A yes waiting for the parent's email confirmation. */
  confirm?: PendingConfirm;
  /**
   * The birth year given says 18+, but the grade says school (ageLooksWrongForGrade):
   * treated as under 18 until a parent says yes or an admin corrects the date.
   */
  ageDoubt?: boolean;
}

/** One line of the consent history (db.consentLog). Ids and facts only: no names, no IPs. */
export interface ConsentRecord {
  id: string;
  childId: string;
  /** The account that acted: the parent, the student themselves, or an admin. */
  actorId: string;
  at: number;
  action: "given" | "withdrawn" | "features" | "deleted" | "replaced" | "unlinked" | "birth";
  method?: ConsentMethod;
  noticeVersion?: string;
  emailVerified?: boolean;
  sameDevice?: boolean;
  /** e.g. "buddies:off, push:off", "from parent <id>", "by parent, earlier" */
  detail?: string;
}

const LOG_CAP = 20_000;

export const CONSENT_MESSAGE = "A parent needs to say yes before this part of Setu opens.";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

function isStudent(u: Pick<DbUser, "role">): boolean {
  return (u.role ?? "student") === "student";
}

/** Where this account stands. Staff, parents and adults never need consent. */
export function consentStatusOf(u: Pick<DbUser, "role" | "birth" | "consent">, now: number = Date.now()): ConsentStatus {
  if (!isStudent(u)) return "not-needed";
  const s = u.consent?.status;
  if (!u.birth) return s === "given" ? "given" : s === "withdrawn" ? "withdrawn" : "age-needed";
  if (!isUnder18(u.birth.birthYear, u.birth.birthMonth, now) && !u.consent?.ageDoubt) return "not-needed";
  return s === "given" || s === "withdrawn" ? s : "pending";
}

/** Can this account use that optional feature right now? (The server's own check.) */
export function featureOn(u: Pick<DbUser, "role" | "birth" | "consent"> | null | undefined, feature: OptionalFeature, now: number = Date.now()): boolean {
  if (!u) return false;
  const status = consentStatusOf(u, now);
  if (status === "not-needed") return true;
  if (status !== "given") return false;
  // Only what the parent switched on: a feature added after they said yes stays off
  // until they choose it (the Privacy notice promises this).
  return u.consent?.features?.[feature] === true;
}

export function effectiveFeatures(u: Pick<DbUser, "role" | "birth" | "consent">, now: number = Date.now()): Record<OptionalFeature, boolean> {
  const out = { ...ALL_OFF };
  for (const f of OPTIONAL_FEATURES) out[f] = featureOn(u, f, now);
  return out;
}

/**
 * True for a student account whose per-person usage and profile details must stay out
 * of the admin console: anyone who is, or may be, under 18.
 */
export function isMinorStudent(u: Pick<DbUser, "role" | "birth" | "consent">, now: number = Date.now()): boolean {
  return isStudent(u) && consentStatusOf(u, now) !== "not-needed";
}

/** The 403 a gated route answers with; the app shows the consent card on `code`. */
export function consentBlocked(): Response {
  return Response.json({ error: CONSENT_MESSAGE, code: CONSENT_CODE }, { status: 403 });
}

export function linkedParentOf(db: Db, childId: string): DbUser | undefined {
  return db.users.find((u) => u.role === "parent" && !u.blocked && (u.children ?? []).includes(childId));
}

export function consentViewFor(db: Db, u: DbUser, now: number = Date.now()): ConsentView {
  const status = consentStatusOf(u, now);
  const invite = u.consent?.invite;
  const live = invite && now - invite.at < INVITE_TTL_MS ? invite.at + INVITE_TTL_MS : null;
  return {
    status,
    limited: status === "age-needed" || status === "pending" || status === "withdrawn",
    ageDoubt: status !== "not-needed" && !!u.consent?.ageDoubt,
    features: effectiveFeatures(u, now),
    parentLinked: !!linkedParentOf(db, u.id),
    inviteExpiresAt: status === "given" || status === "not-needed" ? null : live,
    emailAvailable: mailConfigured(),
  };
}

// ---------- invites ----------

function newCode(): string {
  let s = "";
  for (let i = 0; i < CODE_LENGTH; i++) s += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return s;
}

/**
 * A fresh invite for this student (replacing any earlier one). Returns the code, and a
 * long link token when `withToken` (the email path). The caller saves.
 */
export function makeInvite(child: DbUser, opts: { withToken?: boolean; now?: number } = {}): { code: string; token: string | null } {
  const now = opts.now ?? Date.now();
  const code = newCode();
  const token = opts.withToken ? randomBytes(32).toString("base64url") : null;
  child.consent ??= { status: "pending" };
  child.consent.invite = { codeHash: sha(`code:${code}`), tokenHash: token ? sha(`token:${token}`) : undefined, at: now, emailedAt: token ? now : undefined };
  return { code, token };
}

/** The student a live invite code or email token belongs to, or null. */
export function childForInvite(db: Db, ref: { code?: string; token?: string }, now: number = Date.now()): { child: DbUser; method: ConsentMethod } | null {
  const codeHash = ref.code ? sha(`code:${ref.code}`) : null;
  const tokenHash = ref.token ? sha(`token:${ref.token}`) : null;
  if (!codeHash && !tokenHash) return null;
  for (const u of db.users) {
    const inv = u.consent?.invite;
    if (!inv || u.blocked || !isStudent(u) || now - inv.at >= INVITE_TTL_MS) continue;
    if (tokenHash && inv.tokenHash === tokenHash) return { child: u, method: "email-link" };
    if (codeHash && inv.codeHash === codeHash) return { child: u, method: inv.emailedAt ? "email-link" : "invite-code" };
  }
  return null;
}

// ---------- the history ----------

function log(db: Db, rec: Omit<ConsentRecord, "id" | "at"> & { at?: number }): void {
  db.consentLog ??= [];
  db.consentLog.push({ id: newId(), at: rec.at ?? Date.now(), ...rec });
  if (db.consentLog.length > LOG_CAP) db.consentLog.splice(0, db.consentLog.length - LOG_CAP);
}

export function cleanFeatures(raw: unknown): Partial<Record<OptionalFeature, boolean>> {
  const out: Partial<Record<OptionalFeature, boolean>> = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (isOptionalFeature(k) && typeof v === "boolean") out[k] = v;
  return out;
}

function featureList(f: Partial<Record<OptionalFeature, boolean>>): string {
  return OPTIONAL_FEATURES.map((k) => `${k}:${f[k] === true ? "on" : "off"}`).join(", ");
}

/**
 * Remove what a switched-off feature left behind, where removing it is safe:
 *  analytics -> the child's per-day usage records
 *  readingNote -> the child's read-aloud answer facts (ProfileState.readingAttempts)
 */
export function applyFeaturesOff(db: Db, childId: string, off: OptionalFeature[]): void {
  for (const f of off) {
    if (f === "analytics") db.activity = (db.activity ?? []).filter((a) => a.userId !== childId);
    if (f === "readingNote" && db.states[childId]?.readingAttempts) db.states[childId] = { ...db.states[childId], readingAttempts: [] };
  }
}

/**
 * Housekeeping: usage records of every student whose parent hasn't switched them on
 * are removed. Returns whether anything changed; the caller saves.
 */
export function sweepSwitchedOffTraces(db: Db, now: number = Date.now()): { changed: boolean } {
  const noAnalytics = new Set(db.users.filter((u) => isStudent(u) && !featureOn(u, "analytics", now)).map((u) => u.id));
  const a0 = db.activity?.length ?? 0;
  if (a0) db.activity = db.activity!.filter((a) => !noAnalytics.has(a.userId));
  return { changed: a0 !== (db.activity?.length ?? 0) };
}

type Fail = { ok: false; status: number; error: string; code: ConsentErrorCode };
type Outcome = { ok: true } | Fail;

const fail = (status: number, code: ConsentErrorCode, error: string): Fail => ({ ok: false, status, code, error });

/**
 * Whether `parent` may say yes for `child`. A different parent already linked is
 * replaced only if they never said yes themselves: a parent who said yes, or said yes
 * and withdrew, can't be swapped out by whoever holds a new code (that would let a
 * child undo a withdrawal).
 */
function checkCanGive(db: Db, parentIn: DbUser, childIn: DbUser): { parent: DbUser; child: DbUser; replace: DbUser | null } | Fail {
  const parent = db.users.find((u) => u.id === parentIn.id);
  const child = db.users.find((u) => u.id === childIn.id);
  if (!parent || parent.role !== "parent" || parent.blocked) return fail(403, "gone", "Only a parent account can say yes.");
  if (!child || !isStudent(child) || child.blocked) return fail(404, "gone", "That student account is not here any more.");
  if (consentStatusOf(child) === "not-needed") return fail(409, "adult", "This student is 18 or older and manages their own account.");
  const other = linkedParentOf(db, child.id);
  let replace: DbUser | null = null;
  if (other && other.id !== parent.id) {
    const otherAnswered = child.consent?.parentId === other.id && (child.consent.status === "given" || child.consent.status === "withdrawn");
    if (otherAnswered)
      return fail(
        409,
        "other-parent",
        "This student is connected to a different parent account that has already answered. If that isn't you, ask the child's teacher to help.",
      );
    replace = other;
  }
  if (!(parent.children ?? []).includes(child.id) && (parent.children ?? []).length >= childLimitFor(parent))
    return fail(409, "child-limit", "Your parent account can't add another child right now.");
  return { parent, child, replace };
}

/**
 * A parent says yes (the caller has checked the parent ticked both confirmations and
 * saves the db). Links the child to this parent if they are not linked yet, replacing a
 * linked parent who never answered (who is told, without the child's name).
 */
export function giveConsent(
  db: Db,
  parentIn: DbUser,
  childIn: DbUser,
  method: ConsentMethod,
  features: Partial<Record<OptionalFeature, boolean>>,
  opts: { emailVerified?: boolean; now?: number } = {},
): Outcome {
  const now = opts.now ?? Date.now();
  const can = checkCanGive(db, parentIn, childIn);
  if ("ok" in can) return can;
  const { parent, child, replace } = can;
  if (replace) {
    replace.children = (replace.children ?? []).filter((c) => c !== child.id);
    log(db, { childId: child.id, actorId: parent.id, action: "replaced", detail: `from parent ${replace.id}`, at: now });
    push(db, replace.id, {
      kind: "info",
      title: "A student was connected to another parent account",
      body: "Someone with the student's code said yes from a different parent account, so the link to yours ended. If that seems wrong, ask the child's teacher to help.",
      href: "/parent",
      dedupe: `consent-replaced:${child.id}:${now}`,
    });
  }
  parent.children ??= [];
  if (!parent.children.includes(child.id)) parent.children.push(child.id);
  // Any waiting link request for this child is settled now.
  db.parentLinkRequests = (db.parentLinkRequests ?? []).filter((r) => r.childId !== child.id);

  const chosen = { ...ALL_ON, ...features };
  const sameDevice = !!parent.madeOnStudentSession && parent.madeOnStudentSession === child.id;
  const emailVerified = !!opts.emailVerified;
  child.consent = {
    status: "given",
    parentId: parent.id,
    givenAt: now,
    noticeVersion: NOTICE_VERSION,
    method,
    features: chosen,
    ...(emailVerified ? { emailVerified } : {}),
    ...(sameDevice ? { sameDevice } : {}),
    ...(child.consent?.ageDoubt ? { ageDoubt: true } : {}),
  };
  const off = OPTIONAL_FEATURES.filter((f) => chosen[f] === false);
  applyFeaturesOff(db, child.id, off);
  log(db, {
    childId: child.id,
    actorId: parent.id,
    action: "given",
    method,
    noticeVersion: NOTICE_VERSION,
    detail: featureList(chosen),
    at: now,
    ...(emailVerified ? { emailVerified } : {}),
    ...(sameDevice ? { sameDevice } : {}),
  });
  push(db, child.id, {
    kind: "parent-linked",
    title: "A parent said yes to Setu",
    body: "The extras your parent chose are open now.",
    href: "/",
    dedupe: `consent-given:${now}`,
  });
  return { ok: true };
}

/** How long a parent has to click the confirmation sent to their own address. */
export const CONFIRM_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Email configured: a parent's yes waits until they click a link sent to their own
 * account's address (proving the inbox is theirs, which sign-up never checks). The same
 * checks as giveConsent run now and again on the click. Returns the one-time token for
 * the email; the caller saves and sends.
 */
export function startEmailConfirm(
  db: Db,
  parentIn: DbUser,
  childIn: DbUser,
  method: ConsentMethod,
  features: Partial<Record<OptionalFeature, boolean>>,
  now: number = Date.now(),
): { ok: true; token: string; parentEmail: string } | Fail {
  const can = checkCanGive(db, parentIn, childIn);
  if ("ok" in can) return can;
  const token = randomBytes(32).toString("base64url");
  can.child.consent ??= { status: "pending" };
  can.child.consent.confirm = { parentId: can.parent.id, tokenHash: sha(`confirm:${token}`), at: now, method, features: { ...ALL_ON, ...features } };
  return { ok: true, token, parentEmail: can.parent.email };
}

/** The parent clicked the confirmation link: the yes is recorded now (the caller saves). */
export function confirmByToken(db: Db, token: string, now: number = Date.now()): (Outcome & { childFirstName?: string }) {
  const hash = sha(`confirm:${token}`);
  const child = db.users.find((u) => u.consent?.confirm?.tokenHash === hash);
  const pending = child?.consent?.confirm;
  if (!child || !pending || now - pending.at >= CONFIRM_TTL_MS)
    return fail(404, "bad-confirm", "That link isn't working. It may have expired or been used already: say yes again from the start.");
  const parent = db.users.find((u) => u.id === pending.parentId);
  if (!parent) return fail(404, "gone", "That parent account is not here any more.");
  const out = giveConsent(db, parent, child, pending.method, pending.features, { emailVerified: true, now });
  if (out.ok) return { ...out, childFirstName: child.name.split(/\s+/)[0] || "" };
  return out;
}

/** The parent switches optional features (consent must be in force). */
export function setFeatures(db: Db, parent: DbUser, childId: string, features: Partial<Record<OptionalFeature, boolean>>): Outcome {
  const child = db.users.find((u) => u.id === childId);
  if (!child || !(parent.children ?? []).includes(childId)) return fail(404, "not-linked", "That child isn't linked to your account.");
  if (consentStatusOf(child) !== "given") return fail(409, "no-consent", "Say yes to Setu first; then you can choose features.");
  const before = { ...ALL_OFF, ...(child.consent?.features ?? {}) };
  const after = { ...before, ...features };
  child.consent = { ...child.consent!, features: after };
  const off = OPTIONAL_FEATURES.filter((f) => before[f] && !after[f]);
  applyFeaturesOff(db, child.id, off);
  log(db, { childId: child.id, actorId: parent.id, action: "features", detail: featureList(after) });
  return { ok: true };
}

/** The parent withdraws consent: every optional feature switches off. */
export function withdrawConsent(db: Db, parent: DbUser, childId: string, now: number = Date.now()): Outcome {
  const child = db.users.find((u) => u.id === childId);
  if (!child || !(parent.children ?? []).includes(childId)) return fail(404, "not-linked", "That child isn't linked to your account.");
  if (consentStatusOf(child, now) !== "given") return fail(409, "no-consent", "There is no consent in force to withdraw.");
  child.consent = { ...child.consent!, status: "withdrawn", withdrawnAt: now, invite: undefined, confirm: undefined };
  applyFeaturesOff(db, child.id, [...OPTIONAL_FEATURES]);
  log(db, { childId: child.id, actorId: parent.id, action: "withdrawn", noticeVersion: child.consent.noticeVersion, at: now });
  push(db, child.id, {
    kind: "info",
    title: "Your parent changed your Setu settings",
    body: "Your lessons and progress are all here. Some extras are paused for now.",
    href: "/",
    dedupe: `consent-withdrawn:${now}`,
  });
  return { ok: true };
}

// ---------- birth month and year ----------

export type BirthActor = { kind: "student" | "parent"; id: string };

/**
 * Save or correct a student's birth month and year (the caller saves).
 *  - The student: once if none is saved; afterwards only to a LATER date (younger),
 *    which can only add protection. A plausibility check against the grade applies.
 *  - The linked parent (while the student is not an adult on record): any date.
 *    Their word clears the grade doubt.
 * Becoming limited removes what the optional features left behind. Logged without the
 * date itself.
 */
export function setBirth(db: Db, childIn: DbUser, birth: BirthInfo, by: BirthActor, now: number = Date.now()): Outcome {
  const child = db.users.find((u) => u.id === childIn.id);
  if (!child || !isStudent(child)) return fail(404, "gone", "That student account is not here any more.");
  const before = consentStatusOf(child, now);
  const earlier = !!child.birth && birthKey(birth) < birthKey(child.birth);
  if (by.kind === "student" && earlier)
    return fail(
      409,
      child.birth ? "birth-earlier" : "birth-saved",
      "Your birth month and year are already saved. If they need to be earlier, a parent can change them from their parent page.",
    );
  if (by.kind === "parent") {
    const parent = db.users.find((u) => u.id === by.id);
    if (!parent || !(parent.children ?? []).includes(child.id)) return fail(404, "not-linked", "That child isn't linked to your account.");
    if (before === "not-needed") return fail(403, "adult", "This student is 18 or older and manages their own account.");
  }
  child.birth = { birthYear: birth.birthYear, birthMonth: birth.birthMonth };
  const doubt = by.kind === "student" ? ageLooksWrongForGrade(birth, gradeNumberFrom(child.grade), now) : false;
  const minor = isUnder18(birth.birthYear, birth.birthMonth, now);
  if (minor || doubt) child.consent ??= { status: "pending" };
  if (child.consent) {
    if (doubt) child.consent.ageDoubt = true;
    else delete child.consent.ageDoubt;
  }
  const st = db.states[child.id] as ProfileState | undefined;
  if (st?.personalization) st.personalization = { ...st.personalization, age: ageFrom(birth.birthYear, birth.birthMonth, now) };
  const after = consentStatusOf(child, now);
  if (after !== "not-needed" && after !== "given" && (before === "not-needed" || before === "given"))
    applyFeaturesOff(db, child.id, [...OPTIONAL_FEATURES]);
  log(db, {
    childId: child.id,
    actorId: by.id,
    action: "birth",
    detail: `by ${by.kind}${child.birth && earlier ? ", earlier" : ""}${doubt ? ", grade doubt" : ""}`,
    at: now,
  });
  return { ok: true };
}

// ---------- the data, for the parent (or an adult student) ----------

/**
 * Everything Setu keeps about one student, as JSON for their parent (or for the
 * student themselves). Other children are never named. Secrets (password hash, session
 * keys, invite and confirmation hashes, reset tokens) are left out.
 *
 * KEEP IN STEP with deleteStudentAccount below: every place a student id lives is
 * either exported here or deliberately left out (and said so).
 */
export async function exportChildData(db: Db, child: DbUser): Promise<Record<string, unknown>> {
  const id = child.id;
  const iso = (t: number | undefined | null) => (t ? new Date(t).toISOString() : null);
  const c = child.consent;
  const consent = c
    ? {
        status: c.status,
        parentId: c.parentId ?? null,
        givenAt: iso(c.givenAt),
        withdrawnAt: iso(c.withdrawnAt),
        noticeVersion: c.noticeVersion ?? null,
        method: c.method ?? null,
        emailVerified: !!c.emailVerified,
        features: c.features ?? null,
        inviteCreatedAt: iso(c.invite?.at),
        waitingForEmailConfirmationSince: iso(c.confirm?.at),
      }
    : null;
  const sessions = Object.entries(db.sessionMeta ?? {})
    .filter(([, m]) => m.userId === id)
    .map(([, m]) => ({ startedAt: iso(m.createdAt), lastUsedAt: iso(m.lastSeenAt) }));
  return {
    exportedAt: new Date().toISOString(),
    noticeVersion: NOTICE_VERSION,
    about:
      "Everything Setu keeps about this student. Other students are never named here. Passwords are stored only as a one-way hash and are not included, nor are sign-in keys.",
    account: {
      id,
      email: child.email,
      name: child.name,
      grade: child.grade,
      goals: child.goals,
      plan: child.plan,
      role: child.role,
      createdAt: iso(child.createdAt),
      birth: child.birth ? { year: child.birth.birthYear, month: child.birth.birthMonth } : null,
      classId: child.classId ?? null,
    },
    consent,
    consentHistory: (db.consentLog ?? []).filter((r) => r.childId === id),
    learningProgress: db.states[id] ?? null,
    homework: db.homework.filter((h) => h.studentId === id),
    progressReports: (db.reports ?? []).filter((r) => r.studentId === id),
    notifications: (db.notifications ?? []).filter((n) => n.userId === id),
    usageByDay: (db.activity ?? []).filter((a) => a.userId === id).map((a) => ({ day: a.day, minutes: a.minutes, features: a.features })),
    signInSessions: sessions,
    parentLinkRequestsWaiting: (db.parentLinkRequests ?? []).filter((r) => r.childId === id).length,
  };
}

// ---------- deletion ----------

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** "<full name> handed in…" -> "A student handed in…" (full name first, then first name). */
function scrubName(text: string, names: string[]): string {
  let out = text;
  for (const n of names) {
    if (n.length < 2) continue;
    out = out.replace(new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(n)}(?=$|[^\\p{L}\\p{N}])`, "gu"), "$1A student");
  }
  return out;
}

/**
 * Delete a student's account and what belongs to it (the caller saves, inside
 * withDbLock). A short consent-log line (ids only) is kept as the record that the
 * deletion happened; the audit log keeps the id but not the name.
 */
export function deleteStudentAccount(db: Db, childId: string, actorId: string): { notesKey: string } | null {
  const child = db.users.find((u) => u.id === childId);
  if (!child || !isStudent(child)) return null;
  const id = child.id;
  const names = [child.name.trim(), child.name.trim().split(/\s+/)[0] ?? ""].filter((n, i, a) => n && a.indexOf(n) === i);
  db.users = db.users.filter((u) => u.id !== id);
  for (const u of db.users) if (u.children?.includes(id)) u.children = u.children.filter((c) => c !== id);
  delete db.states[id];
  revokeAllForUser(db, id);
  db.homework = db.homework.filter((h) => h.studentId !== id);
  db.reports = (db.reports ?? []).filter((r) => r.studentId !== id);
  db.notifications = (db.notifications ?? []).filter((n) => n.userId !== id);
  db.activity = (db.activity ?? []).filter((a) => a.userId !== id);
  db.resetTokens = (db.resetTokens ?? []).filter((t) => t.userId !== id);
  db.parentLinkRequests = (db.parentLinkRequests ?? []).filter((r) => r.childId !== id);
  for (const k of db.schoolClasses ?? []) if (k.studentIds.includes(id)) k.studentIds = k.studentIds.filter((x) => x !== id);
  for (const u of db.users) if (u.madeOnStudentSession === id) delete u.madeOnStudentSession;
  // Other people's notifications that name the child keep their meaning without the name.
  for (const n of db.notifications ?? []) {
    n.title = scrubName(n.title, names);
    if (n.body) n.body = scrubName(n.body, names);
  }
  // The audit trail keeps the id (the security record) but not the name.
  for (const e of db.auditLog ?? []) if (e.targetId === id) e.targetName = "(deleted account)";
  log(db, { childId: id, actorId, action: "deleted" });
  return { notesKey: id };
}

/** After the deletion's save succeeded. Nothing is stored outside the database, so nothing more to remove. */
export async function afterStudentDeleted(_notesKey: string): Promise<void> {}
