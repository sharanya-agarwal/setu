import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { featureOn } from "@/lib/consent";
import { classSkills, gentleNoteFor, GAP_THRESHOLD, MIN_EACH, MIN_CLASSMATES } from "@/lib/gentle-note";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET: the teacher-only "might help to try" reading notes for the signed-in teacher's
 * classes. PROTOTYPE, not validated, not a screening. Only the class's teacher gets
 * them; a student or parent gets 403. A note is built only for a child whose parent
 * switched the "readingNote" feature on (checked here, on the server).
 *
 * The response carries no per-child reason for a missing note, only class totals, so
 * nothing about a child without a note is said.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a child's teacher can see this." }, { status: 403 });
  const db = await readDb();
  const dismissed = new Set((db.gentleDismissed ?? []).filter((d) => d.teacherId === me.id).map((d) => d.studentId));
  const classes = (db.schoolClasses ?? [])
    .filter((k) => k.teacherId === me.id)
    .map((k) => {
      const kids = k.studentIds.map((id) => db.users.find((u) => u.id === id)).filter((u): u is NonNullable<typeof u> => !!u);
      const stats: Record<string, Record<string, { attempts: number }> | undefined> = {};
      for (const u of kids) stats[u.id] = db.states[u.id]?.skillStats;
      let consentOn = 0;
      const notes = [];
      for (const u of kids) {
        const on = featureOn(u, "readingNote");
        if (on) consentOn += 1;
        const { note } = gentleNoteFor(u.id, db.states[u.id]?.readingAttempts, classSkills(stats, u.id), on);
        if (note) notes.push({ ...note, name: u.name, demo: !!u.demo, dismissed: dismissed.has(u.id) });
      }
      return { id: k.id, name: k.name, demo: !!k.demo, children: kids.length, consentOn, notes };
    });
  return NextResponse.json(
    { classes, rules: { minEach: MIN_EACH, gapThreshold: GAP_THRESHOLD, minClassmates: MIN_CLASSMATES } },
    { headers: { "Cache-Control": "no-store" } }
  );
}

/** POST { studentId, dismissed: boolean }: hide or show one note again, for this teacher only. */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a child's teacher can do this." }, { status: 403 });
  const body = (await req.json().catch(() => null)) as { studentId?: unknown; dismissed?: unknown } | null;
  const studentId = typeof body?.studentId === "string" ? body.studentId : "";
  const hide = body?.dismissed !== false;
  return withDbLock(async () => {
    const db = await readDb();
    const mine = (db.schoolClasses ?? []).some((k) => k.teacherId === me.id && k.studentIds.includes(studentId));
    if (!mine) return NextResponse.json({ error: "That child is not in your class." }, { status: 404 });
    const rest = (db.gentleDismissed ?? []).filter((d) => !(d.teacherId === me.id && d.studentId === studentId));
    db.gentleDismissed = hide ? [...rest, { teacherId: me.id, studentId, at: Date.now() }] : rest;
    await writeDb(db);
    return NextResponse.json({ ok: true, dismissed: hide });
  });
}
