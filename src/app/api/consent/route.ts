import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { MINUTE, TOO_MANY, take, type Limit } from "@/lib/auth-rate-limit";
import { emailProblem } from "@/lib/email";
import { mailConfigured, sendMail } from "@/lib/mailer";
import { publicOrigin } from "@/lib/reset";
import { consentStatusOf, consentViewFor, makeInvite, setBirth } from "@/lib/consent";
import { INVITE_TTL_MS, formatCode, parseBirth } from "@/lib/consent-shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** New invite codes per student: plenty for "I lost it", too few to be a nuisance. */
const INVITES_PER_USER: Limit = { max: 10, windowMs: 60 * MINUTE };
/** Birth date saves per student. */
const AGE_PER_USER: Limit = { max: 10, windowMs: 60 * MINUTE };
/** Emails to a parent: per student per day, and site-wide per hour. */
const EMAILS_PER_USER: Limit = { max: 3, windowMs: 24 * 60 * MINUTE };
const EMAILS_GLOBAL: Limit = { max: 200, windowMs: 60 * MINUTE };

/**
 * The signed-in student's side of parental consent (src/lib/consent.ts).
 *
 *   GET                                  -> { consent }
 *   POST { action: "age", birthYear, birthMonth }  (accounts from before birth dates were asked;
 *        afterwards only a LATER date; earlier needs the parent)
 *   POST { action: "invite" }            -> { code, expiresAt }  a fresh code for a parent (shown once)
 *   POST { action: "email", parentEmail } -> { sent: true }      only when email is configured
 */
export async function GET(req: Request) {
  const viewer = await userFromRequest(req).then((user) => (user ? { user } : null)).catch(() => null);
  if (!viewer || viewer.user.blocked) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  const db = await readDb();
  const me = db.users.find((u) => u.id === viewer.user.id);
  if (!me) return NextResponse.json({ consent: null }, { headers: { "Cache-Control": "no-store" } });
  return NextResponse.json({ consent: consentViewFor(db, me) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const viewer = await userFromRequest(req).then((user) => (user ? { user } : null)).catch(() => null);
  if (!viewer || viewer.user.blocked) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if ((viewer.user.role ?? "student") !== "student")
    return NextResponse.json({ error: "This is for student accounts." }, { status: 403 });
  const body = await readJsonOrNull(req);
  const action = String(body?.action ?? "");

  if (action === "age") {
    const birth = parseBirth(body?.birthYear, body?.birthMonth);
    if (!birth) return NextResponse.json({ error: "Please choose the month and year you were born.", code: "bad-birth" }, { status: 400 });
    if (take(`consent:age:${viewer.user.id}`, AGE_PER_USER).limited) return NextResponse.json({ error: TOO_MANY, code: "too-many" }, { status: 429 });
    const out = await withDbLock(async () => {
      const db = await readDb();
      const me = db.users.find((u) => u.id === viewer.user.id);
      if (!me) return { status: 401, body: { error: "Please sign in again." } };
      // A student can save a date once, then only move it LATER (younger), which only
      // adds protection. Earlier needs the linked parent (setBirth).
      const result = setBirth(db, me, birth, { kind: "student", id: me.id });
      if (!result.ok) return { status: result.status, body: { error: result.error, code: result.code } };
      await writeDb(db);
      return { status: 200, body: { ok: true, consent: consentViewFor(db, me) } };
    });
    return NextResponse.json(out.body, { status: out.status });
  }

  if (action === "invite") {
    if (take(`consent:invite:${viewer.user.id}`, INVITES_PER_USER).limited) return NextResponse.json({ error: TOO_MANY, code: "too-many" }, { status: 429 });
    return withDbLock(async () => {
      const db = await readDb();
      const me = db.users.find((u) => u.id === viewer.user.id);
      if (!me) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
      const status = consentStatusOf(me);
      if (status === "not-needed" || status === "given")
        return NextResponse.json({ error: "Nothing to ask for: everything is already open." }, { status: 409 });
      const { code } = makeInvite(me);
      await writeDb(db);
      return NextResponse.json({ ok: true, code: formatCode(code), expiresAt: me.consent!.invite!.at + INVITE_TTL_MS, consent: consentViewFor(db, me) });
    });
  }

  if (action === "email") {
    if (!mailConfigured())
      return NextResponse.json({ error: "Setu can't send email yet. Show your parent the code instead.", code: "no-mail" }, { status: 503 });
    const parentEmail = String(body?.parentEmail ?? "").trim().toLowerCase().slice(0, 254);
    const problem = emailProblem(parentEmail);
    if (problem) return NextResponse.json({ error: problem }, { status: 400 });
    if (parentEmail === viewer.user.email)
      return NextResponse.json({ error: "That's your own email. Ask for your parent's.", code: "own-email" }, { status: 400 });
    if (take(`consent:email:${viewer.user.id}`, EMAILS_PER_USER).limited || take("consent:email:all", EMAILS_GLOBAL).limited)
      return NextResponse.json({ error: TOO_MANY, code: "too-many" }, { status: 429 });

    const made = await withDbLock(async () => {
      const db = await readDb();
      const me = db.users.find((u) => u.id === viewer.user.id);
      if (!me) return null;
      const status = consentStatusOf(me);
      if (status === "not-needed" || status === "given") return "open" as const;
      const { code, token } = makeInvite(me, { withToken: true });
      await writeDb(db);
      return { code, token: token!, firstName: me.name.split(/\s+/)[0] || "Your child" };
    });
    if (made === null) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
    if (made === "open") return NextResponse.json({ error: "Nothing to ask for: everything is already open." }, { status: 409 });

    // The parent's address is used for this one email and not stored.
    const link = `${publicOrigin(req)}/consent?t=${encodeURIComponent(made.token)}`;
    const text = [
      `Hello,`,
      ``,
      `${made.firstName} has started learning on Setu, a learning app for school students, and asked us to email you.`,
      ``,
      `Because ${made.firstName} is under 18, Setu keeps usage statistics switched off until a parent or guardian says yes. Lessons and progress work already.`,
      ``,
      `To read what Setu keeps and why, and to say yes (or not), open this link within 7 days:`,
      link,
      ``,
      `Or open ${publicOrigin(req)}/consent and type this code: ${formatCode(made.code)}`,
      ``,
      `You will be asked to sign in to, or create, a free parent account. From it you can see the data Setu keeps, download it, switch features off, withdraw your consent or delete the account at any time.`,
      ``,
      `If you don't know who this is, you can ignore this email: nothing changes.`,
      ``,
      `Setu`,
    ].join("\n");
    const res = await sendMail(parentEmail, `${made.firstName} asked you to say yes to Setu`, text);
    if (!res.sent) {
      console.error(`[consent] parent email failed: ${res.reason ?? "unknown"}`);
      return NextResponse.json({ error: "The email didn't go. Show your parent the code instead.", code: "mail-failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true, sent: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
