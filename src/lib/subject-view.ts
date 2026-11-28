import type { Personalization, ProfileState, Subject, SubjectId } from "@/lib/types";
import { SUBJECTS } from "@/content";
import { COMMERCE_IDS, boardOf, contextOf, gradeOf, subjectName, subjectOverride } from "@/lib/subject-rules";
import { librarySubjectsForKeys } from "@/lib/board-catalogue";

/**
 * Curriculum-aware subject list.
 *
 * (The commerce subjects, Accountancy, Business and Economics, are not MYP-shaped:
 * they show only where a board teaches them, some only when picked as electives.
 * See commerceStage in subject-rules.ts.)
 *
 * The eight content subjects are modelled on IB MYP's subject groups. Other boards
 * name them differently and don't offer all of them, so showing "Individuals &
 * Societies" or "Design" to a CBSE student is wrong. This maps the raw SUBJECTS to
 * what a given board + grade should actually display:
 *   - renames (Individuals & Societies → Social Science / History, Civics &
 *     Geography / History & Geography / Social Studies, etc.; Science → Physics,
 *     Chemistry & Biology on ICSE 6+ and Cambridge 7+, EVS in Indian primary)
 *   - hides subjects that don't exist on that pathway (Design is IB MYP only;
 *     primary Indian boards fold social science into EVS)
 *
 * IB MYP is left as-is. A student with no board gets board-neutral names.
 *
 * The rename/hide table itself lives in subject-rules.ts, content-free, so the
 * home page can use the same rule without importing the lesson library.
 */

// boardOf and gradeOf live in subject-rules.ts (content-free, so the landing page
// and subject-name hook can use them); re-exported here for existing callers.
export { boardOf, gradeOf, subjectNameFor } from "@/lib/subject-rules";

// Lesson id -> subject and skill -> subjects, built once on first use. Lesson ids are
// unique across the library; a skill name can in principle recur in two subjects, so
// it maps to a set.
let lessonSubject: Map<string, SubjectId> | null = null;
let skillSubjects: Map<string, Set<SubjectId>> | null = null;
function buildLookups() {
  lessonSubject = new Map();
  skillSubjects = new Map();
  for (const s of SUBJECTS) {
    for (const u of s.units) {
      for (const l of u.lessons) {
        lessonSubject.set(l.id, s.id as SubjectId);
        for (const q of l.questions) {
          const set = skillSubjects.get(q.skill) ?? new Set<SubjectId>();
          set.add(s.id as SubjectId);
          skillSubjects.set(q.skill, set);
        }
      }
    }
  }
}

/**
 * Subjects the student has actually used: a lesson started, a skill practised or a
 * mock sat. The board rules change over time (Design became IB MYP only, so IB DP and
 * no-board students lost it), and someone with progress in a subject must never find
 * it gone from every menu while their parent's report still lists it. progress.ts
 * uses the same set for that report, so the two views agree.
 */
export function usedSubjectIds(state: ProfileState | null | undefined): Set<SubjectId> {
  const used = new Set<SubjectId>();
  if (!state) return used;
  if (!lessonSubject || !skillSubjects) buildLookups();
  for (const id of Object.keys(state.lessonProgress ?? {})) {
    const sid = lessonSubject!.get(id);
    if (sid) used.add(sid);
  }
  for (const [skill, st] of Object.entries(state.skillStats ?? {})) {
    if (!st?.attempts) continue;
    for (const sid of skillSubjects!.get(skill) ?? []) used.add(sid);
  }
  for (const e of state.examHistory ?? []) {
    if (e?.subjectId) used.add(e.subjectId as SubjectId);
  }
  return used;
}

/**
 * The student's stored subject choice, kept to what's on offer. `null` means "all of
 * them": no choice made, or a choice made only of subjects that are no longer offered
 * (a board switch keeps the old list; a rule change can hide what they picked). The
 * pickers start from this too, so a toggle writes back a cleaned list.
 */
export function chosenSubjectIds(p: Personalization | null | undefined, offered: Subject[]): SubjectId[] | null {
  const stored = p?.subjects ?? [];
  const kept = stored.filter((id) => offered.some((s) => s.id === id));
  if (!kept.length) return null;
  // A board pick made before the commerce subjects existed (a Commerce stream, an
  // ICSE Economic Applications) was stored with no library subject behind it, so
  // `subjects` left them out. What that pick now comes to is part of the choice.
  const fromPick = librarySubjectsForKeys(p?.boardSubjects ?? []).filter(
    (id) => COMMERCE_IDS.includes(id) && !kept.includes(id) && offered.some((s) => s.id === id)
  );
  return fromPick.length ? [...kept, ...fromPick] : kept;
}

