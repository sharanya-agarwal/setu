"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSetu } from "@/lib/store";
import { CheckIcon, MoonIcon, SubjectIcon, SunIcon } from "@/components/icons";
import { SubjectPhoto } from "@/components/learn-chrome";
import { VoiceSettings } from "@/components/voice-settings";
import { ReadingComfortPanel } from "@/components/reading-comfort";
import { useComfortCopy } from "@/lib/comfort-copy";
import { AccountSecurity } from "@/components/account-security";
import { MyDataSettings } from "@/components/consent/my-data-settings";
import { BoardSubjectPicker, useStudentBoardSubjects } from "@/components/board-subject-picker";
import { programmeStatus } from "@/lib/board-readiness";
import { chosenSubjectIds, offeredSubjects, usedSubjectIds } from "@/lib/subject-view";
import { gradesForProgramme } from "@/lib/curricula";
import { LANGS, useLanguage, useT } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { BANDS } from "@/lib/syllabus";
import type { GradeBand, SubjectId } from "@/lib/types";

export default function SettingsPage() {
  const { state, user, update, logout } = useSetu();
  const router = useRouter();
  const [name, setName] = useState(state.name);
  const [saved, setSaved] = useState(false);
  const isStudent = (user?.role ?? "student") === "student";
  const isEducator = user?.role === "educator";
  const comfort = useComfortCopy();
  const t = useT();

  // Which grade bands this educator teaches (editable any time).
  const [grades, setGrades] = useState<GradeBand[]>([]);
  const [gradesSaved, setGradesSaved] = useState(false);

  useEffect(() => {
    if (!isEducator) return;
    fetch("/api/account/educator")
      .then((r) => r.json())
      .then((d) => Array.isArray(d.grades) && setGrades(d.grades))
      .catch(() => {});
  }, [isEducator]);

  async function saveGrades(next: GradeBand[]) {
    setGrades(next);
    try {
      await fetch("/api/account/educator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grades: next }),
      });
      setGradesSaved(true);
      setTimeout(() => setGradesSaved(false), 1500);
    } catch {
      /* next save retries */
    }
  }

  function save() {
    update((s) => ({ ...s, name: name.trim() || s.name }));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  // The jump list. One list drives the side index (laptop) and the strip (phone, iPad),
  // so a section can't be reachable on one and missing on the other.
  const sections: { id: string; label: string }[] = [
    ...(isStudent ? [{ id: "reading", label: comfort.comfortTitle }] : []),
    { id: "account", label: t("settings.account", "Account") },
    { id: "security", label: t("settings.security", "Password") },
    ...(isStudent ? [{ id: "profile", label: t("settings.profile", "Profile") }] : []),
    ...(isStudent ? [{ id: "grade", label: t("settings.yourGrade", "Your grade") }] : []),
    { id: "appearance", label: t("settings.appearance", "Appearance") },
    { id: "language", label: t("common.language", "Language") },
    { id: "voice", label: t("settings.voice", "Voice") },
    ...(isStudent ? [{ id: "subjects", label: t("nav.subjects", "Subjects") }] : []),
    ...(isStudent ? [{ id: "data", label: t("settings.yourData", "Your data") }] : []),
    ...(isEducator ? [{ id: "teaching", label: "Grades you teach" }] : []),
  ];

  return (
    <div className="max-w-[1000px]">
      <header>
        <h1 className="t-h1">{t("nav.settings", "Settings")}</h1>
        <div className="t-meta mt-1.5">
          Signed in as <span className="text-gray-300">{user?.email}</span>
        </div>
      </header>

      <div className="mt-6 lg:grid lg:grid-cols-[176px_minmax(0,1fr)] lg:gap-12">
        {/* Section index: a sticky list beside the page on a laptop, a strip that scrolls
            inside its own box on phones and iPads (the page itself never scrolls sideways). */}
        <nav aria-label={t("settings.sections", "Settings sections")} className="lg:sticky lg:top-20 lg:self-start">
          <ul className="-mx-4 flex gap-1 overflow-x-auto border-b border-[var(--hairline)] px-4 pb-2 [scrollbar-width:none] md:-mx-6 md:px-6 lg:mx-0 lg:flex-col lg:gap-0.5 lg:border-0 lg:px-0 lg:pb-0">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="flex min-h-11 items-center whitespace-nowrap rounded-[var(--radius-control)] px-3 text-[0.8125rem] font-medium text-gray-400 transition-colors hover:bg-[var(--c-sunken)] hover:text-white lg:min-h-9 lg:px-2.5"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`min-w-0 max-w-[680px] ${FLAT}`}>
          {isStudent && (
            <SettingsSection id="reading" title={comfort.comfortTitle}>
              <ReadingComfortPanel />
            </SettingsSection>
          )}

          <SettingsSection id="account" title={t("settings.account", "Account")}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <div className="min-w-0 flex-1 basis-56">
                <div className="t-h3 truncate">{user?.email}</div>
                <div className="t-meta mt-0.5 flex flex-wrap items-center gap-2">
                  <span>
                    {(() => {
                      const plan = String(user?.plan ?? state.plan ?? "free");
                      return `${plan.charAt(0).toUpperCase()}${plan.slice(1)} plan`;
                    })()}
                  </span>
                  {user && user.role !== "student" && <span className="chip">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>}
                </div>
              </div>
              <button
                onClick={async () => {
                  await logout();
                  router.replace("/login");
                }}
                className="btn-secondary"
              >
                {t("nav.logout", "Log out")}
              </button>
            </div>
          </SettingsSection>

          <div id="security">
            <AccountSecurity />
          </div>

          {isStudent && (
            <SettingsSection id="profile" title={t("settings.profile", "Profile")}>
              <form
                className="flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-end"
                onSubmit={(e) => {
                  e.preventDefault();
                  save();
                }}
              >
                <label className="block min-w-0 flex-1">
                  <span className="t-label">{t("settings.displayName", "Display name")}</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="field mt-1.5" autoComplete="nickname" />
                </label>
                <button type="submit" className="btn-primary">
                  {saved ? (
                    <>
                      <CheckIcon className="h-4 w-4" /> {t("common.saved", "Saved")}
                    </>
                  ) : (
                    t("common.save", "Save changes")
                  )}
                </button>
              </form>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-[0.875rem] min-[480px]:grid-cols-[120px_1fr]">
                <dt className="t-meta">Programme</dt>
                <dd className="text-gray-200">{state.grade}</dd>
              </dl>
            </SettingsSection>
          )}

          {isStudent && <GradePicker />}

          <AppearancePicker />
          <LanguagePicker />
          <div id="voice">
            <VoiceSettings />
          </div>

          {isStudent && (
            <div id="subjects">
              <SubjectPicker />
            </div>
          )}

          {isStudent && (
            <div id="data">
              <MyDataSettings />
            </div>
          )}

          {isEducator && (
            <SettingsSection
              id="teaching"
              title="Grades you teach"
              description="Pick the year groups you teach. You can change this whenever you like."
            >
              <div className="flex flex-wrap gap-2">
                {BANDS.map((b) => {
                  const on = grades.includes(b.id as GradeBand);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => saveGrades(on ? grades.filter((g) => g !== b.id) : [...grades, b.id as GradeBand])}
                      className="pick"
                    >
                      {on && <CheckIcon className="h-3.5 w-3.5 text-royal-500" />}
                      {b.label} <span className="text-xs font-normal text-gray-500">{b.ages}</span>
                    </button>
                  );
                })}
              </div>
              <p className="t-meta mt-3">
                {grades.length === 0
                  ? "No grades selected, so you'll see every grade."
                  : `Teaching ${grades.length} grade group${grades.length === 1 ? "" : "s"}.`}
                {gradesSaved && <span className="ml-2 text-mint-300">Saved</span>}
              </p>
            </SettingsSection>
          )}

          <p className="t-meta border-t border-[var(--hairline)] py-6">
            <Link href="/credits" className="underline-offset-2 hover:underline">
              {t("dash.photoCredits", "Photo credits")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Settings are a list of sections divided by hairlines, not a stack of cards
 * (DESIGN.md v2 > Surfaces: settings are rows). The shared components below
 * (password, voice, your data) still draw
 * their own card; FLAT turns any direct child card into a plain section here,
 * so they match without each one knowing about this page.
 */
const FLAT = [
  "[&>*]:scroll-mt-24 [&>*:first-child]:!pt-2",
  "[&>*:not(:first-child)]:border-t [&>*:not(:first-child)]:border-[var(--hairline)]",
  "[&>div>.glass]:!rounded-none [&>div>.glass]:!border-0 [&>div>.glass]:!bg-transparent [&>div>.glass]:!px-0 [&>div>.glass]:!py-7",
].join(" ");

function SettingsSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-7">
      <h2 id={`${id}-title`} className="t-h2">
        {title}
      </h2>
      {description && <p className="t-meta mt-1 max-w-xl">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

/**
 * Students move up a year — and some jump around while they work out what suits them.
 * Changing it here re-points the curriculum roadmap, the units they see and the level
 * questions are pitched at, so it's the single control for "what year am I in".
 */
function GradePicker() {
  const { state, update } = useSetu();
  const t = useT();
  const p = state.personalization ?? {};
  const options = gradesForProgramme(p.programme);
  const [saved, setSaved] = useState(false);

  function choose(grade: string) {
    if (grade === state.grade) return;
    update((s) => ({ ...s, grade }));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <SettingsSection
      id="grade"
      title={t("settings.yourGrade", "Your grade")}
      description="This drives your curriculum roadmap, which units you see, and how hard your questions are. Change it whenever you move up."
    >
      {options.length === 0 ? (
        <p className="t-body">
          Pick your curriculum first in{" "}
          <Link href="/journey" className="font-medium text-royal-300 hover:underline">
            My journey
          </Link>
          .
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {options.map((g) => (
            <button key={g} type="button" onClick={() => choose(g)} aria-pressed={state.grade === g} className="pick">
              {state.grade === g && <CheckIcon className="h-3.5 w-3.5 text-royal-500" />}
              {g}
            </button>
          ))}
        </div>
      )}
      <p className="t-meta mt-3">
        Currently: <span className="text-gray-300">{state.grade || "not set"}</span>
        {saved && <span className="ml-2 text-mint-300">Saved</span>}
      </p>
    </SettingsSection>
  );
}

/** Light or dark. Saved on this device, like the language. */
function AppearancePicker() {
  const { theme, setTheme } = useTheme();
  const t = useT();
  const options: { id: "light" | "dark"; label: string; note: string; Icon: typeof SunIcon }[] = [
    { id: "light", label: t("settings.themeLight", "Light"), note: t("settings.themeLightNote", "Warm paper"), Icon: SunIcon },
    { id: "dark", label: t("settings.themeDark", "Dark"), note: t("settings.themeDarkNote", "Easier at night"), Icon: MoonIcon },
  ];
  return (
    <SettingsSection
      id="appearance"
      title={t("settings.appearance", "Appearance")}
      description={t("settings.chooseTheme", "Choose how Setu looks on this device.")}
    >
      <div className="grid gap-2 min-[480px]:grid-cols-2">
        {options.map((o) => {
          const active = theme === o.id;
          return (
            <button key={o.id} type="button" onClick={() => setTheme(o.id)} aria-pressed={active} className="option">
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] ${
                  active ? "bg-royal-500/10 text-royal-300" : "bg-[var(--c-sunken)] text-gray-500"
                }`}
              >
                <o.Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.875rem] font-semibold text-white">{o.label}</span>
                <span className="t-meta block">{o.note}</span>
              </span>
              {active && <CheckIcon className="h-4 w-4 shrink-0 text-royal-500" />}
            </button>
          );
        })}
      </div>
    </SettingsSection>
  );
}

/** Switches the whole app between English and Hindi. Saved on this device. */
function LanguagePicker() {
  const { lang, setLang, t } = useLanguage();
  return (
    <SettingsSection id="language" title={t("common.language")} description={t("settings.chooseLanguage")}>
      <div className="flex flex-wrap gap-2">
        {LANGS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLang(l.id)}
            aria-pressed={lang === l.id}
            lang={l.id}
            className="pick min-w-28"
          >
            {lang === l.id && <CheckIcon className="h-3.5 w-3.5 text-royal-500" />}
            {l.native}
            {l.native !== l.label && (
              <span lang="en" className="text-xs font-normal text-gray-500">
                {l.label}
              </span>
            )}
          </button>
        ))}
      </div>
    </SettingsSection>
  );
}

/** Lets a student pick which of their board's subjects they actually learn (a school may
 *  not offer every one). Lists the board's REAL subjects (board-catalogue.ts) where the
 *  programme and grade are catalogued; otherwise the library subjects, as before, where
 *  an empty selection = all subjects show. */
function SubjectPicker() {
  const board = useStudentBoardSubjects();
  return board ? <BoardSubjectSettings {...board} /> : <LibrarySubjectPicker />;
}

function BoardSubjectSettings({
  programme,
  stage,
  picked,
  toggle,
}: NonNullable<ReturnType<typeof useStudentBoardSubjects>>) {
  const { state } = useSetu();
  const t = useT();
  return (
    <SettingsSection
      id="subjects-board"
      title={t("settings.subjectsLearning", "Subjects you’re learning")}
      description={
        <>
          {t("boardSubjects.pick", "Pick the subjects your school teaches.")}{" "}
          {programmeStatus(programme) === "coming-soon" &&
            `${t("boardSubjects.building", "Your board's own courses are being built; until then you'll practise with General practice.")} `}
          {t("boardSubjects.effect", "Your dashboard, roadmap and mock exams follow what you pick.")}
        </>
      }
    >
      <BoardSubjectPicker programme={programme} gradeLabel={state.grade} stage={stage} selected={picked} onToggle={toggle} />
    </SettingsSection>
  );
}

/** The library picker, for a profile with no catalogued programme and grade (legacy boards). */
function LibrarySubjectPicker() {
  const { state, update } = useSetu();
  const t = useT();
  // Subjects they've used stay listed even if the board now hides them, so a save
  // here can't drop them from the choice.
  const offered = offeredSubjects(state.personalization, state.grade, usedSubjectIds(state));
  // The stored choice kept to what's offered, so stale ids (an old board's, or one a
  // rule change hid) can't skew the counts below. Empty means "all", as subjectsFor reads it.
  const chosen = chosenSubjectIds(state.personalization, offered) ?? [];
  const isOn = (id: SubjectId) => chosen.length === 0 || chosen.includes(id);

  function toggle(id: SubjectId) {
    // Start from "everything on" the first time they touch it, then remove/add.
    const base: SubjectId[] = chosen.length === 0 ? offered.map((s) => s.id as SubjectId) : chosen;
    const next = base.includes(id) ? base.filter((x) => x !== id) : [...base, id];
    // Don't let them switch every subject off.
    if (next.length === 0) return;
    // If they end up choosing all of them, clear the list (means "all").
    const cleared = next.length === offered.length ? [] : next;
    update((s) => ({
      ...s,
      personalization: { ...s.personalization, subjects: cleared },
    }));
  }

  return (
    <SettingsSection
      id="subjects-library"
      title={t("settings.subjectsLearning", "Subjects you’re learning")}
      description="Pick the subjects your school offers. Unticked subjects are hidden from your dashboard, roadmap and mock exams."
    >
      <ul className="row-list border-y border-[var(--hairline)]">
        {offered.map((s) => {
          const on = isOn(s.id as SubjectId);
          return (
            <li key={s.id}>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() => toggle(s.id as SubjectId)}
                className="-mx-2 flex min-h-12 w-[calc(100%+1rem)] items-center gap-3 rounded-[var(--radius-control)] px-2 py-2 text-left transition-colors hover:bg-[var(--c-sunken)]"
              >
                <SubjectPhoto id={s.id} width={56} height={40} className="h-10 w-14" />
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  <span className="shrink-0" style={{ color: s.accent }}>
                    <SubjectIcon id={s.id} className="h-4 w-4" />
                  </span>
                  <span className={`t-h3 truncate ${on ? "" : "!text-gray-500"}`}>{s.name}</span>
                </span>
                <span className="t-meta hidden min-[400px]:inline">{on ? "Learning" : "Hidden"}</span>
                <Switch on={on} />
              </button>
            </li>
          );
        })}
      </ul>
    </SettingsSection>
  );
}

/** The look of an on/off switch. The button around it carries role="switch". */
function Switch({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors ${
        on ? "border-royal-500 bg-royal-500" : "border-[var(--hairline-strong)] bg-[var(--c-sunken)]"
      }`}
    >
      <span
        className={`absolute h-[18px] w-[18px] rounded-full border bg-[var(--c-surface)] transition-transform motion-reduce:transition-none ${
          on ? "translate-x-[19px] border-transparent" : "translate-x-[2px] border-[var(--hairline-strong)]"
        }`}
      />
    </span>
  );
}
