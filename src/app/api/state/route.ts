import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import type { ProfileState } from "@/lib/types";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { LIMITS, TOO_MANY, take } from "@/lib/auth-rate-limit";
import { featureOn } from "@/lib/consent";
import { READING_ATTEMPTS_CAP } from "@/lib/reading-comfort";

/**
 * A saved learning state is a few kilobytes. 256 KB is plenty of headroom while
 * stopping one account from parking megabytes in the shared database file (every
 * request reads all of it).
 */
const MAX_STATE_BYTES = 256 * 1024;

/** GET: the signed-in user's saved learning state (or null). */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const db = await readDb();
  return NextResponse.json({ state: db.states[user.id] ?? null });
}

/** PUT { state }: save the signed-in user's learning state. */
export async function PUT(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  // Every save rewrites the whole database: a scripted client can't hammer it.
  const gate = take(`state-save:${user.id}`, LIMITS.stateSavePerUser);
  if (gate.limited)
    return NextResponse.json({ error: TOO_MANY }, { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } });
  let body: { state?: unknown } | null;
  try {
    body = (await readJsonLimited(req, MAX_STATE_BYTES)) as { state?: unknown } | null;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  if (!body || !body.state || typeof body.state !== "object" || Array.isArray(body.state))
    return NextResponse.json({ error: "Invalid state" }, { status: 400 });
  let next = body.state as ProfileState;
  // Under the app-wide db lock, so a save never writes back a snapshot that erases a
  // change another route made in the same moment.
  await withDbLock(async () => {
    const db = await readDb();
    const account = db.users.find((u) => u.id === user.id);
    // The plan is the account's, not the browser's.
    if (account?.plan) next = { ...next, plan: account.plan };
    // Read-aloud answer facts are kept only when a parent switched the teacher note on.
    if (next.readingAttempts && !featureOn(account, "readingNote")) next = { ...next, readingAttempts: [] };
    else if (Array.isArray(next.readingAttempts)) next = { ...next, readingAttempts: next.readingAttempts.slice(-READING_ATTEMPTS_CAP) };
    db.states[user.id] = next;
    await writeDb(db);
  });
  return NextResponse.json({ ok: true });
}
