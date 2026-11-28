"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { curriculumText } from "@/lib/curriculum-text";
import { useMemo, useState } from "react";
import { allLessons, getSubject } from "@/content";
import { checkAnswer, useSetu } from "@/lib/store";
import { pickedSubjectId, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { useSubjectName } from "@/lib/use-subject-name";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { criteriaFor, criterionForQuestion, practiceFrameFor } from "@/lib/curriculum";
import { renderInline } from "@/lib/rich";
import { PrintableSheet } from "@/components/printable";
import { GlassCard } from "@/components/ui";
import { RefreshIcon, SubjectIcon } from "@/components/icons";
import type { Question, SubjectId } from "@/lib/types";

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const LETTERS = ["A", "B", "C", "D", "E"];

export default function WorksheetsPage() {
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
  const [count, setCount] = useState(10);
  const [withAnswers, setWithAnswers] = useState(false);
  const [mode, setMode] = useState<"worksheet" | "quiz">("worksheet");
  const [seed, setSeed] = useState(0);

  const subject = getSubject(subjectId)!;
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const pool = useMemo(
    () =>
      allLessons(subject)
        .filter(({ unit }) => unitVisible(unit, band, lang, board))
        .flatMap(({ lesson }) => lesson.questions),
    [subjectId, band, board]
  );

  const paper = useMemo(() => {
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
    picked.sort((a, b) => a.difficulty - b.difficulty);
    return picked;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, count, seed]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <Link href="/library" className="chip hover:bg-white/15">← Library</Link>
        <h1 className="t-h1">Worksheets &amp; papers</h1>
      </div>

      {/* Controls */}
      <GlassCard className="space-y-4 p-5 print:hidden">
        <div className="flex flex-wrap gap-2">
          {visibleSubjects.map((s) => (
            <button
              key={s.id}
              onClick={() => setSubjectId(s.id)}
              className={`chip cursor-pointer ${subjectId === s.id ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
            >
              <SubjectIcon id={s.id} className="h-5 w-5" /> {s.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[10, 15, 20].map((n) => (
            <button
              key={n}
              onClick={() => setCount(n)}
              disabled={pool.length < n}
              className={`chip cursor-pointer ${count === n ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"} ${pool.length < n ? "opacity-40" : ""}`}
            >
              {n} questions
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-white/10" />
          <button onClick={() => setMode("worksheet")} className={`chip cursor-pointer ${mode === "worksheet" ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}>Printable paper</button>
          <button onClick={() => setMode("quiz")} className={`chip cursor-pointer ${mode === "quiz" ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}>Quick quiz</button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => setSeed((s) => s + 1)} className="btn-ghost text-sm"><RefreshIcon className="h-4 w-4" /> New set</button>
          {mode === "worksheet" && (
            <>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-gray-300">
                <input type="checkbox" className="h-5 w-5 accent-[var(--c-royal-500)]" checked={withAnswers} onChange={(e) => setWithAnswers(e.target.checked)} />
                Include answer key
              </label>
              <button onClick={() => window.print()} className="btn-primary ml-auto !px-4 !py-2 text-sm">Print / Save as PDF</button>
            </>
          )}
        </div>
        <p className="text-xs text-gray-500">{cfg.short} {curriculumText(t, cfg, "paperName")} generated from the Setu question bank — not an official past paper.</p>
      </GlassCard>

      {mode === "worksheet" ? (
        <PrintablePaper subject={subjectNameOf(subject.id, subject.name)} subjectId={subjectId} cfg={cfg} questions={paper} withAnswers={withAnswers} />
      ) : (
        <QuickQuiz questions={paper} />
      )}
    </div>
  );
}

function PrintablePaper({
  subject,
  subjectId,
  cfg,
  questions,
  withAnswers,
}: {
  subject: string;
  subjectId: SubjectId;
  cfg: ReturnType<typeof practiceFrameFor>;
  questions: Question[];
  withAnswers: boolean;
}) {
  const t = useT();
  const criteria = criteriaFor(cfg, subjectId);
  return (
    <PrintableSheet
      title={`${cfg.short} ${curriculumText(t, cfg, "paperName")} · ${subject}`}
      subtitle={`${cfg.name} · marked in ${curriculumText(t, cfg, "gradeLabel")} (${cfg.gradeScale})`}
      meta={
        <div className="space-y-1.5 text-right">
          <div>Name: ______________________</div>
          <div>Date: ______________</div>
        </div>
      }
    >
      {criteria && (
        <div className="mb-4 text-xs text-gray-500 print:text-black">
          <span className="font-semibold">{curriculumText(t, cfg, "criteriaLabel")}:</span>{" "}
          {criteria.map((c) => `${c.code} ${c.name}`).join(" · ")}
          {cfg.id === "ib" && (
            <span className="mt-1 block">
              {t("criteria.tagsEstimated", "Criterion tags are estimated from each question's type and difficulty — not an official criterion mark.")}
            </span>
          )}
        </div>
      )}
      <ol className="space-y-5">
        {questions.map((q, i) => {
          const crit = criterionForQuestion(cfg, subjectId, q);
          return (
          <li key={`${i}-${q.id}`} className="text-sm text-gray-200 print:text-black">
            <div className="font-medium">
              {i + 1}. {renderInline(q.prompt)}
              {crit && <span className="ml-2 rounded bg-royal-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-royal-200 print:bg-transparent print:text-black">[{crit.code}]</span>}
            </div>
            {q.type === "mcq" ? (
              <div className="mt-1.5 grid gap-1 pl-4 sm:grid-cols-2">
                {q.choices?.map((c, ci) => (
                  <div key={c}>{LETTERS[ci]}) {c}</div>
                ))}
              </div>
            ) : (
              <div className="mt-2 h-8 rounded border border-dashed border-gray-400/40" />
            )}
          </li>
          );
        })}
      </ol>
      {withAnswers && (
        <div className="mt-6 border-t border-white/10 pt-3">
          <div className="mb-2 text-sm font-semibold text-royal-300 print:text-black">Answer key</div>
          <div className="grid gap-1 text-xs text-gray-400 print:text-black sm:grid-cols-2">
            {questions.map((q, i) => (
              <div key={`${i}-${q.id}`}>{i + 1}. {q.answer}</div>
            ))}
          </div>
        </div>
      )}
    </PrintableSheet>
  );
}

function QuickQuiz({ questions }: { questions: Question[] }) {
  const quiz = questions.slice(0, 5);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = quiz.filter((q, i) => (answers[i] ?? "") && checkAnswer(q, answers[i])).length;

  if (quiz.length === 0) return <GlassCard className="p-6 text-sm text-gray-400">Not enough questions.</GlassCard>;

  return (
    <div className="space-y-4">
      {quiz.map((q, i) => {
        const given = answers[i] ?? "";
        const ok = submitted && given && checkAnswer(q, given);
        return (
          <GlassCard key={`${i}-${q.id}`} className={`p-5 ${submitted ? (ok ? "border-mint-400/30" : "border-coral-400/30") : ""}`}>
            <div className="text-sm font-medium text-white">{i + 1}. {renderInline(q.prompt)}</div>
            {q.type === "mcq" ? (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.choices?.map((c) => (
                  <button
                    key={c}
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: c }))}
                    className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                      submitted && c === q.answer
                        ? "border-mint-400 bg-mint-400/15 text-white"
                        : given === c
                          ? "border-royal-400 bg-royal-500/20 text-white"
                          : "border-white/10 bg-white/5 text-gray-300 hover:border-white/25"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            ) : (
              <input
                value={given}
                disabled={submitted}
                onChange={(e) => setAnswers((a) => ({ ...a, [i]: e.target.value }))}
                placeholder="Your answer…"
                className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white focus:border-royal-400 focus:outline-none"
              />
            )}
            {submitted && !ok && <div className="mt-2 text-xs text-mint-300">Answer: {q.answer}</div>}
          </GlassCard>
        );
      })}
      {!submitted ? (
        <button onClick={() => setSubmitted(true)} className="btn-primary w-full">Check my answers</button>
      ) : (
        <GlassCard className="flex items-center justify-between p-5">
          <div className="text-lg font-bold text-white">{score} / {quiz.length} correct</div>
          <button onClick={() => { setAnswers({}); setSubmitted(false); }} className="btn-ghost">Try another set</button>
        </GlassCard>
      )}
    </div>
  );
}
