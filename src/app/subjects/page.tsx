"use client";

import Link from "next/link";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { subjectAccuracy, subjectCompletion } from "@/lib/mastery";
import { useSubjectName } from "@/lib/use-subject-name";
import { Bar } from "@/components/ui";
import { SubjectIcon } from "@/components/icons";
import { SubjectPhoto } from "@/components/learn-chrome";
import { BoardStatusBanner } from "@/components/board-status-banner";
import { useStudentBoardSubjects } from "@/components/board-subject-picker";
import { programmeShortName, programmeStatus } from "@/lib/board-readiness";

/**
 * Subjects (DESIGN.md v2 > Layout): a list of rows, not a card grid. Each row is
 * the subject's real photo, its name and tagline, and two plain numbers: how far
 * through the lessons the student is, and how accurate they have been. A subject
 * nobody has opened yet just says how many lessons are waiting.
 */
export default function SubjectsPage() {
  const { state } = useSetu();
  const t = useT();
  const subjectNameOf = useSubjectName();
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const subjects = subjectsFor(state.personalization, state.grade, usedSubjectIds(state));
  // The rows below are General practice subjects. For a board with no course yet,
  // name the board's real subjects (their pick, or what their cards already cover),
  // so a student can see Setu knows them.
  const boardPick = useStudentBoardSubjects();
  const comingSoonSubjects =
    boardPick && programmeStatus(boardPick.programme) === "coming-soon"
      ? boardPick.stage.subjects.filter((s) => boardPick.picked.includes(s.key)).map((s) => s.name)
      : [];

  return (
    <div className="max-w-[880px]">
      <header>
        <h1 className="t-h1">{t("page.subjects", "Subjects")}</h1>
        <p className="t-body mt-2 max-w-2xl">
          {t("subjects.subtitle", "Pick a subject and continue your learning journey.")}
        </p>
        {/* The one place outside the dashboard that says where these lessons come
            from, since this is where a student picks one. Compact, and it shares the
            dashboard's per-session "Hide". */}
        <div className="mt-3 empty:hidden">
          <BoardStatusBanner compact />
        </div>
        {comingSoonSubjects.length > 0 && boardPick && (
          <p className="t-meta mt-3 max-w-2xl">
            {t(
              "boardSubjects.hubLine",
              "Your {board} subjects ({list}) are coming soon as courses of their own. Until then, practise them in the subjects below."
            )
              .replace("{board}", programmeShortName(boardPick.programme))
              .replace("{list}", comingSoonSubjects.join(", "))}
          </p>
        )}
      </header>

      <ul className="row-list mt-7 border-y border-[var(--hairline)]">
        {subjects.map((subject) => {
          const completion = subjectCompletion(subject, state, (u) => unitVisible(u, band, lang, board));
          const acc = subjectAccuracy(subject, state);
          const name = subjectNameOf(subject.id, subject.name);
          const units = subject.units.filter((u) => unitVisible(u, band, lang, board)).length;
          return (
            <li key={subject.id}>
              <Link
                href={`/subjects/${subject.id}`}
                className="-mx-2 flex items-center gap-4 rounded-[var(--radius-control)] px-2 py-3.5 transition-colors hover:bg-[var(--c-sunken)] sm:py-4"
              >
                <SubjectPhoto id={subject.id} width={96} height={68} className="h-[52px] w-[72px] sm:h-[68px] sm:w-24" />
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="min-w-0 flex-1 basis-52">
                    <div className="flex items-center gap-2">
                      <span className="shrink-0" style={{ color: subject.accent }}>
                        <SubjectIcon id={subject.id} className="h-4 w-4" />
                      </span>
                      <span className="t-h3 truncate !text-base">{name}</span>
                    </div>
                    <p className="t-meta mt-0.5 line-clamp-2 sm:line-clamp-1">
                      {subject.tagline}
                      {acc.attempts > 0 && (
                        <>
                          {" "}
                          <span style={{ color: acc.color }} className="font-medium">
                            {t(acc.labelKey, acc.label)}
                          </span>
                          , {acc.accuracy}% {t("subject.percentCorrect", "correct")}.
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex w-full items-center gap-3 sm:w-44">
                    <Bar value={completion.pct / 100} className="min-w-0 flex-1" />
                    <span className="tabular shrink-0 text-right text-[0.8125rem] text-gray-400">
                      {completion.done} of {completion.total}
                    </span>
                  </div>
                </div>
                <span className="sr-only">
                  {units} {units === 1 ? "unit" : "units"}, {completion.done} of {completion.total} {t("common.lessons", "lessons")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="t-meta mt-3">
        <Link href="/credits" className="inline-flex min-h-11 items-center underline-offset-2 hover:text-gray-300 hover:underline">
          {t("dash.photoCredits", "Photo credits")}
        </Link>
      </p>
    </div>
  );
}
