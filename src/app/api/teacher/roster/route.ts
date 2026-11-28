import { NextResponse } from "next/server";
import { readDb, userFromRequest } from "@/lib/db";
import { buildRoster, teacherClasses } from "@/lib/reach";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET: the signed-in teacher's classes for the class view (/teacher/class): one line
 * per child with level group, last contact and how it happened. Teachers only, and
 * only their own classes.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "This page is for teachers." }, { status: 403 });
  const db = await readDb();
  const now = Date.now();
  const classes = teacherClasses(db, me.id).map((k) => buildRoster(db, k, now));
  return NextResponse.json({ classes, now }, { headers: { "Cache-Control": "no-store" } });
}
