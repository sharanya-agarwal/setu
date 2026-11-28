import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb, type Db, type DbUser } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { MINUTE, TOO_MANY, clientIp, take, takeEach, type Limit } from "@/lib/auth-rate-limit";
import { mailConfigured, sendMail } from "@/lib/mailer";
import { publicOrigin } from "@/lib/reset";
import {
  CONFIRM_TTL_MS,
  childForInvite,
  cleanFeatures,
  confirmByToken,
  consentStatusOf,
  effectiveFeatures,
  giveConsent,
  setBirth,
  setFeatures,
  startEmailConfirm,
  withdrawConsent,
} from "@/lib/consent";
import { ALL_OFF, ALL_ON, NOTICE_VERSION, normaliseCode, parseBirth, type ConsentMethod } from "@/lib/consent-shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The parent's side of consent (src/lib/consent.ts). Signed-in PARENT accounts only,
 * except "confirm" (the link in the confirmation email, which proves the inbox).
 *
 *   GET  ?code=K7M2-Q9XD | ?t=<email token> | ?childId=<linked child>
 *        -> { child: { firstName, grade }, status, features, record, noticeVersion, outdated }
 *   POST { action: "give", code | t | childId, confirmParent: true, confirmAdult: true, features }
 *        -> the yes is recorded; or, when email is configured, { pendingEmail: true } and a
 *           confirmation link goes to the parent account's own address first
 *   POST { action: "confirm", confirm: <token> }   (no sign-in needed)
 *   POST { action: "features", childId, features }
 *   POST { action: "withdraw", childId }
 *   POST { action: "birth", childId, birthYear, birthMonth }  correct the child's birth date
 *
 * Errors carry a stable `code` (ConsentErrorCode) next to the English `error`.
 * A code is 8 characters from a 31-letter alphabet and lives 7 days; lookups are
 * rate-limited per parent and per IP so codes can't be guessed.
 */

const LOOKUPS_PER_PARENT: Limit = { max: 30, windowMs: 60 * MINUTE };
const LOOKUPS_PER_IP: Limit = { max: 60, windowMs: 60 * MINUTE };
const CONFIRMS_PER_IP: Limit = { max: 30, windowMs: 60 * MINUTE };
/** Confirmation emails: per parent per day, and site-wide per hour. */
const CONFIRM_MAILS_PER_PARENT: Limit = { max: 5, windowMs: 24 * 60 * MINUTE };
const CONFIRM_MAILS_GLOBAL: Limit = { max: 200, windowMs: 60 * MINUTE };

type Ref = { code?: string; token?: string; childId?: string };

const err = (status: number, code: string, error: string) => NextResponse.json({ error, code }, { status });

function refFrom(src: { get(k: string): string | null } | Record<string, unknown> | null): Ref {
  const get = (k: string): string => {
    if (!src) return "";
    const v = typeof (src as { get?: unknown }).get === "function" ? (src as { get(k: string): string | null }).get(k) : (src as Record<string, unknown>)[k];
    return typeof v === "string" ? v : "";
  };
  return {
    code: normaliseCode(get("code")) || undefined,
    token: get("t").slice(0, 200) || undefined,
    childId: get("childId").slice(0, 64) || undefined,
  };
}

async function parentFrom(req: Request): Promise<{ parent: DbUser } | { error: Response }> {
  const user = await userFromRequest(req);
  if (!user) return { error: err(401, "signed-out", "Please sign in to a parent account.") };
  if (user.role !== "parent" || user.blocked)
    return {
      error: err(403, "not-parent", "Only a parent account can say yes. Ask your parent to open this link on their own phone or computer."),
    };
  return { parent: user };
}

