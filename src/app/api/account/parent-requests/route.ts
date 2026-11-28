import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { answerParentLink, pendingForChild } from "@/lib/parent-link";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * A student's waiting parent-link requests (see src/lib/parent-link.ts).
 *
 *   GET                       -> { requests: [{ id, parentName, parentEmail, at }] }
 *   POST { id, accept: bool } -> accept or decline one
 *
 * Only ever the signed-in student's own requests.
 */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if ((user.role ?? "student") !== "student") return NextResponse.json({ requests: [] });
  const db = await readDb();
  return NextResponse.json({ requests: pendingForChild(db, user.id) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if ((user.role ?? "student") !== "student") return NextResponse.json({ error: "Students only" }, { status: 403 });
  const body = await readJsonOrNull(req);
  const id = String(body?.id ?? "").slice(0, 64);
  if (!id || typeof body?.accept !== "boolean") return NextResponse.json({ error: "Which request?" }, { status: 400 });

  return withDbLock(async () => {
    const db = await readDb();
    const me = db.users.find((u) => u.id === user.id);
    if (!me) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    const result = answerParentLink(db, me, id, body.accept);
    if (result.status !== 404) await writeDb(db);
    if (!result.ok) return NextResponse.json({ error: result.message }, { status: result.status });
    return NextResponse.json({ ok: true, message: result.message, requests: pendingForChild(db, user.id) });
  });
}
