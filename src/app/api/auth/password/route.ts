import { NextResponse } from "next/server";
import { hashPasswordAsync, readDb, userFromRequest, verifyPasswordAsync, withDbLock, writeDb } from "@/lib/db";
import { createSession, revokeAllForUser, setSessionCookie, tokenFromRequest } from "@/lib/auth-session";
import { passwordProblem } from "@/lib/auth-password";
import { LIMITS, TOO_MANY_SIGNINS, clearLimit, take } from "@/lib/auth-rate-limit";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

/**
 * POST { current, next } — change the password while signed in.
 *
 * Needs the current password (a borrowed, still-signed-in laptop is not enough).
 * Every other session on the account is signed out; this browser gets a fresh one.
 */
export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  // Every attempt is counted before the first await (refunded on success), so a burst
  // of parallel guesses can't all slip in before the first failure is recorded.
  const key = `pw-change:${user.id}`;
  if (take(key, LIMITS.passwordChangePerUser).limited)
    return NextResponse.json({ error: TOO_MANY_SIGNINS }, { status: 429 });

  const body = await readJsonOrNull(req);
  const current = String(body?.current ?? "").slice(0, 1024);
  const next = String(body?.next ?? "");

  if (!(await verifyPasswordAsync(current, user))) {
    return NextResponse.json({ error: "Your current password doesn't match." }, { status: 400 });
  }
  if (next === current) return NextResponse.json({ error: "Choose a password you haven't been using." }, { status: 400 });
  const problem = passwordProblem(next, { email: user.email, name: user.name });
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });

  const { hash, salt } = await hashPasswordAsync(next);
  const token = await withDbLock(async () => {
    const db = await readDb();
    const me = db.users.find((u) => u.id === user.id);
    if (!me || me.passHash !== user.passHash) return null;
    me.passHash = hash;
    me.salt = salt;
    me.passwordChangedAt = Date.now();
    revokeAllForUser(db, me.id);
    db.resetTokens = (db.resetTokens ?? []).filter((t) => t.userId !== me.id);
    const fresh = createSession(db, me.id, tokenFromRequest(req));
    await writeDb(db);
    return fresh;
  });
  if (!token) return NextResponse.json({ error: "Your password changed in the meantime. Sign in again." }, { status: 409 });

  clearLimit(key);
  const res = NextResponse.json({ ok: true });
  setSessionCookie(res, token);
  return res;
}
