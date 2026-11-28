import { NextResponse } from "next/server";
import { SUBJECTS } from "@/content";

/**
 * Dev diagnostic: mechanical integrity checks over all authored content. Its output
 * quotes answers, so it is switched off in production builds.
 */
export async function GET() {
  if (process.env.NODE_ENV === "production")
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  const issues: string[] = [];
  const stats = { subjects: 0, units: 0, lessons: 0, questions: 0 };
  const seenQuestionIds = new Set<string>();

  for (const subject of SUBJECTS) {
    stats.subjects++;
    if (subject.units.length === 0) issues.push(`${subject.id}: no units`);
    for (const unit of subject.units) {
      stats.units++;
      for (const lesson of unit.lessons) {
        stats.lessons++;
        const loc = `${subject.id}/${lesson.id}`;
        if (lesson.questions.length < 4) issues.push(`${loc}: only ${lesson.questions.length} questions`);
        if (lesson.sections.length < 2) issues.push(`${loc}: only ${lesson.sections.length} sections`);
        for (const q of lesson.questions) {
          stats.questions++;
          const qloc = `${loc}/${q.id}`;
          const key = `${subject.id}/${lesson.id}/${q.id}`;
          if (seenQuestionIds.has(key)) issues.push(`${qloc}: duplicate question id`);
          seenQuestionIds.add(key);

          if (!Array.isArray(q.hints) || q.hints.length !== 3) issues.push(`${qloc}: hints length ${q.hints?.length}`);
          if (q.type === "mcq") {
            if (!q.choices || q.choices.length < 3) issues.push(`${qloc}: mcq with ${q.choices?.length ?? 0} choices`);
            else {
              if (!q.choices.includes(q.answer)) issues.push(`${qloc}: mcq answer not in choices ("${q.answer}")`);
              if (new Set(q.choices).size !== q.choices.length) issues.push(`${qloc}: duplicate choices`);
            }
          }
          if (q.type === "numeric") {
            const n = parseFloat(q.answer);
            if (isNaN(n)) issues.push(`${qloc}: numeric answer "${q.answer}" does not parse`);
          }
          const answerLower = q.answer.toLowerCase();
          if (q.type !== "mcq" && q.hints.some((h) => answerLower.length > 2 && h.toLowerCase().includes(answerLower)))
            issues.push(`${qloc}: a hint appears to contain the answer`);
          if (!q.explanation || q.explanation.length < 40) issues.push(`${qloc}: explanation too short`);
          if (!q.skill) issues.push(`${qloc}: missing skill tag`);
        }
      }
    }
  }

  return NextResponse.json({ ok: issues.length === 0, stats, issues });
}
