import { createHash, randomBytes } from "crypto";
import type { NextResponse } from "next/server";
import { readDb, withDbLock, writeDb, type Db, type DbUser } from "./db";
import type { SessionMeta } from "./auth-types";

/**
 * Sessions.
 *
 * - The cookie carries a random 256-bit token. The database never stores that token:
 *   it stores sha256(token) (prefixed "s2:"), so a copy of the database or a backup
 *   cannot be used to sign in
 *   as anyone.
 * - Every session dies 30 days after it was created (absolute expiry) and after 14
 *   days without use (idle expiry), whatever the cookie says.
 * - A new session is minted on every sign-in; the session the browser held before is
 *   revoked at the same time (rotation).
 * - Changing or resetting a password, or "Sign out everywhere", revokes them all.
 *
 * db.sessions keeps its old shape (key -> user id) so storage code does not change;
 * the timing lives in db.sessionMeta under the same key. Sessions created before
 * this (raw token as the key) are deleted, not migrated: those raw tokens sit in every
 * backup taken before the change (the laptop copies included), and migrating them would
 * have turned each one into a working 30-day sign-in. Everyone signs in once more.
 */

export const SESSION_COOKIE = "setu_session";
export const SESSION_ABSOLUTE_MS = 30 * 24 * 60 * 60 * 1000;
export const SESSION_IDLE_MS = 14 * 24 * 60 * 60 * 1000;
/** lastSeenAt is written at most this often per session (each write is a db save). */
const SESSION_TOUCH_MS = 60 * 60 * 1000;
/** A person rarely needs more than a handful of devices; the oldest go past this. */
const MAX_SESSIONS_PER_USER = 20;

const TOKEN_RE = /^[a-f0-9]{64}$/;

export function sessionKey(token: string): string {
  return `s2:${createHash("sha256").update(token).digest("hex")}`;
}

/** The session token from the request's cookie, or null. Only well-formed tokens count. */
export function tokenFromRequest(req: Request): string | null {
  const cookie = req.headers.get("cookie") ?? "";
  for (const part of cookie.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    if (part.slice(0, eq).trim() !== SESSION_COOKIE) continue;
    const value = part.slice(eq + 1).trim();
    if (TOKEN_RE.test(value)) return value;
  }
  return null;
}

function cookieOptions(maxAgeSec: number) {
  return {
    httpOnly: true,
    // Secure everywhere except plain-http local development.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSec,
  };
}

export function setSessionCookie(res: NextResponse, token: string): void {
  res.cookies.set(SESSION_COOKIE, token, cookieOptions(Math.floor(SESSION_ABSOLUTE_MS / 1000)));
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE, "", cookieOptions(0));
}

function expired(meta: { createdAt: number; lastSeenAt: number }, now: number): boolean {
  return now - meta.createdAt > SESSION_ABSOLUTE_MS || now - meta.lastSeenAt > SESSION_IDLE_MS;
}

/** Drop expired sessions (everyone's) and keep each user under the per-user cap. */
export function pruneSessions(db: Db, now: number = Date.now()): void {
  db.sessionMeta ??= {};
  const meta = db.sessionMeta;
  // Sessions from before hashing are keyed by the raw token, which old backups also
  // hold: they are signed out, never carried over.
  for (const key of Object.keys(db.sessions)) if (!key.startsWith("s2:")) delete db.sessions[key];
  for (const key of Object.keys(meta)) {
    if (!db.sessions[key] || expired(meta[key], now)) {
      delete meta[key];
      if (key.startsWith("s2:")) delete db.sessions[key];
    }
  }
  // Hashed sessions with no meta at all cannot be timed: they are not ours to keep.
  for (const key of Object.keys(db.sessions)) {
    if (key.startsWith("s2:") && !meta[key]) delete db.sessions[key];
  }
  const perUser = new Map<string, string[]>();
  for (const [key, m] of Object.entries(meta)) {
    const list = perUser.get(m.userId) ?? [];
    list.push(key);
    perUser.set(m.userId, list);
  }
  for (const keys of perUser.values()) {
    if (keys.length <= MAX_SESSIONS_PER_USER) continue;
    keys.sort((a, b) => meta[a].lastSeenAt - meta[b].lastSeenAt);
    for (const key of keys.slice(0, keys.length - MAX_SESSIONS_PER_USER)) {
      delete meta[key];
      delete db.sessions[key];
    }
  }
}

/**
 * Mint a session for this user inside `db` (the caller saves). Revokes the session
 * the request arrived with, if any, so a sign-in always rotates the token.
 */
