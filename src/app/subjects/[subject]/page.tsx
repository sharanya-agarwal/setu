"use client";

import Link from "next/link";
import { learningLanguage, studentBoard, unitInBoard, unitInLanguage } from "@/lib/band";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { allLessons, getSubject, subjectSkills } from "@/content";
import { useSetu } from "@/lib/store";
import { Bar, EmptyState } from "@/components/ui";
import { SubjectPhoto } from "@/components/learn-chrome";
import { masteryView, subjectAccuracy } from "@/lib/mastery";
import { useT } from "@/lib/i18n";
import { localizeUnitTitles } from "@/lib/localize";
import { useHiPack } from "@/lib/use-hi-pack";
import { CheckCircleIcon, CheckIcon, ChevronDownIcon, ChevronLeftIcon, ClockIcon, LayersIcon, SubjectIcon } from "@/components/icons";
import { nextLessonInSequence, unitSequence } from "@/lib/unit-sequence";
import type { Lesson } from "@/lib/types";
import { LanguagePicker } from "@/components/language-picker";
import { bandForGrade, bandMeta } from "@/lib/syllabus";
import { gradeNumberFrom } from "@/lib/curricula";
import { useSubjectName } from "@/lib/use-subject-name";

/**
 * One subject: its units for the student's grade band, each with its lessons, and
 * the skills practised so far. Every unit is open: children in one room learn at
 * different levels, so nothing waits behind a test.
 */