/** The child this request is about, and how the parent reached them. */
function resolve(db: Db, parent: DbUser, ref: Ref): { child: DbUser; method: ConsentMethod } | null {
  if (ref.childId) {
    const me = db.users.find((u) => u.id === parent.id);
    if (!(me?.children ?? []).includes(ref.childId)) return null;
    const child = db.users.find((u) => u.id === ref.childId && (u.role ?? "student") === "student");
    return child ? { child, method: "linked-parent" } : null;
  }
  return childForInvite(db, { code: ref.code, token: ref.token });
}

function describe(child: DbUser, linked: boolean) {
  const c = child.consent;
  const status = consentStatusOf(child);
  const record =
    c && (c.status === "given" || c.status === "withdrawn")
      ? {
          givenAt: c.givenAt ?? null,
          method: c.method ?? null,
          noticeVersion: c.noticeVersion ?? null,
          withdrawnAt: c.withdrawnAt ?? null,
          emailVerified: !!c.emailVerified,
        }
      : null;
  return {
    child: { firstName: child.name.split(/\s+/)[0] || "Your child", grade: child.grade, ...(linked ? { id: child.id } : {}) },
    status,
    // The parent's switches (what they chose), and what is open right now.
    // Before a yes, the form starts with everything on; after one, only what they chose.
    choices: record ? { ...ALL_OFF, ...(c?.features ?? {}) } : { ...ALL_ON },
    features: effectiveFeatures(child),
    record,
    noticeVersion: NOTICE_VERSION,
    // The yes was given to an older version of the notice: the parent is asked to review
    // and confirm again. (Features already open stay open meanwhile; see legal notes.)
    outdated: status === "given" && !!record?.noticeVersion && record.noticeVersion !== NOTICE_VERSION,
    awaitingEmail: !!c?.confirm && Date.now() - c.confirm.at < CONFIRM_TTL_MS,
  };
}

const notFound = (ref: Ref) =>
  ref.childId
    ? { status: 404, body: { error: "That child isn't linked to your account.", code: "not-linked" } }
    : { status: 404, body: { error: "That code isn't working. It may have expired: ask your child for a new one.", code: "bad-code" } };

