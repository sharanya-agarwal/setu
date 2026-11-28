"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getLesson } from "@/content";
import { checkAnswer, useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { curriculumText } from "@/lib/curriculum-text";
import { useTutorContext } from "@/lib/tutor-context";
import { renderRich } from "@/lib/rich";
import { LessonNarrator } from "@/components/lesson-narrator";
import { ChunkedText, ReadAloudQuestion } from "@/components/reading-comfort";
import { wasReadAloud } from "@/lib/reading-comfort";
import { unitGate } from "@/lib/unit-sequence";
import {
  BoltIcon,
  BookIcon,
  CheckIcon,
  ChevronDownIcon,
  FileIcon,
  LightbulbIcon,
  LockIcon,
  SparkIcon,
  SpeakerIcon,
  TargetIcon,
} from "@/components/icons";
import { EmptyState, GlassCard, masteryColor } from "@/components/ui";
import { ActionBar, ChoiceButton, DifficultyMarks, FeedbackLine, FillOnce, FocusTopBar, SubjectPhoto } from "@/components/learn-chrome";
import { ibLevelForPct, type Question } from "@/lib/types";
import { criteriaFor, curriculumFor, gradeDisplay, practiceFrameFor } from "@/lib/curriculum";
import { useSubjectName } from "@/lib/use-subject-name";
import { subjectFraming } from "@/lib/ib";
import { difficultyLabel, learnerAge, orderByAdaptive } from "@/lib/adaptive";
import { bandForGrade } from "@/lib/syllabus";
import { gradeNumberFrom } from "@/lib/curricula";
import { shuffledChoices } from "@/lib/shuffle";
import { localizeLesson, localizeQuestionFor, localizeUnit, skillLabel, type LocalizedQuestion } from "@/lib/localize";
import { useHiPack } from "@/lib/use-hi-pack";
import { BothLanguagesView } from "@/components/word-bridge/both-languages";
import { useWbT } from "@/lib/word-bridge-i18n";
import { OfflineBar } from "@/components/offline-bar";
import { LessonPlayer } from "@/components/lesson-player/lesson-player";
import { useLessonChecks } from "@/components/lesson-player/storage";
import { SECTION_META } from "@/components/lesson-player/section-meta";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function LessonPage() {
  const params = useParams<{ subject: string; lesson: string }>();
  // getLesson builds a fresh object every call, so memoise it — everything below
  // keys off its identity.
  const source = useMemo(() => getLesson(params.subject, params.lesson), [params.subject, params.lesson]);

  /*
   * Hindi lesson content, when the student reads in Hindi and this subject has
   * been translated. localizeLesson swaps in prose only — the question `answer`,
   * `skill` and `id` stay English, because those are what marking and mastery
   * are keyed on. See src/lib/localize.ts.
   */
  const hiPack = useHiPack(source?.subject.id);
  const found = useMemo(
    () =>
      source
        ? { ...source, unit: localizeUnit(source.unit, hiPack), lesson: localizeLesson(source.lesson, hiPack) }
        : undefined,
    [source, hiPack]
  );
  const { state, recordAnswer, completeLesson, markLessonStarted, user } = useSetu();
  const wb = useWbT();
  /** Both-languages view (word bridge): Hindi and English side by side, key words tappable. */
  const [bothLangs, setBothLangs] = useState(false);
  const t = useT();
  const subjectNameOf = useSubjectName();
  const { setInfo, reset } = useTutorContext();

  const [stage, setStage] = useState<"learn" | "practice" | "done">("learn");
  const [qIndex, setQIndex] = useState(0);
  const [given, setGiven] = useState("");
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState<null | { correct: boolean; xp: number }>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [xpToast, setXpToast] = useState<number | null>(null);
  const [narratedSection, setNarratedSection] = useState<number | null>(null);
  const [extra, setExtra] = useState<Question[] | null>(null);
  /** Which lesson each bonus-round question came from (see qLessonId below). */
  const extraLessonRef = useRef(new Map<Question, string>());
  const completedRef = useRef(false);
  /** Was this lesson already done when the page opened? The lesson-complete bar fills from there. */
  const [wasDone] = useState(() => !!state.lessonProgress[params.lesson]?.completed);

  /*
   * Interactive lesson: when this lesson has been converted (src/content/checks),
   * the learn stage is the one-card-at-a-time player. Otherwise — and whenever the
   * student asks for the full text — it is the classic page below, unchanged.
   */
  const lessonChecks = useLessonChecks(source?.subject.id, source?.lesson.id);
  const [textMode, setTextMode] = useState(false);
  const interactive = lessonChecks.status !== "none" && !textMode && !bothLangs;

  // Adaptive: pitch the practice set to the learner's age + how they're doing.
  const questions = useMemo(
    () => (source ? orderByAdaptive(shuffle(source.lesson.questions), state) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [params.subject, params.lesson]
  );

  // Keep the floating Setu Tutor aware of what the student is working on.
  useEffect(() => {
    if (!found) return;
    setInfo({
      subject: subjectNameOf(found.subject.id, found.subject.name),
      lessonTitle: found.lesson.title,
      question: stage === "practice" ? ((extra ?? questions)[qIndex] ?? null) : null,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.subject, params.lesson, stage, qIndex]);
  useEffect(
    () => () => reset(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  if (!found) {
    return (
      <div className="mx-auto max-w-[480px] pt-10">
        <EmptyState
          title="Lesson not found"
          body="We couldn't find that lesson. Head back to your subjects to keep going."
          action={
            <Link href="/subjects" className="btn-primary">
              Back to subjects
            </Link>
          }
        />
      </div>
    );
  }

  const { subject, unit, lesson } = found;
  // The library stores IB names ("Individuals & Societies"); show the student's board's name.
  const subjectLabel = subjectNameOf(subject.id, subject.name);
  // Focus-mode chrome (learn-chrome.tsx): the (x) goes back to the subject page.
  const exitHref = `/subjects/${subject.id}`;
  const exitLabel = t("lesson.closeAria", "Close the lesson, back to {subject}").replace("{subject}", subjectLabel);
  const barContext = `${subjectLabel}, ${unit.title}`;

  // Lock state comes from the same helper the subject page uses (unit-sequence.ts):
  // the student's OWN unit order, so a unit they moved to the top is open here too.
  // The two screens disagreeing is how a unit ends up locked on one and open on the other.
  const gate = unitGate(subject, state, unit.id);
  // The grade band still picks the lesson's framing and difficulty further down.
  const gradeNum = gradeNumberFrom(state.grade) ?? (state.personalization?.age ? state.personalization.age - 5 : 8);
  const studentBand = bandForGrade(Math.min(12, Math.max(1, gradeNum)));
  // Mandatory test gate: pass the units above this one, in the student's order, first.
  const gateBlockedBy = gate.gateLocked ? (gate.blockedBy?.title ?? null) : null;
  if (gateBlockedBy) {
    const [gateBefore, gateAfter = ""] = t(
      "lesson.gateBody",
      "{unit} comes before this unit in your order. Pass its unit test to unlock this one — if you missed a few, revise those lessons and retake it."
    ).split("{unit}");
    return (
      <>
        <FocusTopBar exitHref={exitHref} exitLabel={exitLabel} context={barContext} title={lesson.title} />
        <div className="mx-auto max-w-[480px] pt-8">
          <GlassCard className="flex flex-col items-center gap-3 p-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--c-sunken)] text-gray-400">
              <LockIcon className="h-5 w-5" />
            </span>
            <h2 className="t-h2">{t("lesson.gateTitle", "Finish the unit before this one first")}</h2>
            <p className="t-body">
              {gateBefore}
              <span className="font-medium text-white">{gateBlockedBy}</span>
              {gateAfter}
            </p>
            <p className="t-meta">
              {t("subject.gateReorderHint", "If your school teaches this unit first, use Customise units to move it to the top.")}
            </p>
            <Link href={exitHref} className="btn-primary mt-2">
              Back to {subjectLabel}
            </Link>
          </GlassCard>
        </div>
      </>
    );
  }


  // The set currently being practised: the lesson's own questions, or an "extra practice" round.
  const activeQuestions = extra ?? questions;
  const qSource: Question | undefined = activeQuestions[qIndex];
  // The lesson that OWNS the current question. A bonus round pulls from sibling lessons,
  // and AI-written lessons all number their questions q1..q8 — so filing a sibling's "q3"
  // under this lesson would point the review queue (and the Hindi pack) at this lesson's
  // own, different "q3".
  const qLessonId = (qSource && extraLessonRef.current.get(qSource)) ?? source?.lesson.id ?? "";
  // Plain computation, not a hook: this runs after the early returns above, and a
  // hook here would change the hook count between a locked render and a full one
  // ("Rendered more hooks than during the previous render"). It is a cheap object spread.
  const q: LocalizedQuestion | undefined =
    qSource && source ? localizeQuestionFor(qSource, qLessonId, hiPack) : undefined;
  const correctCount = results.filter(Boolean).length;
  const score = results.length ? Math.round((correctCount / results.length) * 100) : 0;

  /** Start a bonus round of more questions on the same skills (from sibling lessons in this unit). */
  function practiceMore() {
    const lessonSkills = new Set(lesson.questions.map((x) => x.skill));
    const owner = new Map<Question, string>();
    const siblings = unit.lessons
      .filter((l) => l.id !== lesson.id)
      .flatMap((l) => l.questions.map((x) => (owner.set(x, l.id), x)))
      .filter((x) => lessonSkills.has(x.skill));
    const poolQs = siblings.length ? siblings : lesson.questions;
    const more = orderByAdaptive(shuffle(poolQs), state).slice(0, Math.min(6, poolQs.length));
    completedRef.current = true; // lesson already counts as complete — bonus round won't change the score
    extraLessonRef.current = owner;
    setExtra(more);
    setResults([]);
    setQIndex(0);
    setFeedback(null);
    setGiven("");
    setHintsShown(0);
    setStage("practice");
  }

  function submit() {
    if (!q || feedback) return;
    const correct = checkAnswer(q, given);
    const xp = recordAnswer({
      subjectId: subject.id,
      lessonId: qLessonId || lesson.id,
      question: q,
      correct,
      given: given || "(blank)",
      hintsUsed: hintsShown,
      // A plain fact for the teacher-only note; the server keeps it only with parent consent.
      readAloud: user?.role === "student" ? wasReadAloud(`${qLessonId || lesson.id}/${q.id}`) : undefined,
    });
    // Work done here keeps this unit open if the student later reorders units.
    markLessonStarted(lesson.id);
    setFeedback({ correct, xp });
    setResults((r) => [...r, correct]);
    setXpToast(xp);
    setTimeout(() => setXpToast(null), 1400);
  }

  function nextQuestion() {
    setFeedback(null);
    setGiven("");
    setHintsShown(0);
    if (qIndex + 1 >= activeQuestions.length) {
      const finalScore = Math.round((results.filter(Boolean).length / activeQuestions.length) * 100);
      if (!completedRef.current) {
        completedRef.current = true;
        completeLesson(lesson.id, finalScore);
      }
      setStage("done");
    } else {
      setQIndex((i) => i + 1);
    }
  }

  const framingBlock = (() => {
    // The framing line says what the lesson IS, not what we would like it to be:
    // no board is claimed unless the content was written for it.
    const cfg = practiceFrameFor(state.personalization);
    const general = !!cfg.general || cfg.id === "other";
    const crit = general ? null : criteriaFor(cfg, subject.id);
    const framing = cfg.id === "ib" && !general ? subjectFraming(subject.id) : null;
    return (
      <div>
        {/* One flowing line: the text runs on beside the board chip instead of
            dropping a whole line under it on a phone. */}
        <p className="t-meta">
          <span className="chip mr-2 align-middle">{general ? t("learn.generalPractice", "General practice") : cfg.short}</span>
          <span className="align-middle">
            {/* "yet" only for a board whose course is coming; a legacy programme gets the neutral line. */}
            {cfg.general && !cfg.legacy
              ? t("learn.notWrittenForBoard", "Not written for your board yet")
              : general
                ? t("learn.notBoardSpecific", "Not written for any one board")
                : t("learn.mypBeta", "Written with the MYP framework in mind (beta)")}
            {crit && (
              <>
                . {curriculumText(t, cfg, "criteriaLabel")}: {crit.map((c) => c.code).join(", ")}
              </>
            )}
          </span>
        </p>
        {framing && (
          <details className="group mt-1">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[0.8125rem] font-medium text-royal-300 [&::-webkit-details-marker]:hidden">
              Key concept and statement of inquiry
              <span className="transition-transform duration-150 group-open:rotate-180">
                <ChevronDownIcon className="h-4 w-4" />
              </span>
            </summary>
            <dl className="glass-sunken grid gap-3 p-3.5 text-[0.8125rem] sm:grid-cols-2">
              <div>
                <dt className="t-label">Key concept</dt>
                <dd className="mt-0.5 text-gray-300">{framing.keyConcept}</dd>
              </div>
              <div>
                <dt className="t-label">Global context</dt>
                <dd className="mt-0.5 text-gray-300">{framing.globalContext}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="t-label">Statement of inquiry</dt>
                <dd className="mt-0.5 text-gray-300">{framing.statement}</dd>
              </div>
            </dl>
          </details>
        )}
      </div>
    );
  })();

  const adaptiveNote = (
    <p className="t-meta flex items-start justify-center gap-1.5">
      <TargetIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal-300" />
      <span>
        <span className="font-medium text-gray-300">Adaptive: {difficultyLabel(state)}</span>, pitched for age{" "}
        {learnerAge(state)} and your current level.
      </span>
    </p>
  );

  // Lesson complete: where this unit stands now, and where it stood before.
  const unitDoneNow = unit.lessons.filter((l) => state.lessonProgress[l.id]?.completed).length;
  const unitDoneBefore = wasDone || extra ? unitDoneNow : Math.max(0, unitDoneNow - 1);
  const unitTotal = unit.lessons.length;
  const lessonNumber = unit.lessons.findIndex((l) => l.id === lesson.id) + 1;

  return (
    <div className="mx-auto max-w-[680px]">
      {/* Offline: online/offline, queued answers, "Save for offline" (src/lib/offline.ts) */}
      {user?.role === "student" && <OfflineBar title={lesson.title} subjectId={subject.id} lessonId={lesson.id} childId={user.id} />}
      {/* ---------- Interactive lesson: the player brings its own top and bottom bars ---------- */}
      {stage === "learn" && interactive && (
        <>
          {lessonChecks.status === "ready" && lessonChecks.checks && source ? (
            <LessonPlayer
              subjectId={subject.id}
              lessonId={lesson.id}
              checks={lessonChecks.checks}
              lesson={lesson}
              sourceSections={source.lesson.sections}
              band={studentBand}
              questionsCount={questions.length}
              chrome={{ exitHref, exitLabel, context: barContext, title: lesson.title }}
              intro={framingBlock}
              adaptiveNote={adaptiveNote}
              onStartPractice={() => setStage("practice")}
              onShowText={() => setTextMode(true)}
            />
          ) : (
            <>
              <FocusTopBar exitHref={exitHref} exitLabel={exitLabel} context={barContext} title={lesson.title} />
              <div className="glass mt-4 h-72 animate-pulse p-6">
                <span className="sr-only">{t("player.loading", "Loading the lesson…")}</span>
              </div>
            </>
          )}
        </>
      )}

      {/* ---------- The whole lesson as text ---------- */}
      {stage === "learn" && !interactive && (
        <>
          <FocusTopBar
            exitHref={exitHref}
            exitLabel={exitLabel}
            context={barContext}
            title={lesson.title}
            count={`${lesson.minutes} ${t("common.minutes", "min")}`}
          />
          <div className="space-y-5">
            {lessonChecks.status === "ready" && (
              <button type="button" onClick={() => setTextMode(false)} className="btn-secondary w-full">
                <FileIcon className="h-4 w-4 shrink-0" />
                {t("player.showInteractive", "Back to the interactive lesson")}
              </button>
            )}
            <button
              type="button"
              onClick={() => setBothLangs((v) => !v)}
              aria-pressed={bothLangs}
              className={bothLangs ? "btn-primary w-full" : "btn-secondary w-full"}
            >
              <BookIcon className="h-4 w-4 shrink-0" />
              {bothLangs ? wb("wb.both.off", "One language") : wb("wb.both.on", "Both languages")}
            </button>
            {bothLangs && source ? (
              <BothLanguagesView subjectId={subject.id} lesson={source.lesson} userId={user?.id} isTeacher={user?.role === "educator"} />
            ) : (
            <>
            {framingBlock}
            <LessonNarrator
              lesson={{
                title: lesson.title,
                objectives: lesson.objectives,
                sections: lesson.sections.map((s) => ({ title: s.title, body: s.body })),
                vocabulary: lesson.vocabulary,
              }}
              band={studentBand}
              onActiveSection={setNarratedSection}
            />
            <div>
              <h2 className="t-label">{t("learn.youWillLearn", "You will learn to…")}</h2>
              <ul className="mt-2 space-y-1.5 text-[0.9375rem] text-gray-300">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-mint-300" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>

            {lesson.sections.map((sec, i) => {
              const meta = SECTION_META[sec.kind] ?? SECTION_META.concept;
              const reading = narratedSection === i;
              return (
                <GlassCard key={i} className={`p-5 sm:p-7 ${reading ? "!border-royal-500 ring-1 ring-royal-500" : ""}`}>
                  <div className="t-label mb-2 flex items-center gap-2" style={{ color: meta.accent }}>
                    <meta.Icon className="h-4 w-4 shrink-0" />
                    {t(meta.k, meta.label)}
                    {reading && (
                      <span className="ml-auto inline-flex items-center gap-1 text-royal-300">
                        <SpeakerIcon className="h-3.5 w-3.5 shrink-0" />
                        reading
                      </span>
                    )}
                  </div>
                  <h3 className="t-h2 mb-2">{sec.title}</h3>
                  <div className="t-read rc-text"><ChunkedText text={sec.body} /></div>
                </GlassCard>
              );
            })}

            {lesson.vocabulary && lesson.vocabulary.length > 0 && (
              <section className="glass p-5 sm:p-7" aria-labelledby="vocab-title">
                <h3 id="vocab-title" className="t-h2">
                  {t("learn.keyVocabulary", "Key vocabulary")}
                </h3>
                <dl className="row-list mt-3 border-t border-[var(--hairline)]">
                  {lesson.vocabulary.map((v) => (
                    <div key={v.term} className="py-3 sm:flex sm:gap-6">
                      <dt className="t-h3 sm:w-40 sm:shrink-0">{v.term}</dt>
                      <dd className="mt-0.5 text-[0.9375rem] leading-relaxed text-gray-300 sm:mt-0">{v.definition}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            </>
            )}

            {adaptiveNote}
          </div>
          <ActionBar>
            <button type="button" onClick={() => setStage("practice")} className="btn-primary !h-14 flex-1 text-base">
              {t("learn.startPractice", "Start practice")}
              <span className="tabular rounded-md bg-white/20 px-1.5 text-[0.8125rem] on-accent">{questions.length}</span>
            </button>
          </ActionBar>
        </>
      )}

      {/* ---------- Practice: one question at a time, the action in the bottom bar ---------- */}
      {stage === "practice" && q && (
        <>
          <FocusTopBar
            exitHref={exitHref}
            exitLabel={exitLabel}
            context={extra ? `${t("learn.bonusPractice", "Bonus practice")}, ${lesson.title}` : barContext}
            title={lesson.title}
            count={`${qIndex + 1} of ${activeQuestions.length}`}
            progress={(qIndex + (feedback ? 1 : 0)) / activeQuestions.length}
            progressLabel={t("learn.practiceProgress", "Practice progress")}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${qLessonId}/${q.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <GlassCard className="p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="t-label truncate">{skillLabel(q.skill, hiPack)}</span>
                  <DifficultyMarks level={q.difficulty} />
                </div>
                <ReadAloudQuestion id={`${qLessonId}/${q.id}`} prompt={q.prompt} className="mt-3 text-[1.0625rem] font-medium leading-relaxed text-white sm:text-lg">
                  {renderRich(q.prompt)}
                </ReadAloudQuestion>

                {/* Answer input */}
                <div className="mt-5">
                  {q.type === "mcq" ? (
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {shuffledChoices(q)?.map((c) => {
                        // `c` is always the canonical English option — that is what
                        // gets submitted and marked. The Hindi label is looked up by
                        // its position in the unshuffled list purely for display.
                        const ci = q.choices?.indexOf(c) ?? -1;
                        const label = (ci >= 0 && q.choicesDisplay?.[ci]) || c;
                        return (
                          <ChoiceButton
                            key={c}
                            label={label}
                            picked={given === c}
                            isAnswer={!!feedback && c === q.answer}
                            isWrong={!!feedback && given === c && !feedback.correct}
                            disabled={!!feedback}
                            onClick={() => setGiven(c)}
                          />
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      value={given}
                      disabled={!!feedback}
                      onChange={(e) => setGiven(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (feedback ? nextQuestion() : given.trim() && submit())}
                      aria-label={t("learn.yourAnswer", "Your answer")}
                      placeholder={
                        q.type === "numeric"
                          ? t("learn.enterNumber", "Enter a number…")
                          : t("learn.typeAnswer", "Type your answer…")
                      }
                      className="field !min-h-12 !text-base"
                    />
                  )}
                </div>

                {/* Hint ladder: one at a time, in a well */}
                {!feedback && hintsShown > 0 && (
                  <div className="mt-4 space-y-2">
                    {q.hints.slice(0, hintsShown).map((h, i) => (
                      <div key={i} className="glass-sunken px-4 py-3 text-[0.9375rem] leading-relaxed text-gray-300">
                        <span className="font-semibold text-gold-300">
                          {t("learn.hint", "Hint")} {i + 1}:
                        </span>{" "}
                        {h}
                      </div>
                    ))}
                  </div>
                )}

                {/* Feedback */}
                {feedback && (
                  <div className="mt-5 space-y-3">
                    <FeedbackLine correct={feedback.correct}>
                      {feedback.correct
                        ? hintsShown > 0
                          ? "Correct — nice use of the hints!"
                          : t("learn.correct", "Exactly right!")
                        : t("learn.notQuite", "Almost there — let's investigate this together.")}
                    </FeedbackLine>
                    {!feedback.correct && (
                      <div className="glass-sunken px-4 py-3.5 text-[0.9375rem] leading-relaxed text-gray-300">
                        <div className="t-label mb-1">
                          The answer is <span className="font-semibold text-white">{q.answer}</span>. Here&apos;s why:
                        </div>
                        {renderRich(q.explanation)}
                        {q.misconception && (
                          <p className="mt-2 text-[0.875rem]">
                            <span className="font-semibold text-gold-300">Common trap:</span> {q.misconception}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          <ActionBar>
            {!feedback ? (
              <>
                <button
                  type="button"
                  onClick={() => setHintsShown((h) => Math.min(3, h + 1))}
                  disabled={hintsShown >= 3}
                  className="btn-secondary !h-14 shrink-0"
                >
                  <LightbulbIcon className="h-4 w-4 shrink-0" />
                  {t("learn.hint", "Hint")}
                  {hintsShown > 0 ? <span className="tabular text-gray-500">{3 - hintsShown}</span> : null}
                </button>
                <button type="button" onClick={submit} disabled={!given} className="btn-primary !h-14 flex-1 text-base">
                  {t("learn.checkAnswer", "Check answer")}
                </button>
              </>
            ) : (
              <button type="button" onClick={nextQuestion} className="btn-primary !h-14 flex-1 text-base">
                {qIndex + 1 >= activeQuestions.length
                  ? extra
                    ? t("learn.finishPractice", "Finish practice")
                    : t("learn.finishLesson", "Finish lesson")
                  : t("learn.nextQuestion", "Next question")}
              </button>
            )}
          </ActionBar>
        </>
      )}

      {/* ---------- Lesson complete: the one Night panel, the unit bar fills once ---------- */}
      {stage === "done" && (
        <>
          <FocusTopBar exitHref={exitHref} exitLabel={exitLabel} context={barContext} title={lesson.title} progress={1} progressLabel={t("learn.lessonComplete", "Lesson complete!")} />
          <GlassCard tone="night" className="mt-2 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
              <SubjectPhoto
                id={subject.id}
                width={168}
                height={119}
                className="h-[85px] w-[120px] !ring-white/10 sm:h-[119px] sm:w-[168px]"
              />
              <div className="min-w-0 flex-1">
                <div className="t-label">{subjectLabel}</div>
                <h2 className="t-h1 mt-1">{t("learn.lessonComplete", "Lesson complete!")}</h2>

                <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-3">
                  <div>
                    <div className="t-stat !text-[2.5rem]" style={{ color: masteryColor(score) }}>
                      {score}%
                    </div>
                    <div className="t-meta mt-1.5">
                      {correctCount} of {results.length} correct
                    </div>
                  </div>
                  <div className="pb-0.5">
                    <div className="t-label">{curriculumFor(state.personalization).gradeLabel}</div>
                    <div className="mt-0.5 text-[0.9375rem] font-medium text-white">
                      {gradeDisplay(curriculumFor(state.personalization), score)}
                    </div>
                  </div>
                </div>

                {/* The one motion moment: this unit's bar fills to its new value. */}
                {unitTotal > 0 && (
                  <div className="mt-6 max-w-sm">
                    <div className="mb-2 flex items-baseline justify-between gap-3 text-[0.8125rem]">
                      <span className="min-w-0 truncate font-medium text-gray-200">{unit.title}</span>
                      <span className="tabular shrink-0 text-gray-400">
                        {unitDoneNow} of {unitTotal}
                      </span>
                    </div>
                    <FillOnce
                      from={unitTotal ? unitDoneBefore / unitTotal : 0}
                      to={unitTotal ? unitDoneNow / unitTotal : 0}
                      label={`${unit.title}: ${unitDoneNow} of ${unitTotal}`}
                    />
                    {lessonNumber > 0 && (
                      <div className="t-meta mt-2">
                        Lesson {lessonNumber} of {unitTotal}
                      </div>
                    )}
                  </div>
                )}

                {/* MYP achievement levels mean nothing off IB, so the gloss is IB-only. */}
                {practiceFrameFor(state.personalization).id === "ib" && !practiceFrameFor(state.personalization).general && (
                  <p className="t-meta mt-5 max-w-md">
                    {ibLevelForPct(score) >= 6
                      ? "Level 6–7 is excellent, top-band work — you can explain this, not just answer it."
                      : ibLevelForPct(score) >= 4
                        ? "Level 4–5 is solid, secure understanding — a little more practice lifts you into the top band."
                        : "Level 1–3 means the foundations are still forming — keep building and this climbs fast."}
                  </p>
                )}
                <p className="t-body mt-3 max-w-md">
                  {score >= 80
                    ? "Outstanding work — this concept is really settling in."
                    : score >= 50
                      ? "Good progress! The questions you missed are now in your revision queue — Setu will bring them back at just the right time."
                      : "Every mistake here just became a learning opportunity — they're saved in your Mistake Notebook and revision queue."}
                </p>

                <div className="mt-6 flex flex-col gap-2 min-[480px]:flex-row min-[480px]:flex-wrap">
                  <button type="button" onClick={practiceMore} className="btn-primary">
                    <SparkIcon className="h-4 w-4 shrink-0" />
                    {t("learn.practiceMore", "Practice more questions")}
                  </button>
                  <Link href={exitHref} className="btn-secondary">
                    Back to {subjectLabel}
                  </Link>
                  <Link href="/revision" className="btn-secondary">
                    Go to revision
                  </Link>
                </div>
              </div>
            </div>
          </GlassCard>
        </>
      )}

      {/* XP toast: a small float above the bottom bar. */}
      <AnimatePresence>
        {xpToast !== null && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="float fixed left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white"
            style={{ bottom: "calc(var(--lesson-bar, 0px) + 16px + env(safe-area-inset-bottom, 0px))" }}
          >
            <BoltIcon className="h-4 w-4 shrink-0 text-royal-300" />+{xpToast} XP
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
