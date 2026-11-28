"use client";

import Link from "next/link";
import { useState } from "react";
import { SUBJECTS } from "@/content";
import { useSetu } from "@/lib/store";
import { GlassCard, SectionTitle } from "@/components/ui";
import { CheckCircleIcon, LayersIcon, PlusIcon, SchoolIcon, SubjectIcon, TrashIcon } from "@/components/icons";
import { chosenSubjectIds, offeredSubjects, usedSubjectIds } from "@/lib/subject-view";
import { newCustomUnitId, orderedUnits, reorder, withUnitPrefs, type DisplayUnit } from "@/lib/unit-prefs";
import type { Subject, SubjectId } from "@/lib/types";
import { BoardSubjectPicker, useStudentBoardSubjects } from "@/components/board-subject-picker";
import { programmeStatus } from "@/lib/board-readiness";
import { useT } from "@/lib/i18n";

/**
 * "Manage" tab of the learning journey: which subjects you take, and — per subject —
 * the order of your units plus any you've added for your own school's syllabus.
 *
 * Previously the only way in was a full-page swap to the setup wizard, and unit
 * reordering was buried behind an edit toggle on each individual subject page. This
 * puts everything in one place while writing the same `unitPrefs` state.
 */
export function JourneyManage() {
  const { state, update } = useSetu();
  const t = useT();
  // The board's real subjects (board-catalogue.ts), when the programme and grade are
  // catalogued. Null for legacy profiles, which keep the library chips below.
  const boardPick = useStudentBoardSubjects();
  const [openSubject, setOpenSubject] = useState<string | null>(null);

  // Subjects they've used stay listed even if the board now hides them, so a toggle
  // here can't drop them from the choice.
  const available = offeredSubjects(state.personalization ?? {}, state.grade, usedSubjectIds(state));
  // The stored choice kept to what's offered; null (no choice, or only stale ids) means
  // they take everything their board offers, the same as subjectsFor.
  const chosen = chosenSubjectIds(state.personalization, available);
  const taking = (s: Subject) => !chosen || chosen.includes(s.id as SubjectId);

  function toggleSubject(id: SubjectId) {
    const current = chosen ?? available.map((s) => s.id as SubjectId);
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    // Never let them end up with nothing — an empty list means "all" everywhere else.
    if (next.length === 0) return;
    update((s) => ({ ...s, personalization: { ...s.personalization, subjects: next } }));
  }

  return (
    <div className="space-y-6">
      <SchoolCard />

      <section className="space-y-3">
        <SectionTitle>Subjects you take</SectionTitle>
        {boardPick ? (
          <>
            <p className="-mt-1 text-sm text-gray-400">
              {t("boardSubjects.pick", "Pick the subjects your school teaches.")}{" "}
              {programmeStatus(boardPick.programme) === "coming-soon" &&
                `${t("boardSubjects.building", "Your board's own courses are being built; until then you'll practise with General practice.")} `}
              {t("boardSubjects.effect", "Your dashboard, roadmap and mock exams follow what you pick.")}
            </p>
            <BoardSubjectPicker
              programme={boardPick.programme}
              gradeLabel={state.grade}
              stage={boardPick.stage}
              selected={boardPick.picked}
              onToggle={boardPick.toggle}
            />
          </>
        ) : (
          <>
        <p className="-mt-1 text-sm text-gray-400">
          Schools don&apos;t all teach the same list. Turn off anything you don&apos;t study and it disappears from your
          dashboard, roadmap and mock exams.
        </p>
        <div className="flex flex-wrap gap-2">
          {available.map((s) => {
            const on = taking(s);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSubject(s.id as SubjectId)}
                className={`chip cursor-pointer ${on ? "!border-royal-400 !bg-royal-500/30 text-white" : "opacity-55 hover:bg-white/15"}`}
              >
                <SubjectIcon id={s.id} className="mr-1.5 h-3.5 w-3.5" />
                {s.name}
                {on && <CheckCircleIcon className="ml-1.5 h-3.5 w-3.5 text-mint-300" />}
              </button>
            );
          })}
        </div>
          </>
        )}
      </section>

      <section className="space-y-3">
        <SectionTitle>Your units, your order</SectionTitle>
        <p className="-mt-1 text-sm text-gray-400">
          Put units in the order your school teaches them, and add any your school covers that Setu doesn&apos;t.
        </p>
        <div className="space-y-2">
          {available.filter(taking).map((subject) => (
            <SubjectUnits
              key={subject.id}
              subject={subject}
              open={openSubject === subject.id}
              onToggle={() => setOpenSubject((o) => (o === subject.id ? null : subject.id))}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

/**
 * Asked here rather than at signup: the funnel is already the narrowest part of Setu,
 * and someone editing their learning plan is in exactly the frame of mind to answer.
 * Country arrives on its own from the browser timezone, so this only asks what can't
 * be inferred — and it hides itself once answered.
 */
function SchoolCard() {
  const { state, update } = useSetu();
  const p = state.personalization ?? {};
  const [school, setSchool] = useState(p.schoolName ?? "");
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  function save() {
    update((s) => ({ ...s, personalization: { ...s.personalization, schoolName: school.trim() || undefined } }));
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 1800);
  }

  if (p.schoolName && !editing) {
    return (
      <GlassCard className="flex flex-wrap items-center gap-x-3 gap-y-1 p-4 text-sm">
        <SchoolIcon className="h-4 w-4 shrink-0 text-royal-300" />
        <span className="text-gray-300">{p.schoolName}</span>
        {p.country && <span className="text-gray-500">· {p.country}</span>}
        {saved && <span className="text-mint-300">Saved</span>}
        <button onClick={() => setEditing(true)} className="ml-auto text-xs text-gray-400 underline hover:text-gray-200">
          Change
        </button>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="space-y-3 p-5">
      <div className="flex items-center gap-2">
        <SchoolIcon className="h-5 w-5 shrink-0 text-royal-300" />
        <SectionTitle>Which school do you go to?</SectionTitle>
      </div>
      <p className="-mt-1 text-sm text-gray-400">
        Optional. It helps us line units up with what your school actually teaches, and tells us where Setu is
        spreading.
        {p.country ? ` We've got you in ${p.country} — change it below if that's wrong.` : ""}
      </p>
      <div className="flex flex-wrap gap-2">
        <input
          value={school}
          onChange={(e) => setSchool(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && save()}
          placeholder="Your school's name"
          className="min-w-[220px] flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
        />
        <button onClick={save} className="btn-primary !px-4 !py-2 text-sm">
          Save
        </button>
        {editing && (
          <button onClick={() => setEditing(false)} className="btn-ghost !px-4 !py-2 text-sm">
            Cancel
          </button>
        )}
      </div>
    </GlassCard>
  );
}

function SubjectUnits({ subject, open, onToggle }: { subject: Subject; open: boolean; onToggle: () => void }) {
  const { state, update } = useSetu();
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const units = orderedUnits(subject, state);
  const custom = state.unitPrefs?.[subject.id]?.added ?? [];
  const lessonCount = units.reduce((n, u) => n + u.lessons.length, 0);
  const doneCount = units.reduce(
    (n, u) => n + u.lessons.filter((l) => state.lessonProgress[l.id]?.completed).length,
    0
  );

  function save(next: { order?: string[]; added?: typeof custom }) {
    update((s) => withUnitPrefs(s, subject.id, next));
  }
  function move(id: string, dir: -1 | 1) {
    const next = reorder(units, id, dir);
    if (next) save({ order: next });
  }
  function addUnit() {
    const t = title.trim();
    if (!t) return;
    const id = newCustomUnitId();
    save({
      order: [...units.map((u) => u.id), id],
      added: [...custom, { id, title: t, description: description.trim() || undefined }],
    });
    setTitle("");
    setDescription("");
    setAdding(false);
  }
  function removeUnit(id: string) {
    save({ order: units.map((u) => u.id).filter((x) => x !== id), added: custom.filter((c) => c.id !== id) });
  }

  return (
    <GlassCard className="overflow-hidden">
      <button onClick={onToggle} className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-white/5">
        <span style={{ color: subject.accent }}>
          <SubjectIcon id={subject.id} className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-white">{subject.name}</div>
          <div className="text-xs text-gray-500">
            {units.length} unit{units.length === 1 ? "" : "s"} · {doneCount}/{lessonCount} lessons done
          </div>
        </div>
        <span className="text-xs text-gray-400">{open ? "Close" : "Manage"}</span>
      </button>

      {open && (
        <div className="space-y-2 border-t border-white/8 p-4">
          {units.length === 0 ? (
            <p className="text-sm text-gray-400">
              No units for your grade in this subject yet — you can still add your own below.
            </p>
          ) : (
            units.map((u, i) => (
              <UnitRow
                key={u.id}
                unit={u}
                index={i}
                total={units.length}
                subjectId={subject.id}
                doneLessons={u.lessons.filter((l) => state.lessonProgress[l.id]?.completed).length}
                onMove={(dir) => move(u.id, dir)}
                onRemove={u.custom ? () => removeUnit(u.id) : undefined}
              />
            ))
          )}

          {adding ? (
            <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Unit name, e.g. Statistics & Probability"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
              />
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What it covers (optional)"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
              />
              <div className="flex gap-2">
                <button onClick={addUnit} disabled={!title.trim()} className="btn-primary !px-4 !py-1.5 text-xs disabled:opacity-40">
                  Add unit
                </button>
                <button onClick={() => setAdding(false)} className="btn-ghost !px-4 !py-1.5 text-xs">
                  Cancel
                </button>
              </div>
              <p className="text-[11px] text-gray-500">
                Units you add are placeholders for your own planning — they don&apos;t come with Setu lessons.
              </p>
            </div>
          ) : (
            <button onClick={() => setAdding(true)} className="btn-ghost inline-flex items-center gap-1.5 !px-4 !py-1.5 text-xs">
              <PlusIcon className="h-3.5 w-3.5" /> Add a unit my school teaches
            </button>
          )}
        </div>
      )}
    </GlassCard>
  );
}

function UnitRow({
  unit,
  index,
  total,
  subjectId,
  doneLessons,
  onMove,
  onRemove,
}: {
  unit: DisplayUnit;
  index: number;
  total: number;
  subjectId: string;
  doneLessons: number;
  onMove: (dir: -1 | 1) => void;
  onRemove?: () => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-3 py-2.5">
      <span className="w-5 shrink-0 text-center text-xs tabular-nums text-gray-500">{index + 1}</span>
      <span className="h-6 w-1 shrink-0 rounded-full" style={{ background: unit.color }} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium text-white">{unit.title}</div>
        <div className="text-xs text-gray-500">
          {unit.custom ? (
            "Added by you"
          ) : unit.lessons.length === 0 ? (
            "No lessons yet"
          ) : (
            <>
              {doneLessons}/{unit.lessons.length} lessons
              {doneLessons === unit.lessons.length && " · complete"}
            </>
          )}
        </div>
      </div>
      {!unit.custom && unit.lessons.length > 0 && (
        <Link href={`/subjects/${subjectId}`} className="chip !py-0.5 text-[11px] hover:bg-white/15">
          Open
        </Link>
      )}
      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={() => onMove(-1)}
          disabled={index === 0}
          aria-label="Move up"
          className="rounded-lg border border-white/10 px-2 py-1 text-xs text-gray-300 transition hover:bg-white/10 disabled:opacity-30"
        >
          ↑
        </button>
        <button
          onClick={() => onMove(1)}
          disabled={index === total - 1}
          aria-label="Move down"
          className="rounded-lg border border-white/10 px-2 py-1 text-xs text-gray-300 transition hover:bg-white/10 disabled:opacity-30"
        >
          ↓
        </button>
        {onRemove && (
          <button
            onClick={onRemove}
            aria-label="Remove unit"
            className="rounded-lg border border-coral-400/30 px-2 py-1 text-coral-300 transition hover:bg-coral-400/10"
          >
            <TrashIcon className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

/** Small summary used on the roadmap tab so the manage tab is discoverable. */
export function ManageSummary() {
  const { state } = useSetu();
  const boardPick = useStudentBoardSubjects();
  const available = offeredSubjects(state.personalization ?? {}, state.grade, usedSubjectIds(state));
  // Same reading as subjectsFor: a choice holding only stale ids counts as "all".
  const chosen = chosenSubjectIds(state.personalization, available);
  const taking = chosen ? available.filter((s) => chosen.includes(s.id as SubjectId)) : available;
  const customCount = Object.values(state.unitPrefs ?? {}).reduce((n, p) => n + (p.added?.length ?? 0), 0);
  const reordered = Object.values(state.unitPrefs ?? {}).filter((p) => p.order?.length).length;

  return (
    <GlassCard className="flex flex-wrap items-center gap-x-5 gap-y-2 p-4 text-sm">
      <span className="inline-flex items-center gap-2 font-semibold text-white">
        <LayersIcon className="h-4 w-4 text-royal-300" /> Your setup
      </span>
      <span className="text-gray-300">
        {/* The board's real subjects they picked where catalogued, not the library's count. */}
        {boardPick ? boardPick.picked.length : taking.length} subject
        {(boardPick ? boardPick.picked.length : taking.length) === 1 ? "" : "s"}
      </span>
      {customCount > 0 && <span className="text-gray-400">{customCount} unit{customCount === 1 ? "" : "s"} you added</span>}
      {reordered > 0 && <span className="text-gray-400">{reordered} subject{reordered === 1 ? "" : "s"} reordered</span>}
    </GlassCard>
  );
}
