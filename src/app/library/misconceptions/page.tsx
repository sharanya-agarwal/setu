"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useSetu } from "@/lib/store";
import type { SubjectId } from "@/lib/types";
import { pickedSubjectId, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { useSubjectName } from "@/lib/use-subject-name";
import { SUBJECTS, misconceptionsFor } from "@/content";
import { bandForGrade, bandMeta } from "@/lib/syllabus";
import { gradeNumberFrom } from "@/lib/curricula";
import { GlassCard, EmptyState } from "@/components/ui";
import { SubjectIcon, WarningIcon } from "@/components/icons";

export default function MisconceptionsPage() {
  const { state } = useSetu();
  // Only the student's own subjects, under their board's names (subject-rules.ts):
  // the raw library list showed Design and "Individuals & Societies" to every board.
  const visibleSubjects = subjectsFor(state.personalization, state.grade, usedSubjectIds(state));
  const subjectNameOf = useSubjectName();
  // The raw pick; the selection is derived so it is always a listed subject
  // (a "math" default would point at nothing for a student who dropped Maths).
  const [subjectPick, setSubjectId] = useState<SubjectId | null>(null);
  const subjectId = pickedSubjectId(visibleSubjects, subjectPick);
  const [showAll, setShowAll] = useState(false);

  const gradeNum = gradeNumberFrom(state.grade) ?? (state.personalization?.age ? state.personalization.age - 5 : 8);
  const studentBand = bandForGrade(Math.min(12, Math.max(1, gradeNum)));

  const subject = SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0];
  const items = useMemo(
    () => misconceptionsFor(subject, showAll ? null : studentBand),
    [subject, showAll, studentBand]
  );

  // Group by the unit they belong to, so related mistakes sit together.
  const groups = useMemo(() => {
    const map = new Map<string, typeof items>();
    for (const m of items) {
      const list = map.get(m.unitTitle) ?? [];
      list.push(m);
      map.set(m.unitTitle, list);
    }
    return [...map.entries()];
  }, [items]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link href="/library" className="chip hover:bg-white/15">
          ← Library
        </Link>
        <h1 className="t-h1 mt-4">Common mistakes to avoid</h1>
        <p className="t-body mt-2.5 max-w-2xl">
          The traps students most often fall into, pulled from every lesson. Read them before an exam — knowing the mistake
          is half of avoiding it.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-royal-500/15 px-2.5 py-0.5 text-xs font-semibold text-royal-300">
            {bandMeta(studentBand).label}
          </span>
          <button
            onClick={() => setShowAll((v) => !v)}
            className={`chip cursor-pointer ${showAll ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
          >
            {showAll ? "Show my grade only" : "Show all grades"}
          </button>
        </div>
      </div>

      {/* Subject picker */}
      <div className="flex flex-wrap gap-2">
        {visibleSubjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setSubjectId(s.id)}
            className={`chip cursor-pointer ${s.id === subjectId ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
          >
            <SubjectIcon id={s.id} className="h-4 w-4 shrink-0" />
            {s.name}
          </button>
        ))}
      </div>

      {groups.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          body={`No common-mistake notes for ${subjectNameOf(subject.id, subject.name)} at this grade yet — try "Show all grades".`}
        />
      ) : (
        <div className="space-y-5">
          {groups.map(([unitTitle, list], gi) => (
            <motion.div
              key={unitTitle}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.04 }}
            >
              <GlassCard className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <SubjectIcon id={subject.id} className="h-5 w-5 shrink-0 text-royal-300" />
                  <h2 className="t-h2">{unitTitle}</h2>
                  <span className="text-xs text-gray-500">
                    {list.length} {list.length === 1 ? "mistake" : "mistakes"}
                  </span>
                </div>
                <ul className="space-y-3">
                  {list.map((m, i) => (
                    <li key={i} className="flex gap-3 rounded-xl bg-white/[0.03] p-3">
                      <WarningIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-200">{m.misconception}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-medium text-amber-300">
                            {m.skill}
                          </span>
                          <Link
                            href={`/learn/${subject.id}/${m.lessonId}`}
                            className="inline-flex items-center text-electric-400 hover:text-electric-300 [@media(pointer:coarse)]:min-h-11"
                          >
                            {m.lessonTitle} →
                          </Link>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