export function createSession(db: Db, userId: string, previousToken?: string | null): string {
  const now = Date.now();
  if (previousToken) revokeToken(db, previousToken);
  pruneSessions(db, now);
  const token = randomBytes(32).toString("hex");
  const key = sessionKey(token);
  db.sessions[key] = userId;
  db.sessionMeta ??= {};
  db.sessionMeta[key] = { userId, createdAt: now, lastSeenAt: now };
  return token;
}

/** Forget one session (by its raw token), hashed or legacy. */
export function revokeToken(db: Db, token: string): void {
  const key = sessionKey(token);
  delete db.sessions[key];
  delete db.sessionMeta?.[key];
  delete db.sessions[token];
}

/** Sign a user out everywhere (optionally keeping one session, by raw token). Returns how many went. */
export function revokeAllForUser(db: Db, userId: string, keepToken?: string | null): number {
  const keep = keepToken ? sessionKey(keepToken) : null;
  let n = 0;
  for (const [key, uid] of Object.entries(db.sessions)) {
    if (uid !== userId || key === keep) continue;
    delete db.sessions[key];
    delete db.sessionMeta?.[key];
    n++;
  }
  return n;
}

/** How many live sessions a user has (for Settings). */
export function sessionCountFor(db: Db, userId: string, now: number = Date.now()): number {
  let n = 0;
  for (const [key, uid] of Object.entries(db.sessions)) {
    if (uid !== userId) continue;
    const m = db.sessionMeta?.[key];
    if (m && expired(m, now)) continue;
    n++;
  }
  return n;
}

type Lookup = { userId: string; key: string; action: "none" | "touch" } | { expiredKey: string } | null;

function lookup(db: Db, token: string, now: number): Lookup {
  const key = sessionKey(token);
  const userId = db.sessions[key];
  if (userId) {
    const meta = db.sessionMeta?.[key];
    if (!meta) return { expiredKey: key };
    if (expired(meta, now)) return { expiredKey: key };
    return { userId, key, action: now - meta.lastSeenAt > SESSION_TOUCH_MS ? "touch" : "none" };
  }
  // A session from before hashing (the raw token is the key) is signed out: delete it.
  if (db.sessions[token]) return { expiredKey: token };
  return null;
}

const pending = globalThis as typeof globalThis & { __setuSessionWrites?: Map<string, number> };

/**
 * Record use / delete an expired or pre-hashing session, without making the
 * request wait. At most one write per session per touch window, even under load.
 */
function persistLater(token: string, now: number): void {
  pending.__setuSessionWrites ??= new Map();
  const map = pending.__setuSessionWrites;
  const key = sessionKey(token);
  const last = map.get(key) ?? 0;
  if (now - last < 60_000) return;
  map.set(key, now);
  if (map.size > 5000) for (const [k, at] of map) if (now - at > SESSION_TOUCH_MS) map.delete(k);

  void withDbLock(async () => {
    const db = await readDb();
    const found = lookup(db, token, now);
    if (!found) return;
    if ("expiredKey" in found) {
      delete db.sessions[found.expiredKey];
      delete db.sessionMeta?.[found.expiredKey];
    } else if (found.action === "touch") {
      const meta = db.sessionMeta?.[found.key];
      if (meta) meta.lastSeenAt = now;
    } else {
      return;
    }
    await writeDb(db);
  }).catch((e) => console.error(`[auth] session bookkeeping failed: ${e instanceof Error ? e.message : "unknown error"}`));
}

/**
 * The signed-in user for this request, or null. Blocked accounts count as signed
 * out everywhere, not just at the sign-in form.
 */
export async function sessionUser(req: Request): Promise<DbUser | null> {
  return (await sessionContext(req))?.user ?? null;
}

/** The signed-in user plus this session's own record (its key and meta), or null. */
export interface SessionContext {
  user: DbUser;
  /** The hashed session key (db.sessions / db.sessionMeta). */
  key: string;
  meta: SessionMeta;
}

/** Like sessionUser, with the session itself (view-as mode lives on it: src/lib/view-as.ts). */
export async function sessionContext(req: Request): Promise<SessionContext | null> {
  const token = tokenFromRequest(req);
  if (!token) return null;
  const db = await readDb();
  const now = Date.now();
  const found = lookup(db, token, now);
  if (!found) return null;
  if ("expiredKey" in found) {
    persistLater(token, now);
    return null;
  }
  if (found.action !== "none") persistLater(token, now);
  const user = db.users.find((u) => u.id === found.userId) ?? null;
  if (!user || user.blocked) return null;
  const meta = db.sessionMeta?.[found.key];
  if (!meta) return null;
  return { user, key: found.key, meta };
}