export async function GET(req: Request) {
  const who = await parentFrom(req);
  if ("error" in who) return who.error;
  const ref = refFrom(new URL(req.url).searchParams);
  if (!ref.childId && !ref.code && !ref.token) return err(400, "bad-code", "Enter the code from your child.");
  if (!ref.childId) {
    const limited = takeEach([
      [`consent:lookup:${who.parent.id}`, LOOKUPS_PER_PARENT],
      [`consent:lookup:ip:${clientIp(req)}`, LOOKUPS_PER_IP],
    ]);
    if (limited.limited) return err(429, "too-many", TOO_MANY);
  }
  const db = await readDb();
  const found = resolve(db, who.parent, ref);
  if (!found) {
    const nf = notFound(ref);
    return NextResponse.json(nf.body, { status: nf.status });
  }
  const linked = (db.users.find((u) => u.id === who.parent.id)?.children ?? []).includes(found.child.id);
  return NextResponse.json({ ...describe(found.child, linked), method: found.method }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const body = await readJsonOrNull(req);
  const action = String(body?.action ?? "");

  // The link in the confirmation email: the token is the proof, so no sign-in is needed
  // (the parent may open the email on another device).
  if (action === "confirm") {
    if (take(`consent:confirm:ip:${clientIp(req)}`, CONFIRMS_PER_IP).limited) return err(429, "too-many", TOO_MANY);
    const token = String(body?.confirm ?? "").slice(0, 200);
    if (!token) return err(400, "bad-confirm", "That link isn't complete.");
    const out = await withDbLock(async () => {
      const db = await readDb();
      const result = confirmByToken(db, token);
      if (!result.ok) return { status: result.status, body: { error: result.error, code: result.code } };
      await writeDb(db);
      return { status: 200, body: { ok: true, child: { firstName: result.childFirstName ?? "" } } };
    });
    return NextResponse.json(out.body, { status: out.status });
  }

  const who = await parentFrom(req);
  if ("error" in who) return who.error;
  const ref = refFrom(body && typeof body === "object" ? (body as Record<string, unknown>) : null);
  if (!ref.childId) {
    const limited = takeEach([
      [`consent:lookup:${who.parent.id}`, LOOKUPS_PER_PARENT],
      [`consent:lookup:ip:${clientIp(req)}`, LOOKUPS_PER_IP],
    ]);
    if (limited.limited) return err(429, "too-many", TOO_MANY);
  }

  if (action === "give" && (body?.confirmParent !== true || body?.confirmAdult !== true))
    return err(400, "tick-both", "Please tick both boxes to confirm.");
  if (action !== "give" && action !== "features" && action !== "withdraw" && action !== "birth") return err(400, "unknown", "Unknown action");
  if (action !== "give" && !ref.childId) return err(400, "not-linked", "Which child?");
  const features = cleanFeatures(body?.features);
  const birth = action === "birth" ? parseBirth(body?.birthYear, body?.birthMonth) : null;
  if (action === "birth" && !birth) return err(400, "bad-birth", "Please choose a month and a year.");

  // Email configured: a yes waits for a click in the parent account's own inbox.
  const viaEmail = action === "give" && mailConfigured();
  if (viaEmail && (take(`consent:confirm-mail:${who.parent.id}`, CONFIRM_MAILS_PER_PARENT).limited || take("consent:confirm-mail:all", CONFIRM_MAILS_GLOBAL).limited))
    return err(429, "too-many", TOO_MANY);

  const out = await withDbLock(async () => {
    const db = await readDb();
    const parent = db.users.find((u) => u.id === who.parent.id);
    if (!parent) return { status: 401, body: { error: "Please sign in again." } };
    const found = resolve(db, parent, ref);
    if (!found) return notFound(ref);
    if (viaEmail) {
      const started = startEmailConfirm(db, parent, found.child, found.method, features);
      if (!started.ok) return { status: started.status, body: { error: started.error, code: started.code } };
      await writeDb(db);
      return { status: 202, body: { ok: true, pendingEmail: true }, mail: { to: started.parentEmail, token: started.token, firstName: found.child.name.split(/\s+/)[0] || "your child" } };
    }
    const result =
      action === "give"
        ? giveConsent(db, parent, found.child, found.method, features)
        : action === "features"
          ? setFeatures(db, parent, found.child.id, features)
          : action === "birth"
            ? setBirth(db, found.child, birth!, { kind: "parent", id: parent.id })
            : withdrawConsent(db, parent, found.child.id);
    if (!result.ok) return { status: result.status, body: { error: result.error, code: result.code } };
    await writeDb(db);
    return { status: 200, body: { ok: true, ...describe(found.child, true) } };
  });

  if ("mail" in out && out.mail) {
    const link = `${publicOrigin(req)}/consent?confirm=${encodeURIComponent(out.mail.token)}`;
    const text = [
      `Hello,`,
      ``,
      `You asked to say yes to Setu for ${out.mail.firstName}. To finish, open this link within 7 days:`,
      link,
      ``,
      `Setu sends this to the email address of your parent account, to check that the account is yours. Until you open the link, nothing changes for ${out.mail.firstName}.`,
      ``,
      `If you didn't ask for this, ignore this email.`,
      ``,
      `Setu`,
    ].join("\n");
    const sent = await sendMail(out.mail.to, `Confirm your yes to Setu for ${out.mail.firstName}`, text);
    if (!sent.sent) {
      console.error(`[consent] confirmation email failed: ${sent.reason ?? "unknown"}`);
      return err(502, "mail-failed", "The confirmation email didn't go. Try again in a moment.");
    }
    return NextResponse.json(out.body, { status: 202 });
  }
  // Any change can change which shared links are live: they stop (or start) working now,
  // not when the link index next refreshes.
  return NextResponse.json(out.body, { status: out.status });
}
