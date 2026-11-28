"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { curriculumText } from "@/lib/curriculum-text";
import { useMemo, useState } from "react";
import { allLessons, getSubject } from "@/content";
import { useSetu } from "@/lib/store";
import { pickedSubjectId, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { useSubjectName } from "@/lib/use-subject-name";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { criteriaFor, practiceFrameFor } from "@/lib/curriculum";
import { renderInline } from "@/lib/rich";
import { PrintableSheet } from "@/components/printable";
import { GlassCard } from "@/components/ui";
import { SubjectIcon } from "@/components/icons";
import type { SubjectId } from "@/lib/types";

function firstSentence(body: string): string {
  const clean = body.replace(/\s+/g, " ").trim();
  const m = clean.match(/^(.*?[.!?])(\s|$)/);
  return (m ? m[1] : clean).slice(0, 220);
}

export default function SummariesPage() {
  const t = useT();
  const { state } = useSetu();
  // Only the student's own subjects, under their board's names (subject-rules.ts):
  // the raw library list showed Design and "Individuals & Societies" to every board.
  const visibleSubjects = subjectsFor(state.personalization, state.grade, usedSubjectIds(state));
  const subjectNameOf = useSubjectName();
  // Built from the lessons, so it carries their honest frame: the board's name only
  // for IB MYP (beta), General practice otherwise (grade conversion kept).
  const cfg = practiceFrameFor(state.personalization);
  // The raw pick; the selection is derived so it is always a listed subject
  // (a "math" default would point at nothing for a student who dropped Maths).
  const [subjectPick, setSubjectId] = useState<SubjectId | null>(null);
  const subjectId = pickedSubjectId(visibleSubjects, subjectPick);
  const [lessonId, setLessonId] = useState<string>("");

  const subject = getSubject(subjectId)!;
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const lessons = useMemo(
    () => allLessons(subject).filter(({ unit }) => unitVisible(unit, band, lang, board)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subjectId, band, board]
  );
  const active = lessons.find(({ lesson }) => lesson.id === lessonId) ?? lessons[0];
  const lesson = active?.lesson;

  const remember = useMemo(() => {
    if (!lesson) return [];
    const tips = lesson.sections.filter((s) => s.kind === "tip" || s.kind === "concept").slice(0, 3);
    return tips.map((t) => firstSentence(t.body));
  }, [lesson]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <Link href="/library" className="chip hover:bg-white/15">← Library</Link>
        <h1 className="t-h1">Revision summaries</h1>
        <button onClick={() => window.print()} className="btn-ghost ml-auto !px-4 !py-2 text-sm">Print summary</button>
      </div>

      <div className="flex flex-wrap gap-2 print:hidden">
        {visibleSubjects.map((s) => (
          <button
            key={s.id}
            onClick={() => { setSubjectId(s.id); setLessonId(""); }}
            className={`chip cursor-pointer ${subjectId === s.id ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
          >
            <SubjectIcon id={s.id} className="h-4 w-4" /> {s.name}
          </button>
        ))}
      </div>
      <select
        value={lesson?.id ?? ""}
        onChange={(e) => setLessonId(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-royal-400 focus:outline-none print:hidden"
      >
        {lessons.map(({ unit, lesson: l }) => (
          <option key={l.id} value={l.id} className="bg-ink-800">{unit.title} — {l.title}</option>
        ))}
      </select>

      {lesson && (
        <PrintableSheet
          title={lesson.title}
          subtitle={`${subjectNameOf(subject.id, subject.name)} · ${active?.unit.title} · ${cfg.short} revision summary${
            criteriaFor(cfg, subjectId)
              ? ` · ${curriculumText(t, cfg, "criteriaLabel")}: ${criteriaFor(cfg, subjectId)!.map((c) => c.code).join(", ")}`
              : ""
          }`}
        >
          <div className="space-y-4 text-sm">
            <div>
              <div className="mb-1 font-semibold text-royal-300 print:text-black">Objectives</div>
              <ul className="space-y-1 text-gray-300 print:text-black">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2"><span className="text-mint-400">•</span>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-1 font-semibold text-royal-300 print:text-black">Key ideas</div>
              <div className="space-y-2 text-gray-300 print:text-black">
                {lesson.sections.map((s, i) => (
                  <div key={i}>
                    <span className="font-medium text-white print:text-black">{s.title}:</span> {renderInline(firstSentence(s.body))}
                  </div>
                ))}
              </div>
            </div>

            {lesson.vocabulary && lesson.vocabulary.length > 0 && (
              <div>
                <div className="mb-1 font-semibold text-royal-300 print:text-black">Key terms</div>
                <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2 text-gray-300 print:text-black">
                  {lesson.vocabulary.map((v) => (
                    <div key={v.term}><span className="font-medium text-white print:text-black">{v.term}</span> — {v.definition}</div>
                  ))}
                </div>
              </div>
            )}

            {remember.length > 0 && (
              <div className="rounded-xl bg-gold-400/10 p-4 print:bg-transparent">
                <div className="mb-1 font-semibold text-gold-300 print:text-black">3 things to remember</div>
                <ol className="list-decimal space-y-1 pl-5 text-gray-300 print:text-black">
                  {remember.map((r, i) => <li key={i}>{renderInline(r)}</li>)}
                </ol>
              </div>
            )}
          </div>
        </PrintableSheet>
      )}
    </div>
  );
}