/**
 * The subjects a student should see, in the right names for their curriculum & grade.
 * Hidden subjects are dropped unless the student has used them (pass
 * `usedSubjectIds(state)` wherever the state is to hand). Pass the student's
 * `state.grade` label. Never empty: a stale choice falls back to everything offered.
 */
export function subjectsFor(
  p: Personalization | null | undefined,
  gradeLabel?: string | null,
  used?: ReadonlySet<SubjectId>
): Subject[] {
  const visible = offeredSubjects(p, gradeLabel, used);
  // The subset the student opted into (if any) — a school may not offer every subject.
  const chosen = chosenSubjectIds(p, visible);
  return chosen ? visible.filter((s) => chosen.includes(s.id as SubjectId)) : visible;
}

/**
 * The subject a picker should show as selected: the student's pick when it is
 * still in the list, else the first listed subject. Pickers keep the raw pick in
 * state and derive the selection through this, so a default like "math" (which a
 * student may have deselected) or a pick made before the profile loaded snaps to
 * a subject that is actually on screen. Falls back to the first library subject
 * only when the list is empty.
 */
export function pickedSubjectId(visible: readonly Subject[], picked: SubjectId | null | undefined): SubjectId {
  if (picked && visible.some((s) => s.id === picked)) return picked;
  return (visible[0]?.id ?? SUBJECTS[0].id) as SubjectId;
}

/**
 * Every subject a board offers for this grade (ignores the student's opt-in choice) — for
 * the picker. A subject the board hides but the student has used stays listed, so
 * re-saving the picker can't silently drop it from their choice.
 */
export function offeredSubjects(
  p: Personalization | null | undefined,
  gradeLabel?: string | null,
  used?: ReadonlySet<SubjectId>
): Subject[] {
  const board = boardOf(p);
  const grade = gradeOf(p, gradeLabel);
  // Programme and board pick: commerce electives show only when picked.
  const ctx = contextOf(p);
  const out: Subject[] = [];
  for (const s of SUBJECTS) {
    const override = subjectOverride(board, s.id as SubjectId, grade, ctx);
    if (override === null) {
      // Hidden here, but they have progress in it: keep it, under the name this board
      // would use (never a raw IB term off IB).
      if (used?.has(s.id as SubjectId)) out.push({ ...s, name: subjectName(board, s.id, grade, s.name, ctx) });
      continue;
    }
    out.push(override === undefined ? s : { ...s, name: override });
  }
  return out;
}

/**
 * The General-practice library subjects (Personalization.subjects) a pick of the
 * board's real subjects (Personalization.boardSubjects, catalogue keys) comes to,
 * through the explicit LIBRARY_FOR_KEY table in board-catalogue.ts.
 *
 *  - Kept to what this board shows at this grade (Design off IB MYP maps to nothing).
 *  - A subject the board hides but the student has used stays in, so picking
 *    their real subjects can't make progress vanish from every menu.
 *  - `undefined` ("all offered") when the pick reaches every offered subject, or
 *    when it reaches none at all (only Computer Studies, say): a student is never
 *    left with an empty dashboard.
 */
export function librarySubjectsFromBoardPick(
  p: Personalization | null | undefined,
  gradeLabel: string | null | undefined,
  keys: readonly string[],
  used?: ReadonlySet<SubjectId>
): SubjectId[] | undefined {
  const board = boardOf(p);
  const grade = gradeOf(p, gradeLabel);
  // Read with THIS pick, not the stored one: an elective just ticked (ICSE
  // Economics, CBSE Elements of Business) is offered because of it.
  const withPick: Personalization = { ...p, boardSubjects: [...keys] };
  const ctx = contextOf(withPick);
  const offered = offeredSubjects(withPick, gradeLabel, used).map((s) => s.id as SubjectId);
  const mapped = librarySubjectsForKeys(keys).filter((id) => offered.includes(id));
  if (mapped.length === 0) return undefined;
  const hiddenButUsed = offered.filter((id) => subjectOverride(board, id, grade, ctx) === null);
  const out = offered.filter((id) => mapped.includes(id) || hiddenButUsed.includes(id));
  return out.length === offered.length ? undefined : out;
}

/** Is a given subject offered for this student's curriculum & grade? */
export function isSubjectVisible(
  p: Personalization | null | undefined,
  id: SubjectId,
  gradeLabel?: string | null
): boolean {
  return subjectOverride(boardOf(p), id, gradeOf(p, gradeLabel), contextOf(p)) !== null;
}
