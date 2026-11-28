import { NextResponse } from "next/server";
import { SUBJECTS } from "@/content";
import { loadHiPack } from "@/content/hi";
import { readDb, userFromRequest } from "@/lib/db";
import { EXAMPLE_LESSON } from "@/lib/word-bridge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";


/**
 * GET (teacher): lessons that have a word list, for the Word bridge lesson picker,
 * with whether a Hindi version exists and how many cards this teacher's class has.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "This is for teachers." }, { status: 403 });
  const db = await readDb();
  const mine = new Set((db.schoolClasses ?? []).filter((k) => k.teacherId === me.id).map((k) => k.id));
  const counts = new Map<string, { a: number; d: number }>();
  for (const c of db.wordCards ?? []) {
    if (!mine.has(c.classId)) continue;
    const n = counts.get(c.lessonId) ?? { a: 0, d: 0 };
    if (c.status === "approved") n.a++;
    else if (c.status === "draft") n.d++;
    counts.set(c.lessonId, n);
  }

  const lessons: {
    id: string;
    subjectId: string;
    subject: string;
    unit: string;
    title: string;
    titleHi: string | null;
    words: number;
    approved: number;
    drafts: number;
    example: boolean;
  }[] = [];
  for (const subject of SUBJECTS) {
    let hiLessons: Record<string, { title?: string }> = {};
    try {
      hiLessons = ((await loadHiPack(subject.id)).lessons ?? {}) as Record<string, { title?: string }>;
    } catch {
      hiLessons = {};
    }
    for (const unit of subject.units)
      for (const lesson of unit.lessons) {
        const words = lesson.vocabulary?.length ?? 0;
        if (!words) continue;
        const n = counts.get(lesson.id) ?? { a: 0, d: 0 };
        lessons.push({
          id: lesson.id,
          subjectId: subject.id,
          subject: subject.name,
          unit: unit.title,
          title: lesson.title,
          titleHi: hiLessons[lesson.id]?.title ?? null,
          words,
          approved: n.a,
          drafts: n.d,
          example: lesson.id === EXAMPLE_LESSON,
        });
      }
  }
  lessons.sort(
    (x, y) =>
      Number(y.example) - Number(x.example) ||
      Number(!!y.titleHi) - Number(!!x.titleHi) ||
      y.approved + y.drafts - (x.approved + x.drafts),
  );
  return NextResponse.json({ lessons }, { headers: { "Cache-Control": "no-store" } });
}
