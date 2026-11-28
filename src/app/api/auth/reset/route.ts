import { NextResponse } from "next/server";
import { hashPasswordAsync, readDb, withDbLock, writeDb } from "@/lib/db";
import { RESET_TTL_MS, resetTokenKey } from "@/lib/reset";
import { revokeAllForUser } from "@/lib/auth-session";
import { passwordProblem } from "@/lib/auth-password";
import { LIMITS, TOO_MANY, clientIp, take } from "@/lib/auth-rate-limit";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

const TOKEN_RE = /^[a-f0-9]{64}$/;

function findValid(db: Awaited<ReturnType<typeof readDb>>, token: string) {
  if (!TOKEN_RE.test(token)) return { error: "That reset link isn't valid. Ask for a new one." };
  // Stored hashed (r2:...). A token minted before hashing is matched as-is; those
  // expire within the hour anyway.
  const key = resetTokenKey(token);
  const entry = (db.resetTokens ?? []).find((t) => t.token === key || t.token === token);
  if (!entry) return { error: "That reset link isn't valid. Ask for a new one." };
  if (entry.usedAt) return { error: "That reset link has already been used. Ask for a new one." };
  if (Date.now() - entry.at > RESET_TTL_MS) return { error: "That reset link has expired. Ask for a new one." };
  const user = db.users.find((u) => u.id === entry.userId);
  if (!user || user.blocked) return { error: "That account can't be reset." };
  return { entry, user };
}

function limited(req: Request) {
  return take(`reset:ip:${clientIp(req)}`, LIMITS.resetPerIp).limited;
}

/** GET ?token= — is this link usable? Lets the page fail early instead of after typing. */
export async function GET(req: Request) {
  if (limited(req)) return NextResponse.json({ valid: false, error: TOO_MANY }, { status: 429 });
  const token = new URL(req.url).searchParams.get("token") ?? "";
  const db = await readDb();
  const found = findValid(db, token);
  if ("error" in found) return NextResponse.json({ valid: false, error: found.error }, { status: 400 });
  return NextResponse.json({ valid: true, name: found.user.name });
}

/** POST { token, password } — set the new password and burn the token. */
export async function POST(req: Request) {
  if (limited(req)) return NextResponse.json({ error: TOO_MANY }, { status: 429 });
  const body = await readJsonOrNull(req);
  const token = String(body?.token ?? "").slice(0, 128);
  const password = String(body?.password ?? "");

  const snapshot = await readDb();
  const pre = findValid(snapshot, token);
  if ("error" in pre) return NextResponse.json({ error: pre.error }, { status: 400 });
  const problem = passwordProblem(password, { email: pre.user.email, name: pre.user.name });
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });

  // Hash outside the lock (it is deliberately slow), then check-and-burn inside it so
  // the same link can never be used twice, even by two requests at once.
  const { hash, salt } = await hashPasswordAsync(password);
  return withDbLock(async () => {
    const db = await readDb();
    const found = findValid(db, token);
    if ("error" in found) return NextResponse.json({ error: found.error }, { status: 400 });

    found.user.passHash = hash;
    found.user.salt = salt;
    found.user.passwordChangedAt = Date.now();
    found.entry.usedAt = Date.now();
    // Every other link for this account dies with it.
    db.resetTokens = (db.resetTokens ?? []).filter((t) => t === found.entry || t.userId !== found.user.id);

    // Whoever knew the old password is signed out everywhere — the point of a reset.
    revokeAllForUser(db, found.user.id);
    await writeDb(db);
    return NextResponse.json({ ok: true });
  });
}
