"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { useCapabilities } from "@/lib/capabilities";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { nextLessonInSequence } from "@/lib/unit-sequence";
import { Bar, GlassCard, IconTile, SectionTitle } from "@/components/ui";
import { SUBJECT_IMAGES } from "@/lib/subject-images";
import { masteryView, subjectAccuracy, subjectCompletion } from "@/lib/mastery";
import {
  BoltIcon,
  BookIcon,
  CheckCircleIcon,
  CheckIcon,
  ClassroomIcon,
  NotesIcon,
  ClipboardIcon,
  CompassIcon,
  FlameIcon,
  GemIcon,
  RefreshIcon,
  StarIcon,
  SubjectIcon,
  UsersIcon,
  type IconProps,
} from "@/components/icons";
import { practiceFrameFor } from "@/lib/curriculum";
import { BoardStatusBanner } from "@/components/board-status-banner";
import { profileStatus } from "@/lib/board-readiness";
import { subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import type { HomeworkView, Lesson, Subject, Unit } from "@/lib/types";
import { ParentLinkRequests } from "@/components/parent-link-requests";
import { ConsentCard } from "@/components/consent/consent-card";

interface HomeworkItem extends HomeworkView {
  parentName: string;
}

const KIND_ICON: Record<string, (p: IconProps) => React.ReactElement> = { lesson: BookIcon, exam: ClipboardIcon, custom: StarIcon };

// ---------- Helpers ----------

/** Returns an i18n key + English fallback so the greeting translates with the UI. */
function greetingForHour(hour: number): [string, string] {
  if (hour < 5) return ["dash.upLate", "Up late"];
  if (hour < 12) return ["dash.goodMorning", "Good morning"];
  if (hour < 17) return ["dash.goodAfternoon", "Good afternoon"];
  return ["dash.goodEvening", "Good evening"];
}

function joinNatural(parts: string[]): string {
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

function capitalise(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

interface NextLesson {
  subject: Subject;
  unit: Unit;
  lesson: Lesson;
  started: boolean;
}

/**
 * The student dashboard (DESIGN.md v2 > Student dashboard).
 *
 * One Night panel ("Up next", with a real photo of the subject), then
 * the subjects as rows, with a narrow "Today" list beside them. No stat-card grid,
 * no card per subject, no fade-up on load.
 */
export default function StudentDashboard() {
  const { state, user, dueReviews, level } = useSetu();
  const t = useT();
  const caps = useCapabilities();
  const [homework, setHomework] = useState<HomeworkItem[]>([]);
  const [copied, setCopied] = useState<"" | "id" | "email">("");

  function copy(text: string, which: "id" | "email") {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(which);
      setTimeout(() => setCopied(""), 1500);
    });
  }

  // Pull parent-assigned homework.
  useEffect(() => {
    let alive = true;
    fetch("/api/student/homework")
      .then((r) => r.json())
      .then((d) => alive && Array.isArray(d.homework) && setHomework(d.homework))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function markDone(id: string) {
    const res = await fetch("/api/student/homework", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) setHomework((hw) => hw.map((h) => (h.id === id ? { ...h, done: true } : h)));
  }

  const pendingHw = homework.filter((h) => !h.done);
  const doneHw = homework.filter((h) => h.done).slice(0, 3);

  const lessonsDone = useMemo(
    () => Object.values(state.lessonProgress).filter((p) => p.completed).length,
    [state.lessonProgress]
  );

  // Subjects the student's curriculum & grade actually offer (renamed/hidden per board).
  const visibleSubjects = useMemo(
    () => subjectsFor(state.personalization, state.grade, usedSubjectIds(state)),
    // usedSubjectIds reads only lessonProgress, skillStats and examHistory.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.personalization, state.grade, state.lessonProgress, state.skillStats, state.examHistory]
  );

  // The first subject (in order) with somewhere to carry on, at the same lesson its
  // subject page marks "Continue here": the student's own unit order, open units only
  // (unit-sequence.ts). This used to walk the content's unit order and could point at
  // a lesson the lesson page would then refuse to open.
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const nextLesson: NextLesson | null = useMemo(() => {
    for (const subject of visibleSubjects) {
      const next = nextLessonInSequence(subject, state);
      if (next) return { subject, ...next };
    }
    return null;
    // The sequence reads band, language, board, unit order, tests and lesson progress.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleSubjects, state.lessonProgress, state.unitTests, state.lessonsStarted, state.unitPrefs, state.personalization, state.grade, state.plan]);

  // Per subject: the unit to draw in its row (where the student carries on there, or
  // the first visible unit with lessons when nothing is open), and its next lesson.
  const subjectRows = useMemo(
    () =>
      visibleSubjects.map((subject) => {
        const next = nextLessonInSequence(subject, state);
        const unit =
          next?.unit ?? subject.units.find((u) => u.lessons.length > 0 && unitVisible(u, band, lang, board)) ?? null;
        return { subject, unit, nextId: next?.lesson.id ?? null };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [visibleSubjects, state.lessonProgress, state.unitTests, state.lessonsStarted, state.unitPrefs, band, lang, board]
  );

  // Genuinely struggling skills — several wrong AND low accuracy. A skill a learner is
  // simply part-way through (and getting right) is NOT flagged here anymore.
  const weakestSkills = useMemo(
    () =>
      Object.entries(state.skillStats ?? {})
        .map(([skill, stat]) => [skill, masteryView(stat)] as const)
        .filter(([, v]) => v.needsWork)
        .sort((a, b) => a[1].accuracy - b[1].accuracy)
        .slice(0, 3),
    [state.skillStats]
  );

  const isFresh = lessonsDone === 0 && Object.keys(state.skillStats ?? {}).length === 0 && state.streak === 0;

  // A brand-new account gets one guided win instead of this whole dashboard — landing
  // on a wall of choices was where new signups were dropping off. Runs once.
  const router = useRouter();
  useEffect(() => {
    if (isFresh && !state.firstRunAt) router.replace("/start");
  }, [isFresh, state.firstRunAt, router]);

  const [greetKey, greetEn] = greetingForHour(new Date().getHours());
  const greeting = t(greetKey, greetEn);
  // Rendered client-side only (the parent is "use client"), so no SSR/locale mismatch.
  const today = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
  const due = dueReviews.length;

  // ---------- Daily briefing: plain sentences a child can follow ----------
  const briefing = useMemo(() => {
    if (isFresh) {
      if (nextLesson) {
        return `Welcome to Setu. Your learning map starts here. "${nextLesson.lesson.title}" in ${nextLesson.subject.name} is a great first step.`;
      }
      return "Welcome to Setu. Your learning map starts here. New lessons are on their way.";
    }
    const parts: string[] = [];
    if (state.streak >= 2) parts.push(`your ${state.streak}-day streak is alive`);
    if (due > 0) parts.push(`${due} review${due === 1 ? " is" : "s are"} ready when you are`);
    const weakest = weakestSkills[0];
    if (weakest) parts.push(`"${weakest[0]}" could use a little attention today`);

    const opener =
      lessonsDone > 0
        ? `${lessonsDone} lesson${lessonsDone === 1 ? "" : "s"} completed so far.`
        : "You've made a start.";
    if (parts.length === 0) {
      return `${opener} Nothing is overdue, so it's a good moment to try something new.`;
    }
    return `${opener} ${capitalise(joinNatural(parts))}.`;
  }, [isFresh, nextLesson, state.streak, due, weakestSkills, lessonsDone]);

  const frame = practiceFrameFor(state.personalization);

  // ---------- At most one notice card (DESIGN.md v2 > Notices on the dashboard) ----------
  // Several can apply at once; stacking them pushed the subjects below the fold on a
  // phone. The most pressing one shows, the rest wait for a later visit. The IB MYP
  // beta note is not a card: it is a meta line under the greeting.
  const p = state.personalization;
  const boardStatus = profileStatus(p);
  const notice: "board-pick" | "board-status" | null = !p?.personalized
    ? "board-pick"
    : boardStatus === "legacy" || boardStatus === "coming-soon"
      ? "board-status"
      : null;

  // ---------- The Up next panel: where this lesson sits in its unit ----------
  const upNext = nextLesson
    ? {
        number: nextLesson.unit.lessons.findIndex((l) => l.id === nextLesson.lesson.id) + 1,
        total: nextLesson.unit.lessons.length,
        picture: SUBJECT_IMAGES[nextLesson.subject.id],
      }
    : null;

  // ---------- Today: the few numbers, right-aligned ----------
  const todayRows: {
    Icon: (p: IconProps) => React.ReactElement;
    label: string;
    meta?: string;
    value: string;
    action?: { href: string; label: string };
  }[] = [
    {
      Icon: RefreshIcon,
      label: due === 1 ? t("dash.reviewDue", "review due") : t("dash.reviewsDue", "reviews due"),
      value: String(due),
      action: due > 0 ? { href: "/revision", label: t("dash.review", "Review") } : undefined,
    },
    {
      Icon: FlameIcon,
      label: state.streak === 1 ? t("dash.streakOne", "day streak") : t("dash.streak", "days streak"),
      value: String(state.streak),
    },
    {
      Icon: BoltIcon,
      label: "XP",
      meta: level.name,
      value: state.xp.toLocaleString(),
    },
    {
      Icon: CheckCircleIcon,
      label: lessonsDone === 1 ? t("dash.lessonCompleted", "lesson completed") : t("dash.lessonsCompleted", "lessons completed"),
      value: String(lessonsDone),
    },
  ];

  return (
    <div>
      {/* ---------- Header: title, then one meta line (no eyebrow) ---------- */}
      <header>
        <h1 className="t-h1">
          {greeting}
          {state.name ? <>, {state.name}</> : null}
        </h1>
        <div className="t-meta mt-1.5">
          {/* The board's name only where Setu has its course (IB MYP, beta);
              everyone else is honestly on General practice. */}
          <Link
            href="/journey"
            // A short word like "IB" is a tiny target: the invisible ::after pads the tap area on touch.
            className="relative font-medium text-royal-300 underline-offset-2 after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:underline"
            title="Your curriculum: change it in My Journey"
          >
            {frame.short}
          </Link>
          . {today}.
        </div>
        {/* IB MYP's beta note: one quiet meta line, not a card. */}
        {boardStatus === "beta" && (
          <div className="mt-1.5 empty:hidden">
            <BoardStatusBanner />
          </div>
        )}
        <p className="t-body mt-3 max-w-2xl">{briefing}</p>
      </header>

      {/* ---------- Up next: the one Night panel on this page ---------- */}
      <section className="mt-7" aria-labelledby="up-next-title">
        {nextLesson && upNext ? (
          <GlassCard tone="night" className="p-5 sm:p-6">
            <div className="t-label !text-gray-500">
              {nextLesson.started ? t("dash.continueLearning", "Continue learning") : t("dash.upNext", "Up next")}
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:gap-7">
              {upNext.picture ? (
                <img
                  src={upNext.picture.src}
                  alt={upNext.picture.alt}
                  width={240}
                  height={170}
                  decoding="async"
                  className="h-36 w-full shrink-0 rounded-[var(--radius-control)] object-cover ring-1 ring-white/15 sm:h-[119px] sm:w-[168px]"
                />
              ) : (
                <span className="flex h-24 w-full shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-white/5 sm:h-[119px] sm:w-[168px]">
                  <SubjectIcon id={nextLesson.subject.id} className="h-8 w-8 text-[#e6f4f1]" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <h2 id="up-next-title" className="font-display text-[1.5rem] leading-tight text-white sm:text-[1.625rem]">
                  {nextLesson.lesson.title}
                </h2>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-gray-300">
                  {t("dash.lessonOf", "Lesson {n} of {total}")
                    .replace("{n}", String(upNext.number))
                    .replace("{total}", String(upNext.total))}
                  , {nextLesson.subject.name}. {nextLesson.unit.title}.
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-gray-500">
                  {t("dash.minutes", "About {n} minutes").replace("{n}", String(nextLesson.lesson.minutes))}
                </p>
              </div>
              <Link
                href={`/learn/${nextLesson.subject.id}/${nextLesson.lesson.id}`}
                className="btn-primary w-full shrink-0 px-5 sm:w-auto sm:self-center"
              >
                {nextLesson.started ? t("dash.continueLesson", "Continue lesson") : t("dash.startLesson", "Start lesson")}
              </Link>
            </div>
          </GlassCard>
        ) : (
          <GlassCard tone="night" className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 id="up-next-title" className="font-display text-[1.5rem] leading-tight text-white">
                {t("dash.allDone", "Every lesson is done")}
              </h2>
              <p className="mt-1.5 text-[0.8125rem] text-gray-300">Keep your knowledge sharp with a revision session.</p>
            </div>
            <Link href="/revision" className="btn-primary shrink-0 self-start sm:self-center">
              Go to revision
            </Link>
          </GlassCard>
        )}
      </section>

      {/* ---------- Parental consent (under 18): calm, below Up next; nothing once a parent said yes ---------- */}
      <ConsentCard className="mt-5" />

      {/* ---------- The one notice, below Up next so the lesson stays first ---------- */}
      {notice && (
        <div className="mt-5 empty:hidden">
          {notice === "board-pick" && (
            <Link href="/journey" className="glass glass-hover flex min-h-12 items-center gap-3 px-4 py-2.5 text-sm text-gray-300">
              <CompassIcon className="h-4 w-4 shrink-0 text-royal-300" />
              <span className="min-w-0 flex-1">{t("dash.pickGrade", "Choose your class and the language you learn in.")}</span>
              <span className="shrink-0 font-medium text-royal-300">{t("dash.choose", "Choose")}</span>
            </Link>
          )}
          {notice === "board-status" && <BoardStatusBanner />}
        </div>
      )}

      {/* ---------- Subjects (rows) beside Today (a narrow list) ---------- */}
      <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <section aria-labelledby="subjects-title">
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <h2 id="subjects-title" className="t-h2">
                {t("dash.yourSubjects", "Your subjects")}
              </h2>
              <Link href="/subjects" className="btn-text btn-sm -mr-2.5">
                {t("dash.seeAll", "See all")}
              </Link>
            </div>
            <div className="row-list border-y border-[var(--hairline)]">
              {subjectRows.map(({ subject, unit }) => {
                const completion = subjectCompletion(subject, state, (u) => unitVisible(u, band, lang, board));
                const acc = subjectAccuracy(subject, state);
                const picture = SUBJECT_IMAGES[subject.id];
                return (
                  <Link
                    key={subject.id}
                    href={`/subjects/${subject.id}`}
                    className="-mx-2 flex items-start gap-3 rounded-[var(--radius-control)] px-2 py-3 transition-colors hover:bg-[var(--c-sunken)]"
                  >
                    {picture ? (
                      // A real photo of the subject (src/lib/subject-images.ts; credits on /credits).
                      <img
                        src={picture.src}
                        alt=""
                        width={56}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-14 shrink-0 rounded-[var(--radius-control)] object-cover ring-1 ring-[var(--hairline)]"
                      />
                    ) : (
                      <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--c-sky)]">
                        <SubjectIcon id={subject.id} className="h-4 w-4 text-[#e6f4f1]" />
                      </span>
                    )}
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">
                      <div className="min-w-0 flex-1 basis-44">
                        <div className="flex items-center gap-2">
                          <span className="shrink-0" style={{ color: subject.accent }}>
                            <SubjectIcon id={subject.id} className="h-4 w-4" />
                          </span>
                          <span className="t-h3 truncate">{subject.name}</span>
                        </div>
                        <div className="t-meta mt-0.5 truncate">
                          {unit ? unit.title : subject.tagline}
                          {acc.attempts > 0 && (
                            <>
                              {". "}
                              <span style={{ color: acc.color }} className="font-medium">
                                {t(acc.labelKey, acc.label)}
                              </span>
                              , {acc.accuracy}% correct
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex w-full items-center gap-3 sm:w-auto">
                        <Bar value={completion.pct / 100} className="w-full sm:w-24" />
                        <span className="tabular w-10 shrink-0 text-right text-[0.8125rem] font-medium text-gray-300">
                          {completion.pct}%
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* ---------- Needs attention ---------- */}
          <section className="mt-10" aria-labelledby="attention-title">
            <SectionTitle className="mb-2">
              <span id="attention-title">{t("dash.needsAttention", "Needs attention")}</span>
            </SectionTitle>
            {weakestSkills.length > 0 ? (
              <div className="row-list border-y border-[var(--hairline)]">
                {weakestSkills.map(([skill, v]) => (
                  <div key={skill} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: v.color }} aria-hidden="true" />
                    <span className="t-h3 min-w-0 flex-1">{skill}</span>
                    <span className="tabular text-[0.8125rem] text-gray-400">
                      {v.accuracy}% correct,{" "}
                      <span className="font-medium" style={{ color: v.color }}>
                        {v.label}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-y border-[var(--hairline)] py-3">
                <div className="t-h3">{t("dash.nothingFlagged", "Nothing flagged yet")}</div>
                <p className="t-meta mt-0.5 max-w-xl">
                  As you practise, Setu tracks every skill and flags the ones that need a second look. For now, you are all clear.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* ---------- Today ---------- */}
        <aside className="min-w-0" aria-labelledby="today-title">
          <h2 id="today-title" className="t-h2 mb-2">
            {t("dash.today", "Today")}
          </h2>
          <div className="row-list border-y border-[var(--hairline)]">
            {todayRows.map((r) => (
              <div key={r.label} className="flex min-h-14 items-center gap-3 py-2">
                <IconTile>
                  <r.Icon />
                </IconTile>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[0.8125rem] text-gray-300">{capitalise(r.label)}</div>
                  {r.meta && <div className="t-meta truncate">{r.meta}</div>}
                </div>
                {r.action && (
                  <Link href={r.action.href} className="btn-text btn-sm">
                    {r.action.label}
                  </Link>
                )}
                <span className="font-display tabular min-w-8 text-right text-[1.25rem] leading-none text-white">{r.value}</span>
              </div>
            ))}
          </div>

          {/* ---------- Homework, from a parent ---------- */}
          {homework.length > 0 && (
            <section className="mt-8" aria-labelledby="homework-title">
              <h2 id="homework-title" className="t-h2 mb-2">
                {t("dash.homework", "Homework")}
              </h2>
              <div className="row-list border-y border-[var(--hairline)]">
                {pendingHw.map((h) => {
                  const overdue = h.dueAt < Date.now();
                  const K = KIND_ICON[h.kind] ?? StarIcon;
                  return (
                    <div key={h.id} className="flex flex-wrap items-start gap-3 py-3">
                      <IconTile>
                        <K />
                      </IconTile>
                      <div className="min-w-0 flex-1 basis-40">
                        <div className="text-[0.8125rem] font-medium text-white">{h.title}</div>
                        <div className="t-meta">
                          From {h.parentName}.{" "}
                          <span className={overdue ? "font-medium text-coral-300" : ""}>
                            Due {new Date(h.dueAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {h.kind === "lesson" && h.subjectId && h.lessonId ? (
                        <Link href={`/learn/${h.subjectId}/${h.lessonId}`} className="btn-secondary btn-sm">
                          Open lesson
                        </Link>
                      ) : (
                        <button onClick={() => markDone(h.id)} className="btn-secondary btn-sm">
                          Mark done
                        </button>
                      )}
                    </div>
                  );
                })}
                {doneHw.map((h) => (
                  <div key={h.id} className="flex items-center gap-3 py-2.5 text-[0.8125rem] text-gray-500">
                    <CheckIcon className="h-4 w-4 shrink-0 text-mint-300" />
                    <span className="min-w-0 flex-1 truncate line-through">{h.title}</span>
                    <span className="text-xs">Done</span>
                  </div>
                ))}
              </div>
              {pendingHw.length === 0 && doneHw.length > 0 && (
                <div className="mt-2 text-xs text-mint-300">All homework done. Nice work.</div>
              )}
            </section>
          )}
        </aside>
      </div>

      {/* ---------- Connect a parent ----------
          At the bottom on purpose: a one-time chore, below what the student came for. */}
      <section className="mt-10" aria-labelledby="parent-title">
        <div className="flex items-start gap-3">
          <UsersIcon className="mt-1 h-4 w-4 shrink-0 text-gray-500" />
          <div className="min-w-0">
            <h2 id="parent-title" className="t-h2">
              {t("dash.connectParent", "Connect your parent")}
            </h2>
            <p className="t-meta mt-1 max-w-xl">
              {t(
                "dash.connectParentBody",
                "Share either of these with your parent. When they ask to connect, you choose whether to accept, right here."
              )}
            </p>
          </div>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="glass flex min-w-0 items-center gap-2 py-2 pl-3.5 pr-2">
            <div className="min-w-0 flex-1">
              <div className="t-label">Your Setu ID</div>
              <div className="truncate font-mono text-[0.8125rem] text-white">{user?.id}</div>
            </div>
            <button onClick={() => user && copy(user.id, "id")} className="btn-secondary btn-sm">
              {copied === "id" ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                "Copy"
              )}
            </button>
          </div>
          <div className="glass flex min-w-0 items-center gap-2 py-2 pl-3.5 pr-2">
            <div className="min-w-0 flex-1">
              <div className="t-label">Or your account email</div>
              {/* Wraps rather than truncates: on an iPad the half-width box cut the
                  email short, and a parent has to read the whole thing. */}
              <div className="break-all text-[0.8125rem] text-white">{user?.email}</div>
            </div>
            <button onClick={() => user && copy(user.email, "email")} className="btn-secondary btn-sm">
              {copied === "email" ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                "Copy"
              )}
            </button>
          </div>
        </div>
        <ParentLinkRequests />
      </section>
    </div>
  );
}
