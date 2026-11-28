import { NextResponse } from "next/server";
import { readDb, userFromRequest } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY_MS = 86_400_000;

/** Days since a yyyy-mm-dd day, or null when the child has never studied. */
function daysSince(day: string | undefined, now: number): number | null {
  if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const [y, m, d] = day.split("-").map(Number);
  const then = new Date(y, m - 1, d).getTime();
  return Math.max(0, Math.floor((now - then) / DAY_MS));
}

/**
 * GET: the signed-in teacher's classes, each with a short line per child: grade,
 * days since they last studied, lessons finished and overall accuracy. Only the
 * teacher of a class sees it; other accounts get 403.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "This page is for teachers." }, { status: 403 });
  const db = await readDb();
  const now = Date.now();
  const classes = (db.schoolClasses ?? [])
    .filter((k) => k.teacherId === me.id)
    .map((k) => ({
      id: k.id,
      name: k.name,
      demo: !!k.demo,
      students: k.studentIds
        .map((id) => db.users.find((u) => u.id === id))
        .filter((u): u is NonNullable<typeof u> => !!u)
        .map((u) => {
          const st = db.states[u.id];
          const stats = Object.values(st?.skillStats ?? {});
          const attempts = stats.reduce((n, s) => n + s.attempts, 0);
          const correct = stats.reduce((n, s) => n + s.correct, 0);
          return {
            id: u.id,
            name: u.name,
            grade: u.grade,
            demo: !!u.demo,
            daysSinceActive: daysSince(st?.lastStudyDay, now),
            lessonsDone: Object.values(st?.lessonProgress ?? {}).filter((p) => p.completed).length,
            accuracy: attempts ? Math.round((correct / attempts) * 100) : null,
            attempts,
          };
        }),
    }));
  return NextResponse.json({ classes }, { headers: { "Cache-Control": "no-store" } });
}
