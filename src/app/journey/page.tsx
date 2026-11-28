"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { curriculumText } from "@/lib/curriculum-text";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { motion } from "framer-motion";
import { SUBJECTS, allLessons } from "@/content";
import { nextLessonInSequence } from "@/lib/unit-sequence";
import { offeredSubjects, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { learningLanguage, studentBand, studentBoard } from "@/lib/band";
import { useSetu } from "@/lib/store";
import { curriculumFor, gradeDisplay, practiceFrameFor, type CurriculumConfig } from "@/lib/curriculum";
import { GlassCard, ProgressRing, SectionTitle, masteryColor } from "@/components/ui";
import { JourneyManage, ManageSummary } from "@/components/journey-manage";
import { RefreshIcon, BookIcon, ChatIcon, ClockIcon, EyeIcon, PencilIcon, SubjectIcon, type IconProps } from "@/components/icons";
import { LEARNING_STYLES } from "@/lib/types";
import type { LearningStyle, Lesson, Subject, Unit } from "@/lib/types";
import { boardForProgramme, curriculumOption, gradesForProgramme, isOfferedProgramme, type CurriculumOption } from "@/lib/curricula";
import {
  STATUS_CHIP,
  profileStatus,
  programmePickerGroups,
  programmeShortName,
  programmeStatus,
  programmeStatusLine,
} from "@/lib/board-readiness";

const TARGETS = ["Ace end-of-year exams", "Get ahead of class", "Fix my weak areas", "Competitive exam prep", "Build confidence"];

/** Line icon per learning style, so the style cards read as designed rather than decorated. */
const STYLE_ICON: Record<LearningStyle, (p: IconProps) => ReactElement> = {
  visual: EyeIcon,
  reading: BookIcon,
  practice: PencilIcon,
  discussion: ChatIcon,
};

export default function JourneyPage() {
  const { state } = useSetu();
  if (!state.personalization?.personalized) return <JourneySetup />;
  return <Roadmap />;
}

// ---------- Setup wizard ----------

function JourneySetup({ compact, onDone }: { compact?: boolean; onDone?: () => void }) {
  const t = useT();
  const { state, update } = useSetu();
  const p = state.personalization ?? {};
  const [step, setStep] = useState(0);
  const [programme, setProgramme] = useState<string>(p.programme ?? "");
  const [grade, setGrade] = useState<string>(state.grade ?? "");
  const gradeOptions = useMemo(() => gradesForProgramme(programme), [programme]);
  const [country, setCountry] = useState(p.country ?? "");
  const [school, setSchool] = useState(p.schoolName ?? "");
  const [age, setAge] = useState(p.age ? String(p.age) : "");
  const [style, setStyle] = useState<LearningStyle | undefined>(p.learningStyle);
  const [target, setTarget] = useState(p.targetExam ?? "");
  const [focus, setFocus] = useState<string[]>(p.focusAreas ?? []);

  const steps = ["Curriculum", "About you", "How you learn", "Focus"];

  function finish() {
    update((s) => ({
      ...s,
      grade: grade || s.grade,
      personalization: {
        ...s.personalization,
        programme: programme || undefined,
        curriculum: programme ? boardForProgramme(programme) : s.personalization?.curriculum,
        // Moving onto a coming-soon board opts them into its "ready" notice, as at
        // sign-up, unless they already chose either way. Re-saving this form without
        // changing board leaves the setting exactly as it was: no silent opt-in.
        notifyWhenBoardReady:
          programme !== s.personalization?.programme && programmeStatus(programme) === "coming-soon"
            ? (s.personalization?.notifyWhenBoardReady ?? true)
            : s.personalization?.notifyWhenBoardReady,
        country: country.trim() || undefined,
        schoolName: school.trim() || undefined,
        age: age.trim() ? Math.min(20, Math.max(5, parseInt(age, 10) || 0)) || undefined : undefined,
        learningStyle: style,
        targetExam: target || undefined,
        focusAreas: focus,
        personalized: true,
      },
    }));
    onDone?.();
  }

  const input =
    "mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {!compact && (
        <div>
          <h1 className="t-h1">Let&apos;s build your learning roadmap</h1>
          <p className="t-body mt-2.5 max-w-2xl">
            A few quick choices and Setu sets your grade, your subjects, how your marks are shown and your plan around how you actually study.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {steps.map((label, i) => (
          <div
            key={label}
            className={`flex h-7 items-center rounded-full px-3 text-xs font-semibold ${
              i === step ? "bg-royal-500/80 on-accent" : i < step ? "bg-mint-400/20 text-mint-300" : "bg-white/5 text-gray-500"
            }`}
          >
            {i < step ? "✓ " : ""}
            {label}
          </div>
        ))}
      </div>

      <GlassCard className="p-6">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }}>
          {step === 0 && (
            <div id="curriculum" className="space-y-3">
              <div className="text-sm text-gray-300">Which board are you studying?</div>
              {/* A programme Setu no longer offers stays on the profile until the
                  student picks a new one; say so rather than show nothing selected. */}
              {programme && !isOfferedProgramme(programme) && (
                <p className="rounded-xl border border-gold-400/25 bg-gold-400/10 px-3 py-2 text-xs leading-relaxed text-gold-300">
                  You&apos;re on {curriculumOption(programme)?.label ?? "a programme"}, which Setu no longer offers. Pick IB,
                  Cambridge, CBSE or ICSE below. Until you do, you&apos;re using General practice.
                </p>
              )}
              <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                {(() => {
                  const { available, comingSoon } = programmePickerGroups(programme);
                  const chip = (o: CurriculumOption) => (
                    <button
                      key={o.id}
                      onClick={() => { setProgramme(o.id); setGrade(""); }}
                      aria-pressed={programme === o.id}
                      className={`chip min-h-11 cursor-pointer ${programme === o.id ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
                    >
                      {o.label}
                      {programmeStatus(o.id) === "beta" && (
                        <span className="text-[10px] uppercase tracking-wider text-gold-300">{STATUS_CHIP.beta}</span>
                      )}
                      {/* The "Coming soon" heading sits outside the button, so name the
                          status inside it for anyone tabbing through with a screen reader. */}
                      {programmeStatus(o.id) === "coming-soon" && <span className="sr-only"> (coming soon)</span>}
                    </button>
                  );
                  return (
                    <>
                      {available.length > 0 && <div className="flex flex-wrap gap-2">{available.map(chip)}</div>}
                      {comingSoon.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">Coming soon</div>
                          {comingSoon.map(({ group, options }) => (
                            <div key={group}>
                              <div className="mb-1.5 text-xs text-gray-500">{group}</div>
                              <div className="flex flex-wrap gap-2">{options.map(chip)}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
              {/* Always mounted, so a screen reader announces the status when a board
                  is picked (a live region that mounts with its text is often skipped). */}
              <p aria-live="polite" className="text-xs leading-relaxed text-gray-400">
                {programme && isOfferedProgramme(programme) ? programmeStatusLine(programme) : ""}
              </p>
              {programme && (
                <div className="text-sm text-gray-300">
                  Your grade / year
                  <div className="mt-2 flex flex-wrap gap-2">
                    {gradeOptions.map((g) => (
                      <button
                        key={g}
                        onClick={() => setGrade(g)}
                        className={`chip min-h-11 cursor-pointer justify-center ${grade === g ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-sm text-gray-400">
                Age
                <input
                  type="number"
                  min={5}
                  max={20}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 12"
                  className={input}
                />
                <span className="mt-1 block text-xs text-gray-500">Setu uses this to pitch question difficulty just right.</span>
              </label>
              <label className="block text-sm text-gray-400">
                Country
                <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g. India, UK, UAE…" className={input} />
              </label>
              <label className="block text-sm text-gray-400">
                School <span className="text-gray-500">(optional)</span>
                <input value={school} onChange={(e) => setSchool(e.target.value)} placeholder="Your school's name" className={input} />
              </label>
              <div className="text-xs text-gray-500">Your grade ({state.grade}) comes from your account — change it in Settings.</div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-sm text-gray-300">How do you learn best?</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {LEARNING_STYLES.map((ls) => {
                  const StyleIcon = STYLE_ICON[ls.id];
                  return (
                    <button
                      key={ls.id}
                      onClick={() => setStyle(ls.id)}
                      className={`rounded-xl border px-4 py-3 text-left transition ${
                        style === ls.id ? "border-royal-400 bg-royal-500/20" : "border-white/10 bg-white/5 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <StyleIcon className="h-4 w-4 shrink-0 text-royal-300" />
                        <span>{ls.label}</span>
                        {style === ls.id ? <span className="text-mint-300">✓</span> : null}
                      </div>
                      <div className="text-xs text-gray-400">{ls.blurb}</div>
                    </button>
                  );
                })}
              </div>
              <div className="text-sm text-gray-300">What are you working towards?</div>
              <div className="flex flex-wrap gap-2">
                {TARGETS.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => setTarget(goal)}
                    className={`chip cursor-pointer ${target === goal ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-sm text-gray-300">Which subjects do you want to focus on?</div>
              {/* These are library subjects, not the board's own list (that is picked under
                  Manage and in Settings), so say so wherever the board has no course yet. */}
              {programmeStatus(programme) !== "beta" && programmeStatus(programme) !== "ready" && (
                <p className="-mt-2 text-xs leading-relaxed text-gray-500">
                  {t("journey.focusGeneral", "These are the General practice subjects you'll use until your board's own courses are ready.")}
                </p>
              )}
              <div className="grid gap-2 sm:grid-cols-2">
                {offeredSubjects(
                  { ...p, curriculum: programme ? boardForProgramme(programme) : p.curriculum },
                  grade || state.grade,
                  usedSubjectIds(state)
                ).map((s) => {
                  const active = focus.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() => setFocus((f) => (active ? f.filter((x) => x !== s.id) : [...f, s.id]))}
                      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-left transition ${
                        active ? "border-royal-400 bg-royal-500/20 text-white" : "border-white/10 bg-white/5 text-gray-300 hover:border-white/25"
                      }`}
                    >
                      <SubjectIcon id={s.id} className="h-4 w-4 shrink-0" />
                      <span>{s.name}</span>
                      {active ? <span className="text-mint-300">✓</span> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        <div className="mt-6 flex items-center justify-between">
          <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn-ghost disabled:opacity-40">
            ← Back
          </button>
          {step < steps.length - 1 ? (
            <button onClick={() => setStep((s) => s + 1)} disabled={step === 0 && (!programme || !grade)} className="btn-primary disabled:opacity-40">
              Continue →
            </button>
          ) : (
            <button onClick={finish} className="btn-primary">
              Build my roadmap
            </button>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

// ---------- Roadmap ----------

interface NextLesson {
  subject: Subject;
  unit: Unit;
  lesson: Lesson;
}

const LEARNING_STYLE_TIP: Record<LearningStyle, { title: string; body: string }> = {
  visual: {
    title: "Tip for visual learners",
    body: "Start each topic with its one-page revision summary in the Library to see how the ideas fit together, then test yourself with flashcards. Seeing the shape first helps everything else stick.",
  },
  reading: {
    title: "Tip for reading & notes learners",
    body: "Read the lesson notes and revision summaries first, keep your own notebook in Resources, then test yourself with questions.",
  },
  practice: {
    title: "Tip for learn-by-doing",
    body: "Jump straight into practice and mock papers — use the 3-tier hints when stuck, and let the mistake notebook show you what to review.",
  },
  discussion: {
    title: "Tip for talk-it-through learners",
    body: "Lean on the Setu Tutor — ask it to explain differently, quiz you, or walk through a worked example step by step.",
  },
};

function Roadmap() {
  const t = useT();
  const { state, dueReviews } = useSetu();
  // The board banner links to /journey#curriculum: open the settings tab there,
  // without the roadmap painting first. Safe to read window here: Shell renders only
  // the skeleton until the store is ready, so this component never server-renders.
  // The initialiser covers a hard load; on a client navigation (the banner's Link)
  // Next only updates the URL during the commit, after this first render, so the
  // layout effect checks again before the browser paints.
  const [tab, setTab] = useState<"roadmap" | "manage" | "setup">(() =>
    typeof window !== "undefined" && window.location.hash === "#curriculum" ? "setup" : "roadmap"
  );
  useLayoutEffect(() => {
    if (window.location.hash === "#curriculum") setTab("setup");
  }, []);
  const p = state.personalization ?? {};
  const cfg: CurriculumConfig = curriculumFor(p);
  // What the student's content actually is: their board's name only where Setu
  // has its course (IB MYP, beta); General practice otherwise.
  const frame = practiceFrameFor(p);
  const status = profileStatus(p);

  // Neither the browser's hash scroll (it ran before the store was ready) nor Next's
  // (it ran before the tab switched) found #curriculum, so scroll to the board picker
  // once it's on screen. Once only: later visits to the tab are the student's own.
  const scrolledToBoard = useRef(false);
  useEffect(() => {
    if (scrolledToBoard.current || tab !== "setup" || window.location.hash !== "#curriculum") return;
    scrolledToBoard.current = true;
    document.getElementById("curriculum")?.scrollIntoView({ block: "start" });
  }, [tab]);

  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const nextPerSubject = useMemo(() => {
    const out: NextLesson[] = [];
    // The student's own subjects, under their board's names: SUBJECTS raw offered
    // Design and "Individuals & Societies" to boards that don't have them.
    for (const subject of subjectsFor(p, state.grade, usedSubjectIds(state))) {
      // Same step the subject page marks "Continue here": the student's own unit
      // order, open units only (unit-sequence.ts).
      const next = nextLessonInSequence(subject, state);
      if (next) out.push({ subject, unit: next.unit, lesson: next.lesson });
    }
    return out;
    // usedSubjectIds reads only lessonProgress, skillStats and examHistory; the
    // sequence also reads unit order, unit tests and the plan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.lessonProgress, state.skillStats, state.examHistory, state.unitTests, state.lessonsStarted, state.unitPrefs, state.plan, band, lang, board, p, state.grade]);

  const weakTargets = useMemo(() => {
    const weak = Object.entries(state.mastery)
      .filter(([, v]) => v < 55)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 4);
    return weak
      .map(([skill, pct]) => {
        for (const subject of SUBJECTS) {
          for (const { lesson } of allLessons(subject)) {
            if (lesson.questions.some((q) => q.skill === skill)) return { skill, pct, subject, lesson };
          }
        }
        return null;
      })
      .filter((x): x is { skill: string; pct: number; subject: Subject; lesson: Lesson } => !!x);
  }, [state.mastery]);

  const styleTip = LEARNING_STYLE_TIP[p.learningStyle ?? "practice"];
  const StyleIcon = p.learningStyle ? STYLE_ICON[p.learningStyle] : null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="t-h1">Your learning journey</h1>
        <p className="t-body mt-2.5 max-w-2xl">A living plan for your grade and subjects, updated as you learn.</p>
      </div>

      {/* Managing your plan used to replace the whole page with the setup wizard; it's a
          tab now so the roadmap stays one click away while you rearrange things. */}
      <div className="flex gap-1 border-b border-white/10 text-sm">
        {([
          ["roadmap", "Roadmap"],
          ["manage", "Subjects & units"],
          ["setup", "Curriculum settings"],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`rounded-t-xl px-4 py-2.5 font-medium transition ${
              tab === k ? "bg-white/10 text-white" : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "manage" && <JourneyManage />}
      {tab === "setup" && <JourneySetup compact onDone={() => setTab("roadmap")} />}
      {tab === "roadmap" && (
        <>
      <ManageSummary />

      <GlassCard className="flex flex-wrap items-center gap-3 p-5">
        <span className="rounded-full bg-royal-500/20 px-3 py-1 text-sm font-semibold text-royal-300">
          {p.programme && status !== "legacy" ? programmeShortName(p.programme) : cfg.short}
        </span>
        <span className="text-sm text-gray-300">
          {frame.general || frame.id === "other" ? "Using General practice" : `${frame.name}${status === "beta" ? " (beta)" : ""}`}
        </span>
        {status === "coming-soon" && <span className="chip text-gold-300">Course coming soon</span>}
        <span className="chip">{state.grade}</span>
        {p.learningStyle && (
          <span className="chip">
            {StyleIcon ? <StyleIcon className="h-3.5 w-3.5 shrink-0" /> : null}
            {LEARNING_STYLES.find((l) => l.id === p.learningStyle)?.label}
          </span>
        )}
        {p.targetExam && <span className="chip text-gold-300">{p.targetExam}</span>}
        <span className="w-full text-xs text-gray-500">{curriculumText(t, frame, "tagline")}</span>
      </GlassCard>

      <section className="space-y-3">
        <SectionTitle>Master your weak areas</SectionTitle>
        {weakTargets.length === 0 ? (
          <GlassCard className="p-5 text-sm text-gray-400">
            No weak spots flagged yet — as you practise, Setu will surface the exact lessons to revisit here.
          </GlassCard>
        ) : (
          <div className="space-y-2">
            {weakTargets.map(({ skill, pct, subject, lesson }) => (
              <Link key={skill} href={`/learn/${subject.id}/${lesson.id}`}>
                <GlassCard hover className="flex items-center gap-4 p-4">
                  <ProgressRing value={pct} size={46} stroke={5} color={masteryColor(pct)} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-white">{skill}</div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <SubjectIcon id={subject.id} className="h-3.5 w-3.5 shrink-0" />
                      <span className="line-clamp-2 min-w-0">
                        Revisit “{lesson.title}” · {gradeDisplay(cfg, pct)}
                      </span>
                    </div>
                  </div>
                  <span className="text-gray-500">→</span>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <SectionTitle>Keep progressing</SectionTitle>
        <div className="space-y-2">
          {nextPerSubject.map(({ subject, unit, lesson }, i) => (
            <Link key={subject.id} href={`/learn/${subject.id}/${lesson.id}`}>
              <GlassCard hover className="flex items-center gap-4 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-white">{lesson.title}</div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <SubjectIcon id={subject.id} className="h-3.5 w-3.5 shrink-0" />
                    <span className="line-clamp-2 min-w-0">
                      {subject.name} · {unit.title}
                    </span>
                  </div>
                </div>
                <span className="chip shrink-0">
                  <ClockIcon className="h-3.5 w-3.5 shrink-0" />
                  {lesson.minutes}m
                </span>
              </GlassCard>
            </Link>
          ))}
          {nextPerSubject.length === 0 && (
            <GlassCard className="p-5 text-sm text-gray-400">
              You&apos;ve completed every lesson — focus on revision and mocks to keep it sharp.
            </GlassCard>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <SectionTitle>Revise &amp; retain</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link href="/revision">
            <GlassCard hover className="flex items-center justify-between p-5">
              <div>
                <div className="text-lg font-bold text-white">{dueReviews.length}</div>
                <div className="text-xs text-gray-400">reviews due now</div>
              </div>
              <RefreshIcon className="h-6 w-6 text-royal-300" />
            </GlassCard>
          </Link>
          <Link href="/library">
            <GlassCard hover className="flex items-center justify-between p-5">
              <div>
                <div className="text-sm font-semibold text-white">Library</div>
                <div className="text-xs text-gray-400">Flashcards, summaries &amp; more</div>
              </div>
              <BookIcon className="h-6 w-6 text-royal-300" />
            </GlassCard>
          </Link>
        </div>
      </section>

      <GlassCard className="space-y-2 p-5">
        <div className="text-sm font-semibold text-mint-300">{styleTip.title}</div>
        <p className="text-sm text-gray-300">{styleTip.body}</p>
      </GlassCard>

      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-gray-400">
        <span className="font-semibold text-gray-300">Curriculum note:</span> {cfg.coverageNote}
      </div>
        </>
      )}
    </div>
  );
}
