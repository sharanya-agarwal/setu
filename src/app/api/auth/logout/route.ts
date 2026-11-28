import { NextResponse } from "next/server";
import { readDb, withDbLock, writeDb } from "@/lib/db";
import { clearSessionCookie, revokeToken, sessionKey, tokenFromRequest } from "@/lib/auth-session";

export const runtime = "nodejs";

/** POST — sign out this browser: the session is deleted on the server, not just the cookie. */
export async function POST(req: Request) {
  const token = tokenFromRequest(req);
  if (token) {
    await withDbLock(async () => {
      const db = await readDb();
      if (!db.sessions[sessionKey(token)] && !db.sessions[token]) return;
      revokeToken(db, token);
      await writeDb(db);
    });
  }
  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
