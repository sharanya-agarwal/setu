"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui";
import { CheckCircleIcon, NotebookIcon, TargetIcon } from "@/components/icons";
import { renderRich } from "@/lib/rich";

/**
 * What a parent sees when they open one subject for one child: the lessons actually
 * finished, the mistakes made IN THIS SUBJECT, and per-skill accuracy.
 *
 * The overview only ever showed the five most recent mistakes across everything,
 * which can't answer "how is she doing in science".
 */

interface LessonRow {
  id: string;
  title: string;
  completed: boolean;
  bestScore: number;
  attempts: number;
  lastAt: number;
}
interface Detail {
  childName: string;
  subject: { id: string; name: string };
  lessonsCompleted: number;
  lessonsTotal: number;
  completionPct: number;
  units: { unitTitle: string; lessons: LessonRow[] }[];
  mistakes: {
    at: number;
    skill: string;
    prompt: string;
    yourAnswer: string;
    correctAnswer: string;
    explanation: string;
    misconception: string | null;
    lessonTitle: string | null;
  }[];
  skills: { skill: string; correct: number; attempts: number; accuracy: number }[];
}

export function ChildSubjectDetail({
  studentId,
  subjectId,
  onClose,
}: {
  studentId: string;
  subjectId: string;
  onClose: () => void;
}) {
  const [data, setData] = useState<Detail | null>(null);
  const [tab, setTab] = useState<"lessons" | "mistakes" | "skills">("lessons");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setData(null);
    fetch(`/api/parent/child-detail?studentId=${encodeURIComponent(studentId)}&subjectId=${encodeURIComponent(subjectId)}`)
      .then((r) => r.json())
      .then((d) => (d.error ? setError(d.error) : setData(d)))
      .catch(() => setError("Couldn't load that."));
  }, [studentId, subjectId]);

  if (error) return <GlassCard className="p-5 text-sm text-coral-300">{error}</GlassCard>;
  if (!data) return <GlassCard className="p-5 text-sm text-gray-400">Loading…</GlassCard>;

  return (
    <GlassCard className="space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-base font-semibold text-white">
            {data.subject.name} · {data.childName}
          </div>
          <div className="text-xs text-gray-400">
            {data.lessonsCompleted} of {data.lessonsTotal} lessons finished ({data.completionPct}%)
          </div>
        </div>
        <button onClick={onClose} className="btn-ghost !px-3 !py-1.5 text-xs">
          Close
        </button>
      </div>

      <div className="flex gap-1 border-b border-white/10 text-sm">
        {([
          ["lessons", `Lessons (${data.lessonsCompleted})`],
          ["mistakes", `Mistakes (${data.mistakes.length})`],
          ["skills", `Skills (${data.skills.length})`],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`rounded-t-lg px-3 py-2 font-medium transition ${
              tab === k ? "bg-white/10 text-white" : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "lessons" && (
        <div className="space-y-3">
          {data.units.map((u) => (
            <div key={u.unitTitle}>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{u.unitTitle}</div>
              <div className="space-y-1">
                {u.lessons.map((l) => (
                  <div key={l.id} className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm">
                    {l.completed ? (
                      <CheckCircleIcon className="h-4 w-4 shrink-0 text-mint-300" />
                    ) : (
                      <span className="h-4 w-4 shrink-0 rounded-full border border-white/15" />
                    )}
                    <span className={`min-w-0 flex-1 truncate ${l.completed ? "text-gray-200" : "text-gray-500"}`}>
                      {l.title}
                    </span>
                    {l.attempts > 0 && (
                      <span className="shrink-0 text-xs text-gray-400">
                        best {l.bestScore}% · {l.attempts} {l.attempts === 1 ? "try" : "tries"}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "mistakes" && (
        <div className="space-y-2">
          {data.mistakes.length === 0 ? (
            <p className="text-sm text-gray-400">
              No mistakes recorded in {data.subject.name} yet — either they haven&apos;t practised it, or they
              haven&apos;t got one wrong.
            </p>
          ) : (
            <>
              <p className="flex items-start gap-2 text-xs text-gray-500">
                <NotebookIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>Every question they got wrong, with the right answer and why. Good to go through together.</span>
              </p>
              {data.mistakes.map((m, i) => (
                <div key={i} className="space-y-2 rounded-xl border border-white/8 bg-white/5 p-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="chip !py-0.5">{m.skill}</span>
                    {m.lessonTitle && <span className="text-gray-500">{m.lessonTitle}</span>}
                    <span className="ml-auto text-gray-600">{new Date(m.at).toLocaleDateString()}</span>
                  </div>
                  <div className="text-sm text-gray-200">{renderRich(m.prompt)}</div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    <span className="text-coral-300">Answered: {m.yourAnswer}</span>
                    <span className="text-mint-300">Correct: {m.correctAnswer}</span>
                  </div>
                  {m.misconception && (
                    <div className="rounded-lg bg-gold-400/10 px-3 py-2 text-xs text-gold-200">
                      Usually means: {m.misconception}
                    </div>
                  )}
                  <div className="rounded-lg bg-black/20 px-3 py-2 text-xs text-gray-300">{renderRich(m.explanation)}</div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {tab === "skills" && (
        <div className="space-y-2">
          {data.skills.length === 0 ? (
            <p className="text-sm text-gray-400">No questions answered in {data.subject.name} yet.</p>
          ) : (
            <>
              <p className="flex items-start gap-2 text-xs text-gray-500">
                <TargetIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>Weakest first — this is what they&apos;ve actually been practising, and how it&apos;s going.</span>
              </p>
              {data.skills.map((s) => (
                <div key={s.skill} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2 text-sm">
                  <span className="min-w-0 flex-1 truncate text-gray-200">{s.skill}</span>
                  <div className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${s.accuracy}%`,
                        background: s.accuracy >= 80 ? "#34d399" : s.accuracy >= 55 ? "#fbbf24" : "#f87171",
                      }}
                    />
                  </div>
                  <span className="w-24 shrink-0 text-right text-xs text-gray-400">
                    {s.correct}/{s.attempts} right
                  </span>
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </GlassCard>
  );
}
