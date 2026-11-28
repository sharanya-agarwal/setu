"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactElement } from "react";
import { motion } from "framer-motion";
import { LEGACY_STORAGE_KEY } from "@/lib/store";
import type { Role } from "@/lib/types";
import { boardForProgramme, gradesForProgramme, gradeNumberFrom, type CurriculumOption } from "@/lib/curricula";
import { STATUS_CHIP, programmePickerGroups, programmeStatus, programmeStatusLine } from "@/lib/board-readiness";
import { librarySubjectsFromBoardPick, offeredSubjects } from "@/lib/subject-view";
import { catalogueForLabel, defaultBoardPick } from "@/lib/board-catalogue";
import { useT } from "@/lib/i18n";
import { BirthFields } from "@/components/consent/consent-card";
import { ageFrom, isUnder18, parseBirth } from "@/lib/consent-shared";
import { BoardSubjectPicker } from "@/components/board-subject-picker";
import { emailProblem } from "@/lib/email";
import type { SubjectId } from "@/lib/types";
import Confetti from "@/components/confetti";
import { AuthFrame, FormError } from "@/components/auth-frame";
import {
  BrainIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  ConfettiIcon,
  GraduationIcon,
  HeartIcon,
  RocketIcon,
  SproutIcon,
  SubjectIcon,
  TargetIcon,
  UsersIcon,
  type IconProps,
} from "@/components/icons";

const GOALS: { Icon: (p: IconProps) => ReactElement; label: string }[] = [
  { Icon: TargetIcon, label: "Top grades" },
  { Icon: BrainIcon, label: "Understand deeply" },
  { Icon: SproutIcon, label: "Build confidence" },
  { Icon: CalendarIcon, label: "Stay consistent" },
  { Icon: ClockIcon, label: "Beat procrastination" },
  { Icon: HeartIcon, label: "Love learning" },
];
const HOURS = ["Under 2 hours", "2–4 hours", "4–7 hours", "7+ hours"];
const SOURCES = ["A parent", "A friend", "My school", "Social media", "Searching online", "Other"];
const ROLES: { id: Role; Icon: (p: IconProps) => ReactElement; title: string; body: string }[] = [
  { id: "student", Icon: GraduationIcon, title: "I'm a student", body: "Learn with lessons, practice and an AI helper." },
  { id: "parent", Icon: UsersIcon, title: "I'm a parent", body: "Follow your child's progress and set them homework." },
];

