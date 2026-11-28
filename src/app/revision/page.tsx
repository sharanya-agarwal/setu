"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { findQuestion, getLesson, getSubject } from "@/content";
import { useSubjectName } from "@/lib/use-subject-name";
import { SubjectIcon, TrophyIcon, SparkIcon, ActivityIcon, ClockIcon } from "@/components/icons";
import { checkAnswer, useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { useNow } from "@/lib/use-now";
import { renderRich } from "@/lib/rich";
import { Bar, EmptyState, GlassCard, ProgressRing, SectionTitle, masteryColor } from "@/components/ui";
import type { Question, ReviewItem } from "@/lib/types";
import { shuffledChoices } from "@/lib/shuffle";

interface SessionItem {
  item: ReviewItem;
  question: Question;
  /** A flashcard: turned over and self-graded, not typed. */
  card?: { pack: { id: string; subjectId: string; title: string } };
}

/** Extra review items from outside the shipped content, keyed by review key (none in this build). */
type PackItems = Map<string, Omit<SessionItem, "item">>;

/** `now` of 0 means the clock is not known yet (pre-mount) — say nothing rather than
 *  guessing, because a wrong "due now" is worse than a blank for one frame. */
function dueLabel(due: number, now: number): string {
  if (!now) return "";
  const days = Math.ceil((due - now) / 86400000);
  if (days <= 0) return "due now";
  return `due in ${days} day${days === 1 ? "" : "s"}`;
}

export default function RevisionPage() {
  const { ready } = useSetu();
  // The session snapshot below must only ever be captured from hydrated state.
  if (!ready) return null;
  return <RevisionSession packItems={new Map()} />;
}

function RevisionSession({ packItems }: { packItems: PackItems }) {
  const { state, dueReviews, recordAnswer, update } = useSetu();
  const subjectNameOf = useSubjectName();
  const t = useT();

  // Snapshot the due queue ONCE on first render — recordAnswer mutates the review
  // queue as we go, and we don't want the session reshuffling under the student.
  const [session] = useState<SessionItem[]>(() =>
    [...dueReviews]
      .sort((a, b) => a.due - b.due)
      .map((item): SessionItem | undefined => {
        const fromPack = packItems.get(item.key);
        if (fromPack) return { item, ...fromPack };
        const question = findQuestion(item.subjectId, item.lessonId, item.questionId);
        return question ? { item, question } : undefined;
      })
      .filter((s): s is SessionItem => s !== undefined)
  );
  const [turned, setTurned] = useState(false);

  const [index, setIndex] = useState(0);
  const [given, setGiven] = useState("");
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState<null | { correct: boolean; xp: number }>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [xpToast, setXpToast] = useState<number | null>(null);

  // Post-mount only: Date.now() during render disagrees with the prerendered HTML.
  const now = useNow();
  const current: SessionItem | undefined = session[index];
  const finished = session.length > 0 && index >= session.length;
  const correctCount = results.filter(Boolean).length;

  // Lessons Setu recommends revising, from unit tests the student hasn't passed yet.
  const reviseLessons = (() => {
    const out: { subjectId: string; lessonId: string; title: string; subjectName: string }[] = [];
    const seen = new Set<string>();
    for (const [key, result] of Object.entries(state.unitTests ?? {})) {
      if (result.passed) continue;
      const subjectId = key.split("/")[0];
      for (const lessonId of result.reviseLessonIds) {
        const uniq = `${subjectId}/${lessonId}`;
        if (seen.has(uniq)) continue;
        seen.add(uniq);
        const found = getLesson(subjectId, lessonId);
        if (found) out.push({ subjectId, lessonId, title: found.lesson.title, subjectName: subjectNameOf(subjectId, found.subject.name) });
      }
    }
    return out;
  })();

  function submit() {
    if (!current || feedback) return;
    const correct = checkAnswer(current.question, given);
    const xp = recordAnswer({
      subjectId: current.item.subjectId,
      lessonId: current.item.lessonId,
      question: current.question,
      correct,
      given: given || "(blank)",
      hintsUsed: hintsShown,
    });
    setFeedback({ correct, xp });
    setResults((r) => [...r, correct]);
    setXpToast(xp);
    setTimeout(() => setXpToast(null), 1400);
  }

  /**
   * A self-graded flashcard: the student says whether they knew it. Nothing
   * checks a self-graded card, so it earns no XP (earned progress only); it only moves
   * the card along its review schedule.
   */
  function gradeCard(knew: boolean) {
    if (!current?.card || feedback) return;
    const pack = current.card.pack;
    void pack;
    setFeedback({ correct: knew, xp: 0 });
    setResults((r) => [...r, knew]);
  }

  function next() {
    setFeedback(null);
    setGiven("");
    setHintsShown(0);
    setTurned(false);
    setIndex((i) => i + 1);
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <h1 className="t-h1">{t("page.revision", "Revision Hub")}</h1>
        <p className="t-body mt-2.5 max-w-2xl">
          {t("revision.subtitle", "Spaced repetition brings each question back just before you'd forget it.")}
        </p>
      </motion.div>

      {/* ---------- Nothing due: all caught up + upcoming queue ---------- */}
      {session.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="space-y-6"
        >
          <EmptyState
            title={t("rev.allCaughtUp", "All caught up!")}
            body={t(
              "revision.nothingDueBody",
              "No reviews are due right now. Keep practising lessons — questions you miss will come back here at just the right moment."
            )}
            action={
              <Link href="/subjects" className="btn-primary">
                {t("revision.exploreSubjects", "Explore subjects")}
              </Link>
            }
          />

          {reviseLessons.length > 0 && (
            <div className="space-y-3">
              <SectionTitle>{t("rev.lessonsToRevise", "Lessons to revise")}</SectionTitle>
              <p className="-mt-1 text-sm text-gray-400">
                {t(
                  "revision.reviseHelp",
                  "From unit tests you haven't passed yet — revise these, then retake the test."
                )}
              </p>
              <div className="space-y-2">
                {reviseLessons.map((l) => (
                  <Link
                    key={`${l.subjectId}/${l.lessonId}`}
                    href={`/learn/${l.subjectId}/${l.lessonId}`}
                    className="flex items-center gap-3 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 hover:bg-gold-400/15"
                  >
                    <SubjectIcon id={l.subjectId} className="h-5 w-5 shrink-0 text-gold-300" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-gold-100">{l.title}</div>
                      <div className="text-xs text-gray-500">{l.subjectName}</div>
                    </div>
                    <span className="chip text-gold-300">{t("revision.revise", "Revise")} →</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {state.reviewQueue.length > 0 && (
            <div className="space-y-3">
              <SectionTitle>{t("rev.upcoming", "Upcoming reviews")}</SectionTitle>
              <GlassCard className="space-y-2 p-4">
                {[...state.reviewQueue]
                  .sort((a, b) => a.due - b.due)
                  .slice(0, 5)
                  .map((r) => {
                    const subject = getSubject(r.subjectId);
                    return (
                      <div key={r.key} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
                        <SubjectIcon id={r.subjectId} className="h-5 w-5 text-gray-400" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium text-white">{r.skill}</div>
                          <div className="text-xs text-gray-500">{subjectNameOf(r.subjectId, subject?.name)}</div>
                        </div>
                        <span className="chip inline-flex items-center gap-1.5 text-gray-300">
                          <ClockIcon className="h-3.5 w-3.5" /> {dueLabel(r.due, now)}
                        </span>
                      </div>
                    );
                  })}
              </GlassCard>
            </div>
          )}
        </motion.div>
      )}

      {/* ---------- Review player ---------- */}
      {current && !finished && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Bar value={(index + (feedback ? 1 : 0)) / session.length} className="flex-1" />
            <span className="whitespace-nowrap text-xs text-gray-400">
              {session.length - index - (feedback ? 1 : 0)} {t("revision.toGo", "to go")}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.item.key}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className={`p-6 ${feedback ? (feedback.correct ? "glow-correct" : "shake-wrong") : ""}`}>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip">
                      <SubjectIcon id={current.item.subjectId} className="mr-1 inline h-4 w-4" />{" "}
                      {subjectNameOf(current.item.subjectId, getSubject(current.item.subjectId)?.name)}
                    </span>
                    <span className="chip">{current.question.skill}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {"●".repeat(current.question.difficulty)}
                    {"○".repeat(3 - current.question.difficulty)}
                  </span>
                </div>

                <div className="py-3 text-lg font-medium leading-relaxed text-white">
                  {renderRich(current.question.prompt)}
                </div>

                {/* Answer input (a flashcard is turned over instead) */}
                {current.card ? (
                  turned || feedback ? (
                    <div className="glass-sunken px-4 py-3">
                      <div className="t-label mb-1">{t("notes.back", "Answer")}</div>
                      <div className="text-[1rem] leading-relaxed text-gray-300">{renderRich(current.question.answer)}</div>
                    </div>
                  ) : (
                    <p className="t-meta">{t("notes.cardRecall", "Say the answer to yourself, then turn the card over.")}</p>
                  )
                ) : current.question.type === "mcq" ? (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {shuffledChoices(current.question)?.map((c) => {
                      const isPicked = given === c;
                      const isAnswer = feedback && c === current.question.answer;
                      const isWrongPick = feedback && isPicked && !feedback.correct;
                      return (
                        <button
                          key={c}
                          disabled={!!feedback}
                          onClick={() => setGiven(c)}
                          className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                            isAnswer
                              ? "border-mint-400 bg-mint-400/15 text-white"
                              : isWrongPick
                                ? "border-coral-400 bg-coral-400/15 text-white"
                                : isPicked
                                  ? "border-royal-400 bg-royal-500/20 text-white"
                                  : "border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:bg-white/10"
                          }`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <input
                    value={given}
                    disabled={!!feedback}
                    onChange={(e) => setGiven(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (feedback ? next() : submit())}
                    placeholder={
                      current.question.type === "numeric"
                        ? t("revision.enterNumber", "Enter a number…")
                        : t("revision.typeAnswer", "Type your answer…")
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
                  />
                )}

                {/* Hint ladder */}
                {!feedback && !current.card && (
                  <div className="mt-4 space-y-2">
                    {current.question.hints.slice(0, hintsShown).map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl border border-gold-400/25 bg-gold-400/10 px-4 py-2.5 text-sm text-gold-300"
                      >
                        <span className="font-semibold">
                          {t("revision.hint", "Hint")} {i + 1}:
                        </span>{" "}
                        {h}
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Feedback */}
                {feedback && current.card && (
                  <div
                    className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold ${
                      feedback.correct ? "border-mint-400/40 bg-mint-400/10 text-mint-300" : "border-coral-400/40 bg-coral-400/10 text-coral-300"
                    }`}
                  >
                    {feedback.correct
                      ? t("revision.remembered", "Remembered it! This one moves further down the schedule.")
                      : t("revision.notThisTime", "Not this time — it'll come back tomorrow so it sticks.")}
                  </div>
                )}
                {feedback && !current.card && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3">
                    <div
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
                        feedback.correct
                          ? "border-mint-400/40 bg-mint-400/10 text-mint-300"
                          : "border-coral-400/40 bg-coral-400/10 text-coral-300"
                      }`}
                    >
                      {feedback.correct
                        ? t("revision.remembered", "Remembered it! This one moves further down the schedule.")
                        : t("revision.notThisTime", "Not this time — it'll come back tomorrow so it sticks.")}
                    </div>
                    <div className="rounded-xl bg-white/5 px-4 py-3 text-sm text-gray-300">
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        {feedback.correct ? (
                          t("revision.whyItWorks", "Why it works")
                        ) : (
                          <>
                            {t("revision.theAnswerIs", "The answer is")}{" "}
                            <span className="text-white">{current.question.answer}</span>{" "}
                            {t("revision.heresWhy", "— here's why")}
                          </>
                        )}
                      </div>
                      {renderRich(current.question.explanation)}
                      {!feedback.correct && current.question.misconception && (
                        <div className="mt-2 text-xs text-amber-300/90">
                          {t("revision.commonTrap", "Common trap:")} {current.question.misconception}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="mt-5 flex items-center gap-3">
                  {!feedback && current.card ? (
                    turned ? (
                      <>
                        <button onClick={() => gradeCard(false)} className="btn-ghost min-h-11 flex-1">
                          {t("notes.notYet", "Not yet")}
                        </button>
                        <button onClick={() => gradeCard(true)} className="btn-primary min-h-11 flex-1">
                          {t("notes.knewIt", "I knew it")}
                        </button>
                      </>
                    ) : (
                      <button onClick={() => setTurned(true)} className="btn-primary min-h-11 flex-1">
                        {t("notes.showAnswer", "Show answer")}
                      </button>
                    )
                  ) : !feedback ? (
                    <>
                      <button onClick={submit} disabled={!given} className="btn-primary flex-1">
                        {t("revision.checkAnswer", "Check answer")}
                      </button>
                      <button
                        onClick={() => setHintsShown((h) => Math.min(3, h + 1))}
                        disabled={hintsShown >= 3}
                        className="btn-ghost"
                      >
                        {t("revision.hint", "Hint")}{" "}
                        {hintsShown > 0 ? `(${3 - hintsShown} ${t("revision.left", "left")})` : ""}
                      </button>
                    </>
                  ) : (
                    <button onClick={next} className="btn-primary flex-1">
                      {index + 1 >= session.length
                        ? t("revision.finishReview", "Finish review")
                        : t("revision.nextQuestion", "Next question")}{" "}
                      →
                    </button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* ---------- Session summary ---------- */}
      {finished && (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          <GlassCard className="flex flex-col items-center gap-4 p-10 text-center">
            <div>{correctCount === session.length ? <TrophyIcon className="mx-auto h-12 w-12 text-gold-300" /> : correctCount > 0 ? <SparkIcon className="mx-auto h-12 w-12 text-royal-300" /> : <ActivityIcon className="mx-auto h-12 w-12 text-mint-300" />}</div>
            <div className="text-2xl font-bold text-white">
              {t("revision.sessionComplete", "Review session complete")}
            </div>
            <ProgressRing
              value={(correctCount / session.length) * 100}
              size={110}
              stroke={9}
              color={masteryColor((correctCount / session.length) * 100)}
              label={
                <span className="text-lg font-bold">
                  {correctCount}/{session.length}
                </span>
              }
            />
            <p className="max-w-md text-sm text-gray-400">
              You got <span className="font-semibold text-white">{correctCount}</span> of{" "}
              <span className="font-semibold text-white">{session.length}</span> correct.{" "}
              {correctCount === session.length
                ? t("revision.allCorrectNote", "Everything you remembered moves to a longer interval — great retention.")
                : t(
                    "revision.someWrongNote",
                    "The ones you missed are rescheduled for tomorrow, so they'll stick next time."
                  )}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn-primary">
                {t("revision.backToDashboard", "Back to dashboard")}
              </Link>
              <Link href="/mistakes" className="btn-ghost">
                {t("revision.openMistakeNotebook", "Open Mistake Notebook")}
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* XP toast */}
      <AnimatePresence>
        {xpToast !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-gradient-to-r from-royal-500 to-electric-500 px-5 py-2 text-sm font-bold on-accent shadow-xl md:bottom-10"
          >
            +{xpToast} XP
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
