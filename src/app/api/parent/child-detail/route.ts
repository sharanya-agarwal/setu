import { NextResponse } from "next/server";
import { readDb, userFromRequest } from "@/lib/db";
import { SUBJECTS, allLessons } from "@/content";
import { subjectNameFor } from "@/lib/subject-rules";

export const runtime = "nodejs";

/**
 * GET ?studentId=&subjectId= — everything a parent can see about ONE subject:
 * which lessons their child finished, the mistakes they made IN THAT SUBJECT, and
 * the skills they've been practising.
 *
 * Split per subject on purpose. The overview page listed the five most recent
 * mistakes across everything, which is useless for "how is she doing in science".
 */
export async function GET(req: Request) {
  const parent = await userFromRequest(req);
  if (!parent) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const url = new URL(req.url);
  const studentId = url.searchParams.get("studentId") ?? "";
  const subjectId = url.searchParams.get("subjectId") ?? "";

  // A parent may only read their OWN children.
  const isOwnChild = parent.role === "parent" && (parent.children ?? []).includes(studentId);
  if (!isOwnChild)
    return NextResponse.json({ error: "That isn't your child's account." }, { status: 403 });

  const db = await readDb();
  const child = db.users.find((u) => u.id === studentId);
  if (!child) return NextResponse.json({ error: "No such student." }, { status: 404 });
  const state = db.states[studentId];

  const subject = SUBJECTS.find((s) => s.id === subjectId);
  if (!subject) return NextResponse.json({ error: "No such subject." }, { status: 404 });

  const lessons = allLessons(subject);

  // What they've worked through, unit by unit.
  const units = new Map<string, { unitTitle: string; lessons: { id: string; title: string; completed: boolean; bestScore: number; attempts: number; lastAt: number }[] }>();
  for (const { unit, lesson } of lessons) {
    const prog = state?.lessonProgress?.[lesson.id];
    let entry = units.get(unit.id);
    if (!entry) units.set(unit.id, (entry = { unitTitle: unit.title, lessons: [] }));
    entry.lessons.push({
      id: lesson.id,
      title: lesson.title,
      completed: !!prog?.completed,
      bestScore: prog?.bestScore ?? 0,
      attempts: prog?.attempts ?? 0,
      lastAt: prog?.lastAt ?? 0,
    });
  }

  // Mistakes in THIS subject, newest first, with the full question and explanation
  // so a parent can actually sit down and go through it with them.
  const mistakes = (state?.mistakes ?? [])
    .filter((m) => m.subjectId === subjectId)
    .sort((a, b) => b.at - a.at)
    .slice(0, 40)
    .map((m) => ({
      at: m.at,
      skill: m.skill,
      prompt: m.prompt,
      yourAnswer: m.yourAnswer,
      correctAnswer: m.correctAnswer,
      explanation: m.explanation,
      misconception: m.misconception ?? null,
      lessonTitle: lessons.find(({ lesson }) => lesson.id === m.lessonId)?.lesson.title ?? null,
    }));

  // Per-skill accuracy, so "what has she actually learnt" has an answer.
  const stats = state?.skillStats ?? {};
  const skills = new Set<string>();
  for (const { lesson } of lessons) for (const q of lesson.questions) skills.add(q.skill);
  const skillRows = [...skills]
    .map((skill) => {
      const st = stats[skill];
      if (!st || st.attempts === 0) return null;
      return {
        skill,
        correct: st.correct,
        attempts: st.attempts,
        accuracy: Math.round((st.correct / st.attempts) * 100),
      };
    })
    .filter((x): x is { skill: string; correct: number; attempts: number; accuracy: number } => !!x)
    .sort((a, b) => a.accuracy - b.accuracy);

  const done = lessons.filter(({ lesson }) => state?.lessonProgress?.[lesson.id]?.completed).length;

  return NextResponse.json({
    childName: child.name,
    // The child's board's name for it, not the library's IB name.
    subject: { id: subject.id, name: subjectNameFor(state?.personalization, subject.id, state?.grade ?? child.grade, subject.name) },
    lessonsCompleted: done,
    lessonsTotal: lessons.length,
    completionPct: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
    units: [...units.values()],
    mistakes,
    skills: skillRows,
  });
}
