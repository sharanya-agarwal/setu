import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { clearSessionCookie, revokeAllForUser, sessionCountFor } from "@/lib/auth-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The signed-in person's sessions.
 *
 *   GET    -> { devices }   how many browsers are signed in to this account
 *   DELETE -> sign out everywhere, this browser included
 */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const db = await readDb();
  return NextResponse.json({ devices: sessionCountFor(db, user.id) }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const ended = await withDbLock(async () => {
    const db = await readDb();
    const n = revokeAllForUser(db, user.id);
    await writeDb(db);
    return n;
  });
  const res = NextResponse.json({ ok: true, ended });
  clearSessionCookie(res);
  return res;
}
