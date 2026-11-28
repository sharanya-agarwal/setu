"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";
import { CheckIcon } from "@/components/icons";
import { boardForProgramme, gradeNumberFrom } from "@/lib/curricula";
import { profileProgramme, programmeStatus } from "@/lib/board-readiness";
import {
  catalogueForLabel,
  chosenBoardSubjects,
  defaultBoardPick,
  keysWithoutLibrary,
  librarySubjectsForKeys,
  type CatalogueStage,
} from "@/lib/board-catalogue";
import { subjectName, subjectOverride } from "@/lib/subject-rules";
import { librarySubjectsFromBoardPick, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { useSetu } from "@/lib/store";
import type { SubjectId } from "@/lib/types";

/**
 * The signed-in student's board-subject pick, for Settings and My Journey. Null
 * when there is nothing to list: no offered programme on the profile (legacy or
 * pre-programme profiles keep the library picker) or a grade the catalogue
 * doesn't cover.
 *
 * `picked` is the stored pick kept to this stage, or, before they have made one,
 * the board subjects behind what their dashboard already shows (defaultBoardPick),
 * so the picker opens on the truth. `toggle` saves the new pick and re-derives
 * the library subjects from it (librarySubjectsFromBoardPick), keeping anything
 * they have progress in that their board hides.
 */
export function useStudentBoardSubjects() {
  const { state, update } = useSetu();
  const p = state.personalization;
  const programme = profileProgramme(p);
  const stage = programme ? catalogueForLabel(programme, state.grade) : null;
  if (!programme || !stage) return null;
  const used = usedSubjectIds(state);
  const picked =
    chosenBoardSubjects(stage, p?.boardSubjects)?.map((s) => s.key) ??
    defaultBoardPick(
      stage,
      subjectsFor(p, state.grade, used).map((s) => s.id as SubjectId)
    );
  function toggle(key: string) {
    const next = stage!.subjects.map((s) => s.key).filter((k) => (k === key ? !picked.includes(k) : picked.includes(k)));
    if (next.length === 0) return;
    update((s) => ({
      ...s,
      personalization: {
        ...s.personalization,
        boardSubjects: next,
        subjects: librarySubjectsFromBoardPick(s.personalization, s.grade, next, used),
      },
    }));
  }
  return { programme, stage, picked, toggle };
}

/**
 * The board's REAL subjects for a programme and grade (board-catalogue.ts), as
 * toggle chips. Used by every subject picker: sign-up, Settings and My Journey.
 *
 * It lists what the school teaches (ICSE Class 8: Physics, Chemistry, Biology…),
 * never the library's eight subjects dressed up as the board's. Under the chips,
 * one honest line: IB MYP is on Setu (beta); everything else is a course coming
 * soon, practised meanwhile in General practice, and the line names the General
 * practice subjects the pick comes to, plus any picked subject that has none yet.
 *
 * Controlled: the caller stores the keys. It refuses to untick the last subject,
 * since an empty pick reads as "every subject" everywhere else.
 */
export function BoardSubjectPicker({
  programme,
  gradeLabel,
  stage,
  selected,
  onToggle,
}: {
  programme: string;
  gradeLabel: string | null | undefined;
  stage: CatalogueStage;
  selected: readonly string[];
  onToggle: (key: string) => void;
}) {
  const t = useT();
  const [warn, setWarn] = useState(false);
  const status = programmeStatus(programme);
  const onSetu = status === "beta" || status === "ready";
  const board = boardForProgramme(programme);
  const grade = gradeNumberFrom(gradeLabel ?? undefined) ?? stage.grades[0];
  // What the pick is practised in on General practice, under this board's names.
  // The pick itself is the context: a ticked elective (ICSE Economics) is shown.
  const ctx = { programme, picks: selected };
  const practised = librarySubjectsForKeys(selected)
    .filter((id) => subjectOverride(board, id, grade, ctx) !== null)
    .map((id) => subjectName(board, id, grade, undefined, ctx));
  const noLibrary = keysWithoutLibrary(selected);
  const missing = stage.subjects.filter((s) => noLibrary.includes(s.key)).map((s) => s.name);

  function toggle(key: string) {
    if (selected.includes(key) && selected.length === 1) {
      setWarn(true);
      return;
    }
    setWarn(false);
    onToggle(key);
  }

  return (
    <div className="space-y-2">
      {stage.stageNote && <p className="text-xs leading-relaxed text-gray-500">{stage.stageNote}</p>}
      <div className="flex flex-wrap gap-2">
        {stage.subjects.map((s) => {
          const on = selected.includes(s.key);
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={on}
              title={s.note}
              onClick={() => toggle(s.key)}
              className={`chip min-h-11 cursor-pointer ${on ? "!border-royal-400 !bg-royal-500/30 text-white" : "opacity-60 hover:bg-white/15"}`}
            >
              {s.name}
              {on && <CheckIcon className="h-3.5 w-3.5 shrink-0 text-mint-300" />}
            </button>
          );
        })}
      </div>
      {/* One line for the whole group rather than a badge on every chip. Always
          mounted, so a screen reader hears it change as subjects are ticked. */}
      <p aria-live="polite" className="text-xs leading-relaxed text-gray-400">
        <span className={`font-semibold ${onSetu ? "text-mint-300" : "text-gray-300"}`}>
          {status === "ready"
            ? t("boardSubjects.onSetu", "On Setu")
            : status === "beta"
              ? t("boardSubjects.onSetuBeta", "On Setu (beta)")
              : t("boardSubjects.comingSoon", "Course coming soon — General practice meanwhile")}
        </span>
        {!onSetu && practised.length > 0 && (
          <>
            {". "}
            {t("boardSubjects.practiseIn", "You'll practise them in:")} {practised.join(", ")}.
          </>
        )}
        {!onSetu && missing.length > 0 && (
          <>
            {" "}
            {t("boardSubjects.notYet", "Not in General practice yet:")} {missing.join(", ")}.
          </>
        )}
        {warn && (
          <span className="block text-coral-300">{t("boardSubjects.atLeastOne", "Keep at least one subject.")}</span>
        )}
      </p>
    </div>
  );
}
