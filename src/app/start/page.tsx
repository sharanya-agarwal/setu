"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { allLessons } from "@/content";
import { checkAnswer, useSetu } from "@/lib/store";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { nextLessonInSequence } from "@/lib/unit-sequence";
import { orderByAdaptive } from "@/lib/adaptive";
import { renderRich } from "@/lib/rich";
import { GlassCard } from "@/components/ui";
import { BoltIcon, CheckCircleIcon, FlameIcon, SubjectIcon, TargetIcon } from "@/components/icons";
import type { Lesson, Question, Subject } from "@/lib/types";
import { shuffledChoices } from "@/lib/shuffle";

/**
 * Guided first run. A brand-new account used to land on the full dashboard and bounce,
 * so this replaces that with ONE quick win: pick a subject, answer three questions,
 * see the XP and streak land. Runs once — `firstRunAt` marks it done.
 */

const QUESTION_COUNT = 3;

export default function StartPage() {
  const router = useRouter();
  const { state, update, recordAnswer } = useSetu();

  const [step, setStep] = useState<"welcome" | "pick" | "quiz" | "done">("welcome");
  const [subject, setSubject] = useState<Subject | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [given, setGiven] = useState("");
  const [feedback, setFeedback] = useState<null | { correct: boolean }>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [hint, setHint] = useState(false);
  const [school, setSchool] = useState(state.personalization?.schoolName ?? "");
  const [schoolSaved, setSchoolSaved] = useState(false);

  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const subjects = useMemo(
    () => subjectsFor(state.personalization, state.grade, usedSubjectIds(state)),
    // usedSubjectIds reads only lessonProgress, skillStats and examHistory.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.personalization, state.grade, state.lessonProgress, state.skillStats, state.examHistory]
  );

  /** Three subjects worth starting with — ones that actually have lessons for this grade. */
  const options = useMemo(
    () =>
      subjects
        .filter((s) => allLessons(s).some(({ unit }) => unitVisible(unit, band, lang, board)))
        .slice(0, 6),
    [subjects, band, board]
  );

  function choose(s: Subject) {
    // The top of the student's own unit order (unit-sequence.ts), so the first win is
    // the lesson the subject page will also say to start with.
    const first = nextLessonInSequence(s, state) ?? allLessons(s).find(({ unit }) => unitVisible(unit, band, lang, board));
    if (!first) return;
    setSubject(s);
    setLesson(first.lesson);
    setQuestions(orderByAdaptive(first.lesson.questions, state).slice(0, QUESTION_COUNT));
    setStep("quiz");
  }

  function saveSchool() {
    const name = school.trim();
    if (!name) return;
    update((s) => ({ ...s, personalization: { ...s.personalization, schoolName: name } }));
    setSchoolSaved(true);
  }

  function finishAndGo(href: string) {
    const name = school.trim();
    // Fold the school in here too — someone can type it and hit "Finish" without
    // pressing Save, and losing it to a missed click would be silly.
    update((s) => ({
      ...s,
      firstRunAt: Date.now(),
      personalization: name ? { ...s.personalization, schoolName: name } : s.personalization,
    }));
    router.push(href);
  }

  const q: Question | undefined = questions[qIndex];
  const correctCount = results.filter(Boolean).length;

  function submit() {
    if (!q || feedback || !subject || !lesson) return;
    const correct = checkAnswer(q, given);
    recordAnswer({
      subjectId: subject.id,
      lessonId: lesson.id,
      question: q,
      correct,
      given: given || "(blank)",
      hintsUsed: hint ? 1 : 0,
    });
    setResults((r) => [...r, correct]);
    setFeedback({ correct });
  }

  function next() {
    setFeedback(null);
    setGiven("");
    setHint(false);
    if (qIndex + 1 >= questions.length) {
      update((s) => ({ ...s, firstRunAt: Date.now() }));
      setStep("done");
    } else setQIndex((i) => i + 1);
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center">
      <AnimatePresence mode="wait">
        {/* ---------- welcome ---------- */}
        {step === "welcome" && (
          <motion.div key="w" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
            <GlassCard className="space-y-5 p-8 text-center">
              <TargetIcon className="mx-auto h-10 w-10 text-royal-300" />
              <div>
                <h1 className="t-h1">
                  Welcome{state.name ? `, ${state.name}` : ""}.
                </h1>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
                  Let&apos;s not start with a tour. Answer three questions — about two minutes — and Setu will already
                  know where to pitch things for you.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <button onClick={() => setStep("pick")} className="btn-primary px-8 py-3 text-base">
                  Start my first three
                </button>
                <button onClick={() => finishAndGo("/")} className="min-h-11 px-3 text-xs text-gray-500 hover:text-gray-300">
                  Skip for now
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* ---------- pick a subject ---------- */}
        {step === "pick" && (
          <motion.div key="p" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
            <GlassCard className="space-y-4 p-8">
              <div className="text-center">
                <h2 className="t-h2">What shall we start with?</h2>
                <p className="mt-1 text-sm text-gray-400">Pick anything — you can do the rest later.</p>
              </div>
              {options.length === 0 ? (
                <p className="text-center text-sm text-gray-400">
                  Your grade&apos;s lessons are still being written.{" "}
                  <button onClick={() => finishAndGo("/")} className="text-electric-400 hover:underline">
                    Go to the dashboard
                  </button>
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {options.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => choose(s)}
                      className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-royal-400 hover:bg-royal-500/10"
                    >
                      <span style={{ color: s.accent }}>
                        <SubjectIcon id={s.id} className="h-6 w-6" />
                      </span>
                      <span className="text-sm font-medium text-gray-100">{s.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </GlassCard>
          </motion.div>
        )}

        {/* ---------- three questions ---------- */}
        {step === "quiz" && q && (
          <motion.div key={`q${qIndex}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GlassCard className={`p-6 ${feedback ? (feedback.correct ? "glow-correct" : "shake-wrong") : ""}`}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Question {qIndex + 1} of {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-6 rounded-full ${
                        i < results.length ? (results[i] ? "bg-mint-400" : "bg-coral-400") : i === qIndex ? "bg-royal-400" : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="py-2 text-lg font-medium leading-relaxed text-white">{renderRich(q.prompt)}</div>

              {q.type === "mcq" ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {shuffledChoices(q)?.map((c) => {
                    const picked = given === c;
                    const isAnswer = feedback && c === q.answer;
                    const wrongPick = feedback && picked && !feedback.correct;
                    return (
                      <button
                        key={c}
                        disabled={!!feedback}
                        onClick={() => setGiven(c)}
                        className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
                          isAnswer
                            ? "border-mint-400 bg-mint-400/15 text-white"
                            : wrongPick
                              ? "border-coral-400 bg-coral-400/15 text-white"
                              : picked
                                ? "border-royal-400 bg-royal-500/20 text-white"
                                : "border-white/10 bg-white/5 text-gray-300 hover:border-white/25"
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <input
                  autoFocus
                  value={given}
                  disabled={!!feedback}
                  onChange={(e) => setGiven(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (feedback ? next() : given.trim() && submit())}
                  placeholder={q.type === "numeric" ? "Enter a number…" : "Type your answer…"}
                  className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
                />
              )}

              {hint && !feedback && q.hints[0] && (
                <div className="mt-3 rounded-lg border border-gold-400/25 bg-gold-400/10 px-4 py-2.5 text-sm text-gold-200">
                  {q.hints[0]}
                </div>
              )}

              {feedback && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 space-y-2">
                  <div
                    className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${
                      feedback.correct
                        ? "border-mint-400/40 bg-mint-400/10 text-mint-300"
                        : "border-coral-400/40 bg-coral-400/10 text-coral-300"
                    }`}
                  >
                    {feedback.correct ? "Correct." : `The answer is ${q.answer}.`}
                  </div>
                  {!feedback.correct && (
                    <div className="rounded-lg bg-white/5 px-4 py-3 text-sm text-gray-300">{renderRich(q.explanation)}</div>
                  )}
                </motion.div>
              )}

              <div className="mt-4 flex items-center gap-2">
                {!feedback ? (
                  <>
                    <button onClick={submit} disabled={!given.trim()} className="btn-primary flex-1 disabled:opacity-40">
                      Check
                    </button>
                    {!hint && q.hints[0] && (
                      <button onClick={() => setHint(true)} className="btn-ghost text-sm">
                        Hint
                      </button>
                    )}
                  </>
                ) : (
                  <button onClick={next} className="btn-primary flex-1">
                    {qIndex + 1 >= questions.length ? "See how I did" : "Next"}
                  </button>
                )}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* ---------- the win ---------- */}
        {step === "done" && (
          <motion.div key="d" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <GlassCard className="space-y-5 p-8 text-center">
              <CheckCircleIcon className="mx-auto h-12 w-12 text-mint-300" />
              <div>
                <h2 className="t-h2">
                  {correctCount === questions.length
                    ? "All three. Strong start."
                    : correctCount > 0
                      ? `${correctCount} of ${questions.length} — good start.`
                      : "That's genuinely useful."}
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
                  {correctCount === questions.length
                    ? "Setu will pitch you harder questions from here."
                    : "Everything you missed is already saved — Setu will bring it back when it'll stick best."}
                </p>
              </div>

              <div className="flex justify-center gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <BoltIcon className="mx-auto h-5 w-5 text-gold-300" />
                  <div className="mt-1 text-lg font-bold text-white">{state.xp}</div>
                  <div className="text-[11px] text-gray-500">XP</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <FlameIcon className="mx-auto h-5 w-5 text-amber-400" />
                  <div className="mt-1 text-lg font-bold text-white">{Math.max(1, state.streak)}</div>
                  <div className="text-[11px] text-gray-500">day streak</div>
                </div>
              </div>

              {/* Asked AFTER the win, never before it — this must not stand between a new
                  student and the moment Setu proves itself. Entirely skippable. */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-left">
                <label className="block text-sm text-gray-300">
                  Which school do you go to? <span className="text-gray-500">(optional)</span>
                </label>
                <p className="mt-0.5 text-xs text-gray-500">
                  It helps us match units to what your school actually teaches.
                  {state.personalization?.country ? ` We've got you in ${state.personalization.country}.` : ""}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    value={school}
                    onChange={(e) => {
                      setSchool(e.target.value);
                      setSchoolSaved(false);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && saveSchool()}
                    placeholder="Your school's name"
                    className="min-w-[180px] flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
                  />
                  <button
                    onClick={saveSchool}
                    disabled={!school.trim() || schoolSaved}
                    className="btn-ghost !px-4 !py-2 text-xs disabled:opacity-40"
                  >
                    {schoolSaved ? "Saved" : "Save"}
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2">
                {subject && lesson ? (
                  <button onClick={() => finishAndGo(`/learn/${subject.id}/${lesson.id}`)} className="btn-primary px-8 py-3">
                    Finish this lesson
                  </button>
                ) : (
                  <button onClick={() => finishAndGo("/")} className="btn-primary px-8 py-3">
                    Go to my dashboard
                  </button>
                )}
                <button onClick={() => finishAndGo("/")} className="min-h-11 px-3 text-xs text-gray-500 hover:text-gray-300">
                  Explore on my own
                </button>
              </div>

            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