export default function SubjectJourneyPage() {
  const params = useParams<{ subject: string }>();
  const { state } = useSetu();
  const t = useT();
  const [showAllGrades, setShowAllGrades] = useState(false);
  const subjectNameOf = useSubjectName();
  const rawSubject = getSubject(params.subject);

  // Hindi unit and lesson names (titles only). Both hooks run before the not-found
  // return so hook order stays fixed whether or not the subject resolves.
  const hiPack = useHiPack(rawSubject?.id);
  const subject = useMemo(
    () => (rawSubject ? { ...rawSubject, units: rawSubject.units.map((u) => localizeUnitTitles(u, hiPack)) } : undefined),
    [rawSubject, hiPack],
  );

  if (!subject) {
    return (
      <EmptyState
        title={t("subject.notFoundTitle", "Subject not found")}
        body={t("subject.notFoundBody", "We couldn't find that subject. Head back to the subject list to keep exploring.")}
        action={
          <Link href="/subjects" className="btn-primary">
            {t("subject.backToSubjects", "Back to subjects")}
          </Link>
        }
      />
    );
  }

  const subjectLabel = subjectNameOf(subject.id, subject.name);
  const gradeNum = gradeNumberFrom(state.grade) ?? (state.personalization?.age ? state.personalization.age - 5 : 5);
  const studentBand = bandForGrade(Math.min(12, Math.max(1, gradeNum)));
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const bandUnits = subject.units.filter(
    (u) => unitInLanguage(u, lang) && unitInBoard(u, board) && (showAllGrades || !u.band || u.band === studentBand),
  );
  const hasOtherBands = subject.units.some((u) => unitInLanguage(u, lang) && unitInBoard(u, board) && u.band && u.band !== studentBand);

  const lessons = allLessons(subject).filter(({ unit }) => bandUnits.includes(unit));
  const completedCount = lessons.filter(({ lesson }) => state.lessonProgress[lesson.id]?.completed).length;
  const completionPct = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;

  const sequence = unitSequence(subject, state).filter((s) => bandUnits.includes(s.unit));
  const shownUnits = showAllGrades ? bandUnits : sequence.map((s) => s.unit);
  const currentLessonId = nextLessonInSequence(subject, state, sequence)?.lesson.id;
  const continueLesson = currentLessonId ? allLessons(subject).find(({ lesson }) => lesson.id === currentLessonId)?.lesson : undefined;

  const trackedSkills = subjectSkills(subject).filter((sk) => (state.skillStats?.[sk]?.attempts ?? 0) > 0);
  const overallAcc = subjectAccuracy(subject, state);
  const bandLabel = bandMeta(studentBand).label;

  return (
    <div className="max-w-[880px]">
      <header>
        <Link
          href="/subjects"
          className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] px-2 text-[0.8125rem] font-medium text-gray-400 transition-colors hover:text-white"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          {t("nav.subjects", "Subjects")}
        </Link>
        <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <SubjectPhoto id={subject.id} width={168} height={119} eager className="h-[85px] w-[120px] sm:h-[119px] sm:w-[168px]" />
          <div className="min-w-0 flex-1">
            <h1 className="t-h1 flex items-center gap-2.5">
              <span className="shrink-0" style={{ color: subject.accent }}>
                <SubjectIcon id={subject.id} className="h-6 w-6" />
              </span>
              <span className="min-w-0">{subjectLabel}</span>
            </h1>
            <div className="t-meta mt-1.5">
              {bandLabel}. {shownUnits.length} {shownUnits.length === 1 ? "unit" : "units"}, {lessons.length} {t("common.lessons", "lessons")}.
            </div>
            <p className="t-body mt-2 max-w-xl">{subject.tagline}</p>
            <div className="mt-4 flex max-w-md items-center gap-3">
              <Bar value={completionPct / 100} className="min-w-0 flex-1" />
              <span className="tabular shrink-0 text-[0.8125rem] text-gray-400">
                {t("subject.lessonsDone", "{done} of {total} lessons done")
                  .replace("{done}", String(completedCount))
                  .replace("{total}", String(lessons.length))}
              </span>
            </div>
            {overallAcc.attempts > 0 && (
              <div className="t-meta mt-1.5">
                <span className="font-medium" style={{ color: overallAcc.color }}>
                  {t(overallAcc.labelKey, overallAcc.label)}
                </span>
                , {overallAcc.accuracy}% {t("subject.percentCorrect", "correct")}.
              </div>
            )}
            {continueLesson && (
              <div className="mt-5">
                <Link href={`/learn/${subject.id}/${continueLesson.id}`} className="btn-primary min-w-0">
                  <span className="truncate">{t("unitTest.continueLesson", "Continue: {lesson}").replace("{lesson}", continueLesson.title)}</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {subject.id === "language" && (
        <div className="mt-8">
          <LanguagePicker />
        </div>
      )}

      <section className="mt-10" aria-labelledby="units-title">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="units-title" className="t-h2">
            {t("page.journey", "Your learning journey")}
          </h2>
          <span className="t-meta">{bandLabel}</span>
        </div>
        {(hasOtherBands || showAllGrades) && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowAllGrades((v) => !v)}
              aria-pressed={showAllGrades}
              className={`btn-secondary btn-sm ${showAllGrades ? "!border-royal-500 !text-royal-300" : ""}`}
            >
              <LayersIcon className="h-4 w-4 shrink-0" />
              {showAllGrades ? t("subject.showMyGradeOnly", "Show my grade only") : t("subject.showAllGrades", "Show all grades")}
            </button>
          </div>
        )}

        {shownUnits.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title={t("subject.noUnitsTitle", "Units on their way")}
              body={t("subject.noUnitsBody", "This subject's lessons for your grade are not written yet.")}
            />
          </div>
        ) : (
          <ol className="row-list mt-4 border-y border-[var(--hairline)]">
            {shownUnits.map((unit, ui) => (
              <li key={unit.id}>
                <UnitRow
                  unit={unit}
                  number={ui + 1}
                  subjectId={subject.id}
                  currentLessonId={currentLessonId}
                  defaultOpen={unit.lessons.some((l) => l.id === currentLessonId)}
                />
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="mt-10" aria-labelledby="skills-title">
        <h2 id="skills-title" className="t-h2">
          {t("subject.skillMastery", "Skill mastery")}
        </h2>
        {trackedSkills.length === 0 ? (
          <p className="t-meta mt-2 max-w-xl">
            {t("subject.noSkillsYet", "No skills tracked yet. Answer practice questions in any lesson and your skill map will appear here.")}
          </p>
        ) : (
          <ul className="row-list mt-3 border-y border-[var(--hairline)]">
            {trackedSkills.map((sk) => {
              const v = masteryView(state.skillStats?.[sk]);
              return (
                <li key={sk} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-3">
                  <span className="min-w-0 flex-1 basis-48 text-sm text-gray-300">{sk}</span>
                  <span className="flex w-full items-center gap-3 sm:w-auto">
                    <Bar value={v.accuracy / 100} color={v.color} className="min-w-0 flex-1 sm:w-28 sm:flex-none" />
                    <span className="tabular w-36 shrink-0 text-right text-[0.8125rem]">
                      <span className="font-medium" style={{ color: v.color }}>
                        {t(v.labelKey, v.label)}
                      </span>
                      <span className="text-gray-500">
                        , {v.correct} of {v.attempts}
                      </span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <p className="t-meta mt-6">
        <Link href="/credits" className="inline-flex min-h-11 items-center underline-offset-2 hover:text-gray-300 hover:underline">
          {t("dash.photoCredits", "Photo credits")}
        </Link>
      </p>
    </div>
  );
}

function UnitRow({
  unit,
  number,
  subjectId,
  currentLessonId,
  defaultOpen,
}: {
  unit: { id: string; title: string; description?: string; lessons: Lesson[] };
  number: number;
  subjectId: string;
  currentLessonId?: string;
  defaultOpen: boolean;
}) {
  const t = useT();
  const { state } = useSetu();
  const [open, setOpen] = useState(defaultOpen);
  const done = unit.lessons.filter((l) => state.lessonProgress[l.id]?.completed).length;
  const total = unit.lessons.length;
  const listId = `unit-${unit.id}-lessons`;
  const allDone = total > 0 && done === total;

  return (
    <div className="flex items-start gap-3 py-4">
      <span
        className={`tabular flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] text-sm font-semibold ${
          allDone ? "bg-mint-400/10 text-mint-300" : "bg-[var(--c-sunken)] text-gray-400"
        }`}
      >
        {allDone ? <CheckIcon className="h-4 w-4" /> : number}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap items-start gap-x-5 gap-y-2">
            <div className="min-w-0 flex-1 basis-56">
              <h3 className="t-h3">{unit.title}</h3>
              {unit.description && <p className="t-meta mt-0.5 line-clamp-2">{unit.description}</p>}
            </div>
            {total > 0 && (
              <div className="flex w-full items-center gap-3 pt-0.5 sm:w-40">
                <Bar value={total ? done / total : 0} className="min-w-0 flex-1" />
                <span className="tabular shrink-0 text-[0.8125rem] text-gray-400">
                  {done} of {total}
                </span>
              </div>
            )}
          </div>
          {total > 0 && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={listId}
              aria-label={`${open ? t("subject.hideLessons", "Hide lessons") : t("subject.showLessons", "Show lessons")}: ${unit.title}`}
              className="-mr-2 -mt-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] text-gray-400 transition-colors hover:bg-[var(--c-sunken)] hover:text-white"
            >
              <span className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}>
                <ChevronDownIcon className="h-[18px] w-[18px]" />
              </span>
            </button>
          )}
        </div>
        {total === 0 ? (
          <p className="t-meta mt-2">{t("subject.lessonsComingSoon", "Lessons for this unit are not written yet.")}</p>
        ) : (
          open && (
            <ol id={listId} className="row-list mt-3 border-t border-[var(--hairline)]">
              {unit.lessons.map((lesson, li) => (
                <LessonRow key={lesson.id} lesson={lesson} number={li + 1} subjectId={subjectId} isCurrent={lesson.id === currentLessonId} />
              ))}
            </ol>
          )
        )}
      </div>
    </div>
  );
}

/** One lesson inside an open unit: a 48px row, the whole row is the tap target. */
function LessonRow({ lesson, number, subjectId, isCurrent }: { lesson: Lesson; number: number; subjectId: string; isCurrent: boolean }) {
  const { state } = useSetu();
  const t = useT();
  const progress = state.lessonProgress[lesson.id];
  const completed = !!progress?.completed;

  const mark = completed ? (
    <CheckCircleIcon className="h-[18px] w-[18px] text-mint-300" />
  ) : isCurrent ? (
    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-royal-500">
      <span className="h-1.5 w-1.5 rounded-full bg-royal-500" />
    </span>
  ) : (
    <span className="tabular flex h-[18px] w-[18px] items-center justify-center text-[0.75rem] font-medium text-gray-500">{number}</span>
  );

  const trailing = completed ? (
    <span className="t-meta tabular whitespace-nowrap">
      {t("subject.best", "Best")} {progress.bestScore}%
    </span>
  ) : isCurrent ? (
    <span className="btn-primary btn-sm pointer-events-none">{t("common.start", "Start")}</span>
  ) : (
    <span className="t-meta tabular inline-flex items-center gap-1 whitespace-nowrap">
      <ClockIcon className="h-3.5 w-3.5 shrink-0" />
      {lesson.minutes} {t("common.minutes", "min")}
    </span>
  );

  return (
    <li>
      <Link
        href={`/learn/${subjectId}/${lesson.id}`}
        aria-current={isCurrent ? "step" : undefined}
        className={`-mx-2 flex min-h-12 items-center gap-3 rounded-[var(--radius-control)] px-2 py-2 transition-colors hover:bg-[var(--c-sunken)] ${
          isCurrent ? "bg-royal-500/[0.06]" : ""
        }`}
      >
        <span className="flex w-5 shrink-0 justify-center">{mark}</span>
        <span className={`min-w-0 flex-1 text-sm ${isCurrent ? "font-semibold text-white" : "text-gray-300"}`}>{lesson.title}</span>
        <span className="shrink-0">{trailing}</span>
      </Link>
    </li>
  );
}