export default function SignupPage() {
  const t = useT();
  const [role, setRole] = useState<Role | null>(null);
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [programme, setProgramme] = useState<string>("");
  const [grade, setGrade] = useState("");
  const [age, setAge] = useState("");
  // Birth month and year (students): under 18 starts in the consent-pending mode until a
  // parent says yes (src/lib/consent.ts). Nothing finer than the month is asked.
  const [birthMonth, setBirthMonth] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const birth = parseBirth(birthYear, birthMonth);
  const minor = !!birth && isUnder18(birth.birthYear, birth.birthMonth);
  const gradeOptions = useMemo(() => gradesForProgramme(programme), [programme]);
  // Subjects offered by this board+grade, and the ones the student opts into (all by default).
  const offered = useMemo(
    () => (programme && grade ? offeredSubjects({ curriculum: boardForProgramme(programme), programme }, grade) : []),
    [programme, grade]
  );
  const [studentSubjects, setStudentSubjects] = useState<string[]>([]);
  // The board's REAL subjects for this programme and grade (board-catalogue.ts), and
  // the ones the student ticks (catalogue keys). The library picker above is only the
  // fallback for a grade the catalogue doesn't list.
  const stage = useMemo(() => (programme && grade ? catalogueForLabel(programme, grade) : null), [programme, grade]);
  const [boardPick, setBoardPick] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [hours, setHours] = useState(HOURS[1]);
  const [source, setSource] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  // Where to land after sign-up (?next=, a lesson page only), read from the URL rather
  // than a hook so no Suspense boundary is needed just for a query param.
  const [landing, setLanding] = useState<string | null>(null);
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const next = q.get("next") ?? "";
      setLanding(/^\/learn\/[a-z0-9-]+\/[a-z0-9-]+$/i.test(next) ? next : null);
      // From /consent: a parent creating an account to say yes.
      if (q.get("role") === "parent") setRole("parent");
    } catch {
      /* ignore */
    }
  }, []);

  const steps =
    role === "parent"
      ? ["Who's joining", "Account", "About you", "Ready"]
      : ["Who's joining", "Account", "Your curriculum", "About you", "Your goals", "Ready"];
  const lastStep = steps.length - 1;

  function next() {
    setError("");
    if (step === 0 && !role) return setError("Pick who's joining Setu today.");
    if (step === 1) {
      const emailErr = emailProblem(email);
      if (emailErr) return setError(emailErr);
      if (password.length < 8) return setError("Password needs at least 8 characters.");
      if (password !== confirm) return setError("Passwords don't match — type the same password twice.");
    }
    if (role === "student") {
      if (step === 2) {
        if (!programme) return setError("Pick the curriculum you study.");
        if (!grade) return setError("Pick your grade or year.");
        if (stage ? boardPick.length === 0 : offered.length > 0 && studentSubjects.length === 0)
          return setError("Pick at least one subject you'll learn.");
      }
      if (step === 3) {
        if (!name.trim()) return setError("Please tell us your first name.");
        if (!birth) return setError("Please choose the month and year you were born.");
      }
      if (step === 4 && goals.length === 0) return setError("Pick at least one goal — Setu uses these to encourage you.");
    } else if (step === 2) {
      if (!name.trim()) return setError("Please tell us your first name.");
    }
    setStep((s) => s + 1);
  }

  async function create() {
    setError("");
    setBusy(true);
    let localState: unknown = undefined;
    if (role === "student") {
      try {
        const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (raw) localState = JSON.parse(raw);
      } catch {}
    }
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          email,
          password,
          name: name.trim(),
          grade,
          goals,
          source: source || undefined,
          hours,
          // Curriculum personalization captured at onboarding (student only).
          personalization:
            role === "student"
              ? {
                  programme,
                  curriculum: boardForProgramme(programme),
                  // The server works the age out from the birth month and year.
                  age: birth ? ageFrom(birth.birthYear, birth.birthMonth) : Number(age) || undefined,
                  personalized: true,
                  // A coming-soon board's student starts opted in to hearing when its
                  // course is ready (the dashboard banner's toggle switches it off).
                  notifyWhenBoardReady: programmeStatus(programme) === "coming-soon" ? true : undefined,
                  // The board's real subjects they picked, and the General-practice
                  // library subjects those come to (board-catalogue.ts LIBRARY_FOR_KEY).
                  // Without a catalogued stage, the library pick as before: only a
                  // subset is stored; empty = all offered.
                  boardSubjects: stage ? boardPick : undefined,
                  subjects: stage
                    ? librarySubjectsFromBoardPick({ curriculum: boardForProgramme(programme), programme }, grade, boardPick)
                    : offered.length && studentSubjects.length < offered.length
                      ? (studentSubjects as SubjectId[])
                      : undefined,
                }
              : undefined,
          childEmail: role === "parent" && childEmail.trim() ? childEmail.trim() : undefined,
          birthMonth: role === "student" ? Number(birthMonth) : undefined,
          birthYear: role === "student" ? Number(birthYear) : undefined,
          localState,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Signup failed. Try again?");
        setBusy(false);
        return;
      }
      try {
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch {}
      // Celebrate, then head to their dashboard/portal.
      setCelebrating(true);
      setTimeout(() => {
        window.location.href = role === "student" && landing ? landing : "/";
      }, 2600);
    } catch {
      setError("Couldn't reach the server. Is the app running?");
      setBusy(false);
    }
  }

  const inputCls = "field mt-1.5";
  const labelCls = "t-label block";

  return (
    <AuthFrame
      title="Join Setu"
      intro="A few quick questions and you're in. It's free."
      topAction={
        <Link href="/login" className="btn-text min-h-11 text-[var(--c-sky-link)]">
          Log in
        </Link>
      }
      below={
        <p>
          Have an account?{" "}
          <Link href="/login" className="font-medium text-royal-300 underline-offset-2 hover:underline">
            Log in
          </Link>
        </p>
      }
    >
      {celebrating && (
        <>
          <Confetti />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[61] flex items-end justify-center bg-[rgb(22_19_58/0.6)] sm:items-center sm:p-4"
          >
            <motion.div
              role="status"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.18 }}
              className="float w-full max-w-[480px] !rounded-b-none p-6 sm:!rounded-b-[var(--radius-card)]"
            >
              <ConfettiIcon className="h-8 w-8 text-royal-300" />
              <div className="t-h2 mt-3">You&apos;re in{name.trim() ? `, ${name.trim()}` : ""}.</div>
              <p className="t-body mt-2">
                <span className="font-semibold text-white">Everything is unlocked</span>: every subject, every lesson,
                all of it. Taking you in…
              </p>
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Where you are: one line and a segmented bar, so it fits a 360px phone
          without six wrapped pills. Each segment names its step for screen readers. */}
      <div>
        <p className="t-meta" aria-live="polite">
          Step <span className="tabular">{step + 1}</span> of <span className="tabular">{steps.length}</span>:{" "}
          <span className="font-medium text-gray-200">{steps[step]}</span>
        </p>
        <ol aria-label="Sign-up steps" className="mt-2 flex gap-1">
          {steps.map((label, i) => (
            <li key={label} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--c-faint-2)]">
              <span className="sr-only">
                {label}
                {i < step ? " (done)" : i === step ? " (current)" : ""}
              </span>
              <span aria-hidden="true" className={`block h-full ${i <= step ? "bg-royal-500" : ""}`} />
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6">
        <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}>
          {/* ---------- Step 0: role ---------- */}
          {step === 0 && (
            <div className="space-y-2.5">
              {ROLES.map((r) => (
                <button key={r.id} type="button" onClick={() => setRole(r.id)} aria-pressed={role === r.id} className="option">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--c-sunken)] text-royal-300">
                    <r.Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="t-h3 block">{r.title}</span>
                    <span className="t-meta block">{r.body}</span>
                  </span>
                  {role === r.id && <CheckIcon className="h-5 w-5 shrink-0 text-royal-300" />}
                </button>
              ))}
            </div>
          )}

          {/* ---------- Step 1: account ---------- */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="su-email" className={labelCls}>
                  Email
                </label>
                <input id="su-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} autoFocus />
              </div>
              <div>
                <label htmlFor="su-password" className={labelCls}>
                  Password
                </label>
                <input id="su-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password" className={inputCls} />
              </div>
              <div>
                <label htmlFor="su-confirm" className={labelCls}>
                  Confirm password
                </label>
                <input id="su-confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Same again" autoComplete="new-password" className={inputCls} />
              </div>
            </div>
          )}

          {/* ---------- Step 2 (student): curriculum + grade ---------- */}
          {step === 2 && role === "student" && (
            <div className="space-y-5">
              <div>
                <p className={labelCls}>Which board do you study?</p>
                {/* Beta first, then the coming-soon programmes grouped by board, all
                    from board-readiness.ts so this can never list a course we don't have. */}
                <div className="mt-2 space-y-3">
                  {(() => {
                    const { available, comingSoon } = programmePickerGroups(programme);
                    const chip = (o: CurriculumOption) => {
                      const tag = STATUS_CHIP[programmeStatus(o.id) ?? "coming-soon"];
                      const on = programme === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => {
                            setProgramme(o.id);
                            setGrade("");
                            if (!age) {
                              const g = gradeNumberFrom(o.grades[0]);
                              if (g) setAge(String(g + 5));
                            }
                          }}
                          aria-pressed={on}
                          className="pick"
                        >
                          {o.label}
                          {tag && programmeStatus(o.id) === "beta" && (
                            <span className="rounded-[var(--radius-chip)] bg-mint-400/10 px-1.5 py-0.5 text-[0.6875rem] font-medium text-mint-300">{tag}</span>
                          )}
                          {/* The "Coming soon" heading sits outside the button, so name the
                              status inside it for anyone tabbing through with a screen reader. */}
                          {programmeStatus(o.id) === "coming-soon" && <span className="sr-only"> (coming soon)</span>}
                          {on && <CheckIcon className="h-3.5 w-3.5 shrink-0 text-royal-300" />}
                        </button>
                      );
                    };
                    return (
                      <>
                        {available.length > 0 && <div className="flex flex-wrap gap-2">{available.map(chip)}</div>}
                        {comingSoon.length > 0 && (
                          <div className="space-y-2.5">
                            <div className="t-label">Coming soon</div>
                            {comingSoon.map(({ group, options }) => (
                              <div key={group}>
                                <div className="t-meta mb-1.5">{group}</div>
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
                <p aria-live="polite" className="t-meta mt-2">
                  {programme ? programmeStatusLine(programme) : ""}
                </p>
              </div>

              {programme && (
                <div>
                  <p className={labelCls}>Your grade or year</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {gradeOptions.map((g) => (
                      <button
                        key={g}
                        type="button"
                        aria-pressed={grade === g}
                        onClick={() => {
                          setGrade(g);
                          const n = gradeNumberFrom(g);
                          if (n) setAge(String(n + 5));
                          // Default to every subject this board+grade offers (fallback
                          // picker), and to the board's core subjects (real picker).
                          setStudentSubjects(offeredSubjects({ curriculum: boardForProgramme(programme), programme }, g).map((s) => s.id));
                          const st = catalogueForLabel(programme, g);
                          setBoardPick(st ? defaultBoardPick(st) : []);
                        }}
                        className="pick"
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {grade && stage && (
                <div>
                  <p className={labelCls}>Subjects you&apos;ll learn</p>
                  <p className="t-meta mt-1">
                    {t("boardSubjects.pick", "Pick the subjects your school teaches.")}{" "}
                    {programmeStatus(programme) === "coming-soon" &&
                      `${t("boardSubjects.building", "Your board's own courses are being built; until then you'll practise with General practice.")} `}
                    {t("boardSubjects.changeLater", "You can change this later in Settings.")}
                  </p>
                  <div className="mt-2">
                    <BoardSubjectPicker
                      programme={programme}
                      gradeLabel={grade}
                      stage={stage}
                      selected={boardPick}
                      onToggle={(key) =>
                        setBoardPick((cur) =>
                          cur.includes(key) ? cur.filter((x) => x !== key) : stage.subjects.map((s) => s.key).filter((k) => k === key || cur.includes(k))
                        )
                      }
                    />
                  </div>
                </div>
              )}

              {grade && !stage && offered.length > 0 && (
                <div>
                  <p className={labelCls}>
                    Subjects you&apos;ll learn <span className="font-normal text-gray-500">(untick any your school doesn&apos;t offer)</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {offered.map((s) => {
                      const on = studentSubjects.includes(s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setStudentSubjects((cur) => (on ? cur.filter((x) => x !== s.id) : [...cur, s.id]))}
                          className="pick"
                        >
                          <SubjectIcon id={s.id} className="h-4 w-4 shrink-0" />
                          {s.name}
                          {on && <CheckIcon className="h-3.5 w-3.5 shrink-0 text-royal-300" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {!(grade && stage) && (
                <p className="t-meta">Setu uses this for your grade, your subjects and how your marks are shown. You can change it later in My journey.</p>
              )}
            </div>
          )}

          {/* ---------- Step 3 (student): name + age ---------- */}
          {step === 3 && role === "student" && (
            <div className="space-y-4">
              <div>
                <label htmlFor="su-name" className={labelCls}>
                  First name
                </label>
                <input id="su-name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="What should Setu call you?" className={inputCls} autoFocus />
              </div>
              <div>
                <p className={labelCls}>{t("signup.born", "When were you born?")}</p>
                <BirthFields month={birthMonth} year={birthYear} onMonth={setBirthMonth} onYear={setBirthYear} idPrefix="su-birth" className="mt-1.5" />
                <p className="t-meta mt-1.5">
                  {t("signup.bornHelp", "The month and year are enough. Setu uses this to pitch questions at your level, and never shows it to anyone.")}
                </p>
                {minor && (
                  <p className="mt-2 rounded-[var(--radius-control)] bg-[var(--c-sunken)] px-3.5 py-3 text-[0.8125rem] leading-relaxed text-gray-300">
                    {t(
                      "signup.minorNote",
                      "Lessons work straight away. A few extras open once a parent or guardian says yes. Setu will show you how after you sign up."
                    )}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 2 && role === "parent" && (
            <div className="space-y-4">
              <div>
                <label htmlFor="su-pname" className={labelCls}>
                  Your first name
                </label>
                <input id="su-pname" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="What should we call you?" className={inputCls} autoFocus />
              </div>
              <div>
                <label htmlFor="su-child" className={labelCls}>
                  Your child&apos;s Setu ID or email <span className="font-normal text-gray-500">(optional, you can link later)</span>
                </label>
                <input id="su-child" type="text" value={childEmail} onChange={(e) => setChildEmail(e.target.value)} placeholder="Setu ID or child@example.com" className={inputCls} />
              </div>
              <p className="rounded-[var(--radius-control)] bg-[var(--c-sunken)] px-3.5 py-3 text-[0.8125rem] leading-relaxed text-gray-300">
                Your child can find their <span className="font-semibold text-white">Setu ID</span> on their dashboard under
                &ldquo;Connect your parent&rdquo;. Linking lets you see their progress and marks, and set them homework.
                They&apos;ll need their own student account.
              </p>
            </div>
          )}

          {/* ---------- Step 4: student goals ---------- */}
          {step === 4 && role === "student" && (
            <div className="space-y-5">
              <div>
                <p className={labelCls}>
                  What are you aiming for? <span className="font-normal text-gray-500">(pick any)</span>
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
                  {GOALS.map((g) => {
                    const active = goals.includes(g.label);
                    return (
                      <button
                        key={g.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setGoals((cur) => (active ? cur.filter((x) => x !== g.label) : [...cur, g.label]))}
                        className="option text-[0.8125rem]"
                      >
                        <g.Icon className="h-4 w-4 shrink-0 text-royal-300" />
                        <span className="min-w-0 flex-1 font-medium text-gray-200">{g.label}</span>
                        {active && <CheckIcon className="h-4 w-4 shrink-0 text-royal-300" />}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label htmlFor="su-hours" className={labelCls}>
                  How many hours can you study each week?
                </label>
                <select id="su-hours" value={hours} onChange={(e) => setHours(e.target.value)} className={inputCls}>
                  {HOURS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="su-source" className={labelCls}>
                  How did you hear about Setu? <span className="font-normal text-gray-500">(optional)</span>
                </label>
                <select id="su-source" value={source} onChange={(e) => setSource(e.target.value)} className={inputCls}>
                  <option value="">Choose…</option>
                  {SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* ---------- Final step: ready ---------- */}
          {step === lastStep && (
            <div className="space-y-3">
              <RocketIcon className="h-8 w-8 text-royal-300" />
              <div className="t-h2">You&apos;re set, {name.trim() || "there"}.</div>
              {role === "student" && (
                <p className="t-body">
                  <span className="font-medium text-white">Everything is unlocked</span>: every subject and every
                  unit. There is nothing to pay.
                </p>
              )}
              {role === "parent" && (
                <p className="t-body">
                  Your parent dashboard is free. {childEmail.trim() ? `We'll ask ${childEmail.trim()} to connect. They accept from their own dashboard.` : "Link your child from the dashboard whenever you're ready."}
                </p>
              )}
              {role === "student" && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="chip">{grade}</span>
                  <span className="chip">
                    <ClockIcon className="h-3.5 w-3.5 shrink-0" />
                    {hours} a week
                  </span>
                  {goals.map((g) => (
                    <span key={g} className="chip">
                      {g}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>

        {error && (
          <div className="mt-4">
            <FormError>{error}</FormError>
          </div>
        )}

        {step === lastStep && (
          <p className="t-meta mt-4">
            {t("signup.legal", "Before you start, read what Setu keeps and the rules:")}{" "}
            <Link href={role === "student" ? "/privacy?for=child" : "/privacy"} target="_blank" className="text-royal-300 underline-offset-2 hover:underline">
              {t("legal.privacy", "Privacy")}
            </Link>
            {", "}
            <Link href={role === "student" ? "/terms?for=child" : "/terms"} target="_blank" className="text-royal-300 underline-offset-2 hover:underline">
              {t("legal.terms", "Terms")}
            </Link>
            .
          </p>
        )}

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
          {step > 0 ? (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="btn-secondary min-h-11">
              Back
            </button>
          ) : (
            <span />
          )}
          {step < lastStep ? (
            <button type="button" onClick={next} className="btn-primary min-h-11 px-5">
              Continue
            </button>
          ) : (
            <button type="button" onClick={create} disabled={busy} className="btn-primary min-h-11 px-5">
              {busy ? "Creating account…" : "Create my account"}
            </button>
          )}
        </div>
      </div>
    </AuthFrame>
  );
}
