import { NextResponse } from "next/server";
import { hashPasswordAsync, newId, publicUser, readDb, withDbLock, writeDb, type DbUser } from "@/lib/db";
import type { ProfileState, Role } from "@/lib/types";
import { emailProblem } from "@/lib/email";
import { createSession, sessionKey, setSessionCookie, tokenFromRequest } from "@/lib/auth-session";
import { LIMITS, TOO_MANY, clientIp, takeEach } from "@/lib/auth-rate-limit";
import { passwordProblem } from "@/lib/auth-password";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { requestParentLink } from "@/lib/parent-link";
import { ageFrom, ageLooksWrongForGrade, isUnder18, parseBirth } from "@/lib/consent-shared";
import { gradeNumberFrom } from "@/lib/curricula";

export const runtime = "nodejs";

/**
 * Sign-up can carry the progress made before an account existed. The same cap as a
 * progress save (src/app/api/state/route.ts), plus a little room for the form itself.
 */
const MAX_SIGNUP_BYTES = 320 * 1024;
const MAX_IMPORTED_STATE_BYTES = 256 * 1024;

/**
 * The fields of a ProfileState that pre-account progress may carry in. Anything else
 * (made-up keys, a padded blob, the plan, the welcome gift) is dropped, and so is the
 * whole import if it is larger than a real state could be.
 */
const IMPORTABLE_KEYS = [
  "xp", "streak", "lastStudyDay", "lessonProgress", "mastery", "skillStats", "seenQuestions",
  "lessonsStarted", "unitTests", "firstRunAt", "mistakes", "reviewQueue",
  "examHistory", "notes", "personalization", "unitPrefs", "dailyActivity", "gameHighScores",
  "gameHistory", "badges", "settings",
] as const;

function importableState(raw: unknown): Partial<ProfileState> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const src = raw as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const k of IMPORTABLE_KEYS) if (Object.hasOwn(src, k) && src[k] !== undefined) out[k] = src[k];
  if (JSON.stringify(out).length > MAX_IMPORTED_STATE_BYTES) return {};
  return out as Partial<ProfileState>;
}

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Body = Record<string, any>;

export async function POST(req: Request) {
  const limited = takeEach([
    [`signup:ip:${clientIp(req)}`, LIMITS.signupPerIp],
    ["signup:all", LIMITS.signupGlobal],
  ]);
  if (limited.limited)
    return NextResponse.json({ error: TOO_MANY }, { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } });

  let body: Body | null;
  try {
    const raw = await readJsonLimited(req, MAX_SIGNUP_BYTES);
    body = raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Body) : null;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  if (!body) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 254);
  const password = String(body.password ?? "");
  // Names show up on a teacher's class list and in parents' notifications: plain text, short.
  const name = clip(body.name, 60).replace(/[\u0000-\u001f\u007f<>]/g, "");
  const role: Role = body.role === "parent" ? "parent" : body.role === "educator" ? "educator" : "student";

  const emailErr = emailProblem(email);
  if (emailErr) return NextResponse.json({ error: emailErr }, { status: 400 });
  if (!name) return NextResponse.json({ error: "Please tell us your name." }, { status: 400 });
  const pwErr = passwordProblem(password, { email, name });
  if (pwErr) return NextResponse.json({ error: pwErr }, { status: 400 });
  // Students give their birth month and year (nothing finer): under 18 starts in the
  // consent-pending mode until a parent says yes (src/lib/consent.ts).
  const birth = role === "student" ? parseBirth(body.birthYear, body.birthMonth) : null;
  if (role === "student" && !birth)
    return NextResponse.json({ error: "Please choose the month and year you were born." }, { status: 400 });
  const grade = clip(body.grade ?? "Grade 7", 40) || "Grade 7";
  // Self-declared: a birth year that says 18+ next to a school grade 8+ years younger
  // still asks a parent (src/lib/consent-shared.ts ageLooksWrongForGrade).
  const ageDoubt = !!birth && ageLooksWrongForGrade(birth, gradeNumberFrom(grade));
  const minor = !!birth && (isUnder18(birth.birthYear, birth.birthMonth) || ageDoubt);

  // Hash before taking the db lock: the slow part should not hold up everyone's saves.
  const { hash, salt } = await hashPasswordAsync(password);
  const childRef = clip(body.childEmail ?? body.childId, 254);
  const previousToken = tokenFromRequest(req);

  return withDbLock(async () => {
    const db = await readDb();
    if (db.users.some((u) => u.email === email))
      return NextResponse.json({ error: "An account with that email already exists — try logging in." }, { status: 409 });

    const user: DbUser = {
      id: newId(),
      email,
      passHash: hash,
      salt,
      name,
      grade,
      goals: Array.isArray(body.goals) ? body.goals.slice(0, 20).map((g: unknown) => clip(g, 80)) : [],
      source: body.source ? clip(body.source, 80) : undefined,
      plan: "free",
      role,
      createdAt: Date.now(),
      passwordChangedAt: Date.now(),
      ...(birth ? { birth } : {}),
      ...(minor ? { consent: { status: "pending" as const, ...(ageDoubt ? { ageDoubt: true } : {}) } } : {}),
    };
    // A parent account made while a student was signed in on this browser: a yes from
    // it for that student is recorded as "same device" (a weaker kind of consent).
    // Only the id is kept.
    if (role === "parent" && previousToken) {
      const prevId = db.sessions[sessionKey(previousToken)] ?? db.sessions[previousToken];
      const prev = prevId ? db.users.find((u) => u.id === prevId) : undefined;
      if (prev && (prev.role ?? "student") === "student") user.madeOnStudentSession = prev.id;
    }

    // Seed the account's learning state — importing any pre-account local progress if provided.
    const imported = importableState(body.localState);
    // Curriculum personalization captured during onboarding (students).
    const rawPersonalization =
      body.personalization && typeof body.personalization === "object" ? body.personalization : imported.personalization;
    // The age that pitches question difficulty comes from the birth month and year, not
    // from a separate answer that could disagree with it.
    const personalization =
      birth && rawPersonalization && typeof rawPersonalization === "object"
        ? { ...rawPersonalization, age: ageFrom(birth.birthYear, birth.birthMonth) }
        : rawPersonalization;
    const state = {
      ...imported,
      name,
      grade: user.grade,
      goals: user.goals,
      onboarded: true,
      plan: user.plan,
      personalization,
    } as ProfileState;

    db.users.push(user);
    db.states[user.id] = state;

    // A parent can name their child at sign-up. That only ASKS: the child accepts from
    // their own account before the parent sees anything (see src/lib/parent-link.ts).
    // The answer is the same whether or not the child exists.
    if (role === "parent" && childRef) requestParentLink(db, user, childRef);

    const token = createSession(db, user.id, previousToken);
    await writeDb(db);

    const res = NextResponse.json({ user: publicUser(user) });
    setSessionCookie(res, token);
    return res;
  });
}
