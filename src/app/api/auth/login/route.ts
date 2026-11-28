import { NextResponse } from "next/server";
import { publicUser, readDb, verifyPasswordAsync, withDbLock, writeDb } from "@/lib/db";
import { createSession, setSessionCookie, tokenFromRequest } from "@/lib/auth-session";
import { LIMITS, TOO_MANY_SIGNINS, clearLimit, clientIp, hit, isLimited, unhit } from "@/lib/auth-rate-limit";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";

export const runtime = "nodejs";

const WRONG = "Email or password doesn't match. Try again?";

/** Spend the same hashing time for an unknown email as for a real one. */
const DUMMY = { passHash: "0".repeat(128), salt: "setu-timing-equaliser" };

/** POST { email, password }: sign in. */
export async function POST(req: Request) {
  let body: { email?: unknown; password?: unknown } | null;
  try {
    body = (await readJsonLimited(req, 8 * 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 254);
  const password = String(body?.password ?? "").slice(0, 1024);
  if (!email || !password) return NextResponse.json({ error: WRONG }, { status: 401 });

  // Rate limits: per IP (all attempts, and failures) and per email address. The
  // per-email key exists whether or not there is such an account, so the lockout
  // message reveals nothing about who has one.
  //
  // Every attempt is RESERVED here, before the first await, and refunded only if it
  // succeeds, so a burst of parallel guesses can't all pass the check at once.
  const ip = clientIp(req);
  const acctKey = `login-fail:acct:${email}`;
  const ipFailKey = `login-fail:ip:${ip}`;
  const ipKey = `login:ip:${ip}`;
  const keys = [
    [acctKey, LIMITS.loginFailPerAccount],
    [ipFailKey, LIMITS.loginFailPerIp],
    [ipKey, LIMITS.loginPerIp],
  ] as const;
  for (const [key, limit] of keys) {
    const state = isLimited(key, limit);
    if (state.limited)
      return NextResponse.json({ error: TOO_MANY_SIGNINS }, { status: 429, headers: { "Retry-After": String(state.retryAfterSec) } });
  }
  for (const [key, limit] of keys) hit(key, limit);

  const failed = () => NextResponse.json({ error: WRONG }, { status: 401 });
  const previousToken = tokenFromRequest(req);

  // The password check (a deliberately slow hash, on the thread pool) runs before
  // taking the db lock, so a burst of sign-ins never holds up everyone else's saves.
  const snapshot = await readDb();
  const existing = snapshot.users.find((u) => u.email === email);
  if (!existing) {
    await verifyPasswordAsync(password, DUMMY);
    return failed();
  }
  if (!(await verifyPasswordAsync(password, existing))) return failed();

  const result = await withDbLock(async () => {
    const db = await readDb();
    const user = db.users.find((u) => u.email === email);
    // The account changed between the check and now (password reset, deletion).
    if (!user || user.id !== existing.id || user.passHash !== existing.passHash) return { ok: false as const };
    if (user.blocked) return { ok: false as const, blocked: true };
    const token = createSession(db, user.id, previousToken);
    await writeDb(db);
    return { ok: true as const, token, user: publicUser(user) };
  });

  if (!result.ok) {
    if ("blocked" in result && result.blocked)
      return NextResponse.json({ error: "This account has been switched off. Ask your teacher if you think this is a mistake." }, { status: 403 });
    return failed();
  }

  clearLimit(acctKey);
  unhit(ipFailKey);
  const res = NextResponse.json({ user: result.user });
  setSessionCookie(res, result.token);
  return res;
}
