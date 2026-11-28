"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { reloadIfStaleVersion } from "@/lib/stale-version";
import { useSetu } from "@/lib/store";
import { Bar } from "@/components/ui";
import FloatingTutor from "@/components/FloatingTutor";
import { ActivityTracker } from "@/components/activity-tracker";
import { CommandPalette, openCommandPalette } from "@/components/command-palette";
import { AppSkeleton } from "@/components/app-skeleton";
import { useT } from "@/lib/i18n";
import { useCapabilities } from "@/lib/capabilities";
import { BrandMark } from "@/components/brand-mark";
import {
  BookIcon,
  ClipboardIcon,
  CloseIcon,
  CompassIcon,
  FlameIcon,
  GearIcon,
  HomeIcon,
  type IconProps,
  LayersIcon,
  MenuIcon,
  NotebookIcon,
  RefreshIcon,
  SearchIcon,
  UsersIcon,
  ClockIcon,
} from "@/components/icons";

/** `k` is the i18n key; `label` stays as the English fallback. */
type NavItem = {
  href: string;
  label: string;
  k?: string;
  Icon: (p: IconProps) => React.ReactElement;
  /** Hide this entry unless the server reports the capability it depends on. */
  needs?: "ai" | "vision";
};
/** A titled run of nav items. An untitled group is just a run with no heading. */
type NavGroup = { label?: string; k?: string; items: NavItem[] };

/**
 * The one navigation list (DESIGN.md v2 > Devices). The laptop rail, the iPad
 * compact rail's More drawer and the phone's More sheet all render from these
 * groups, so a section can never be added to one shell and forgotten in another.
 */
const STUDENT_GROUPS: NavGroup[] = [
  {
    items: [{ href: "/", label: "Dashboard", k: "nav.dashboard", Icon: HomeIcon }],
  },
  {
    label: "Learn",
    k: "nav.group.learn",
    items: [
      { href: "/journey", label: "My journey", k: "nav.journey", Icon: CompassIcon },
      { href: "/subjects", label: "Subjects", k: "nav.subjects", Icon: LayersIcon },
      { href: "/library", label: "Library", k: "nav.library", Icon: BookIcon },
    ],
  },
  {
    label: "Progress",
    k: "nav.group.progress",
    items: [
      { href: "/revision", label: "Revision", k: "nav.revision", Icon: RefreshIcon },
      { href: "/mistakes", label: "Mistakes", k: "nav.mistakes", Icon: NotebookIcon },
    ],
  },
  {
    label: "You",
    k: "nav.group.you",
    items: [{ href: "/settings", label: "Settings", k: "nav.settings", Icon: GearIcon }],
  },
];

const PARENT_NAV: NavItem[] = [
  { href: "/parent", label: "Overview", k: "nav.parentOverview", Icon: HomeIcon },
  { href: "/who", label: "Shared phone", k: "nav.sharedPhone", Icon: UsersIcon },
  { href: "/settings", label: "Settings", k: "nav.settings", Icon: GearIcon },
];

const TEACHER_NAV: NavItem[] = [
  { href: "/teacher", label: "My class", k: "nav.teacherClass", Icon: UsersIcon },
  { href: "/teacher/class", label: "School closed", k: "nav.teacherClosed", Icon: ClockIcon },
  { href: "/subjects", label: "Lessons", k: "nav.teacherLessons", Icon: LayersIcon },
  { href: "/settings", label: "Settings", k: "nav.settings", Icon: GearIcon },
];

/** Phone tabs: four one-word labels that fit at 360px in English and Hindi, then "More". */
const STUDENT_TABS: NavItem[] = [
  { href: "/", label: "Home", k: "nav.home", Icon: HomeIcon },
  { href: "/subjects", label: "Subjects", k: "nav.subjects", Icon: LayersIcon },
  { href: "/library", label: "Library", k: "nav.library", Icon: BookIcon },
  { href: "/revision", label: "Revision", k: "nav.revision", Icon: RefreshIcon },
];

/** iPad portrait rail: five items, then "More". */
const STUDENT_RAIL: NavItem[] = [
  { href: "/", label: "Home", k: "nav.home", Icon: HomeIcon },
  { href: "/subjects", label: "Subjects", k: "nav.subjects", Icon: LayersIcon },
  { href: "/library", label: "Library", k: "nav.library", Icon: BookIcon },
  { href: "/revision", label: "Revision", k: "nav.revision", Icon: RefreshIcon },
  { href: "/mistakes", label: "Mistakes", k: "nav.mistakes", Icon: NotebookIcon },
];

const PUBLIC_ROUTES = ["/login", "/signup", "/forgot", "/reset", "/who"];

/**
 * Public pages that are the same for everyone, signed in or not, with their own frame
 * (src/components/public-frame.tsx). Server-rendered, so they render at once, never
 * behind the app skeleton.
 */
function openToAll(pathname: string): boolean {
  return (
    pathname === "/credits" ||
    // The detail behind the short home page (evidence, how it works, what is simulated).
    pathname === "/about" ||
    // The privacy notice, the terms, and where a parent says yes (src/lib/consent.ts).
    pathname === "/privacy" ||
    pathname === "/terms" ||
    pathname === "/consent"
  );
}

/**
 * Focus mode (DESIGN.md v2 > Lesson page chrome): inside a lesson the rail and the
 * mobile bars step back and the lesson owns the screen. The lesson page carries
 * its own way back to the subject.
 */
function isFocusRoute(pathname: string): boolean {
  return /^\/learn\/[^/]+\/[^/]+/.test(pathname);
}

/** A role is a label, not a meaning, so every badge is the same neutral chip. */
const ROLE_BADGE: Record<string, string> = {
  parent: "Parent",
  educator: "Teacher",
};

function isActive(pathname: string, href: string): boolean {
  // Exact-match hrefs: parents of other nav entries, so they don't stay lit
  // when a child route is open (/parent vs /parent/homework).
  const isHome = href === "/" || href === "/parent" || href === "/teacher";
  return isHome ? pathname === href : pathname.startsWith(href);
}

function Wordmark({ href, badge }: { href: string; badge?: string }) {
  return (
    <Link href={href} className="flex min-h-11 items-center gap-2 rounded-md">
      <BrandMark bare className="h-[22px] w-[22px] shrink-0" />
      <span className="font-display text-[1.375rem] leading-none text-white">Setu</span>
      {badge && (
        <span className="ml-1 rounded-md bg-white/[0.12] px-1.5 py-0.5 text-[11px] font-medium leading-none text-gray-300">
          {badge}
        </span>
      )}
    </Link>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const { state, user, ready, level, dueReviews } = useSetu();
  const pathname = usePathname();
  const router = useRouter();
  const t = useT();
  const caps = useCapabilities();

  // After an update, an open tab can fail to load the old version's files while moving
  // between pages: reload into the new version once (src/lib/stale-version.ts).
  useEffect(() => {
    const onError = (e: ErrorEvent) => void reloadIfStaleVersion(e.error ?? e.message);
    const onRejection = (e: PromiseRejectionEvent) => void reloadIfStaleVersion(e.reason);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  const [isMac, setIsMac] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // "/" doubles as the public home page for signed-out visitors.
  const isPublic = openToAll(pathname) || PUBLIC_ROUTES.includes(pathname) || pathname === "/onboarding" || (pathname === "/" && !user);

  useEffect(() => {
    if (ready && !user && !isPublic) router.replace("/login");
  }, [ready, user, isPublic, router]);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  // The sheet closes on navigation.
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  // While the sheet is open: focus moves in, Escape closes it, Tab stays inside, the
  // page behind does not scroll. On close, focus returns to the More button.
  useEffect(() => {
    if (!moreOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setMoreOpen(false);
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const focusable = sheetRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnFocusRef.current?.focus?.();
    };
  }, [moreOpen]);

  // A skeleton in the shape of the real layout, not a spinner — the eye learns where
  // things will be, so the content lands instead of appearing.
  if (openToAll(pathname)) return <>{children}</>;
  if (!ready) return <AppSkeleton />;

  if (isPublic) return <>{children}</>;
  if (!user) return null; // redirecting to /login

  const role = user.role ?? "student";
  const isStudent = role === "student";
  const focus = isFocusRoute(pathname);
  const groups: NavGroup[] = isStudent ? STUDENT_GROUPS : [{ items: role === "parent" ? PARENT_NAV : TEACHER_NAV }];
  // Drop anything this deployment cannot actually run, rather than linking a
  // student to a page that can only apologise.
  const visibleGroups = groups
    .map((g) => ({ ...g, items: g.items.filter((i) => !i.needs || caps[i.needs]) }))
    .filter((g) => g.items.length > 0);
  const allItems = visibleGroups.flatMap((g) => g.items);
  // Every role gets "More", so a short bar never silently drops a section.
  const phoneTabs = isStudent ? STUDENT_TABS : allItems.slice(0, 4);
  const railTabs = isStudent ? STUDENT_RAIL : allItems.slice(0, 5);
  const moreActiveOnPhone = !phoneTabs.some((i) => isActive(pathname, i.href));
  const moreActiveOnRail = !railTabs.some((i) => isActive(pathname, i.href));
  const homeHref = isStudent ? "/" : role === "parent" ? "/parent" : "/teacher";
  const badge = ROLE_BADGE[role];
  const displayName = (isStudent ? state.name : "") || user.name || "";
  const initial = (displayName.trim()[0] ?? "S").toUpperCase();
  const accountLabel = t("dash.account", "Your account");
  const searchLabel = t("palette.search", "Search");
  const moreLabel = t("nav.more", "More");
  const label = (i: NavItem) => (i.k ? t(i.k, i.label) : i.label);
  const streakWord = state.streak === 1 ? t("dash.streakOne", "day streak") : t("dash.streak", "days streak");
  const due = isStudent ? dueReviews.length : 0;

  function openMore(e: React.MouseEvent<HTMLButtonElement>) {
    returnFocusRef.current = e.currentTarget;
    setMoreOpen(true);
  }

  /** Avatar: the student's initial, opening Settings. */
  const avatar = (
    <Link
      href="/settings"
      aria-label={accountLabel}
      title={user.email}
      className="flex h-11 w-11 items-center justify-center rounded-full"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-royal-500 text-[0.8125rem] font-semibold on-accent">
        {initial}
      </span>
    </Link>
  );

  /** Count badge text for the revision entry, where the student has reviews due. */
  const countFor = (href: string) => (href === "/revision" && due > 0 ? due : 0);

  return (
    <>
    <div
      // In focus mode the page's own action bar (learn-chrome.tsx) sets --lesson-bar.
      className={`flex min-h-screen ${focus ? "[--app-bar:var(--lesson-bar,0px)]" : "[--app-bar:64px] md:[--app-bar:0px]"}`}
    >
      {/* ---------- Full Night rail: iPad landscape and laptop (1024 and up) ----------
          Solid Night in both themes, full height, square to the window edge. */}
      {!focus && (
        <aside
          className="night sticky top-[var(--va,0px)] hidden h-[calc(100vh_-_var(--va,0px))] w-[232px] shrink-0 flex-col bg-[var(--c-sky-rail)] px-3 pb-4 pt-4 lg:flex"
          aria-label="Main"
        >
          <div className="mb-2 px-2">
            <Wordmark href={homeHref} badge={badge} />
          </div>

          {/* The list scrolls on its own (a 768px-tall iPad landscape, touch-sized rows),
              so the level, XP and streak footer always stays in view. */}
          <nav className="-mx-1 flex min-h-0 flex-1 flex-col overflow-y-auto px-1">
            {visibleGroups.map((group, gi) => (
              <div key={group.label ?? `g${gi}`} className={gi > 0 ? "mt-4" : ""}>
                {group.label && (
                  <div className="t-label mb-1 px-3 !text-gray-500">{group.k ? t(group.k, group.label) : group.label}</div>
                )}
                <div className="flex flex-col gap-px">
                  {group.items.map((item) => {
                    const active = isActive(pathname, item.href);
                    const count = countFor(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative flex min-h-9 items-center gap-2.5 rounded-[var(--radius-control)] pl-4 pr-2.5 text-[0.8125rem] transition-colors [@media(pointer:coarse)]:min-h-11 ${
                          active
                            ? "bg-white/[0.08] font-medium text-white"
                            : "text-gray-300 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        {/* The active page gets the one bright star: a small Star-gold dot. */}
                        {active && (
                          <span className="absolute left-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-star" aria-hidden="true" />
                        )}
                        <item.Icon className={`h-4 w-4 shrink-0 ${active ? "text-white" : "text-gray-500"}`} />
                        <span className="truncate">{label(item)}</span>
                        {count > 0 && (
                          <span className="tabular ml-auto rounded-md bg-white/[0.12] px-1.5 py-0.5 text-[11px] font-medium leading-none text-gray-300">
                            {count}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-3 shrink-0 border-t border-[var(--hairline)] px-3 pt-3">
            {isStudent ? (
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[0.8125rem] font-medium text-white">{level.name}</span>
                  <span className="tabular shrink-0 text-xs text-gray-500">{state.xp.toLocaleString()} XP</span>
                </div>
                <div className="flex items-center gap-3">
                  <Bar value={level.progress} className="flex-1" />
                  <span className="tabular inline-flex shrink-0 items-center gap-1 text-xs text-gray-400" title={`${state.streak} ${streakWord}`}>
                    <FlameIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {state.streak}
                    <span className="sr-only">{streakWord}</span>
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="truncate" title={user.email}>
                  {user.name}
                </span>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* ---------- Compact Night rail: iPad portrait (768-1023) ----------
          Icon over a one-line label, five sections and "More". */}
      {!focus && (
        <aside
          className="night sticky top-[var(--va,0px)] hidden h-[calc(100vh_-_var(--va,0px))] w-20 shrink-0 flex-col items-stretch overflow-y-auto bg-[var(--c-sky-rail)] px-1.5 pb-3 pt-3 md:flex lg:hidden"
          aria-label="Main"
        >
          <Link href={homeHref} aria-label="Setu" className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)]">
            <BrandMark bare className="h-6 w-6" />
          </Link>
          <nav className="flex flex-col gap-1">
            {railTabs.map((item) => {
              const active = isActive(pathname, item.href);
              const count = countFor(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  aria-label={count > 0 ? `${label(item)}, ${count}` : undefined}
                  className={`relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-[var(--radius-control)] px-0.5 text-xs leading-none transition-colors ${
                    active ? "bg-white/[0.08] font-medium text-white" : "text-gray-300 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {active && <span className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-star" aria-hidden="true" />}
                  <span className="relative">
                    <item.Icon className={`h-5 w-5 ${active ? "text-white" : "text-gray-500"}`} />
                    {count > 0 && (
                      <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-royal-400 ring-2 ring-[var(--c-sky-rail)]" aria-hidden="true" />
                    )}
                  </span>
                  <span className="whitespace-nowrap">{label(item)}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={openMore}
              aria-haspopup="dialog"
              aria-expanded={moreOpen}
              className={`relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-[var(--radius-control)] px-0.5 text-xs leading-none transition-colors ${
                moreActiveOnRail || moreOpen ? "bg-white/[0.08] font-medium text-white" : "text-gray-300 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {moreActiveOnRail && !moreOpen && (
                <span className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-star" aria-hidden="true" />
              )}
              <MenuIcon className={`h-5 w-5 ${moreActiveOnRail || moreOpen ? "text-white" : "text-gray-500"}`} />
              <span>{moreLabel}</span>
            </button>
          </nav>
          {isStudent && (
            <div className="mt-auto flex flex-col items-center gap-1.5 border-t border-[var(--hairline)] px-1 pt-3 text-xs text-gray-400">
              <span className="max-w-full truncate font-medium text-white" title={level.name}>
                {level.name}
              </span>
              <Bar value={level.progress} className="w-12" />
              <span className="tabular inline-flex items-center gap-1" title={`${state.streak} ${streakWord}`}>
                <FlameIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {state.streak}
                <span className="sr-only">{streakWord}</span>
              </span>
            </div>
          )}
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* ---------- Phone top bar: Night, square, sticky ---------- */}
        {!focus && (
          <header className="night sticky top-[var(--va,0px)] z-40 flex h-14 items-center gap-1 bg-[var(--c-sky-rail)] pl-4 pr-2 md:hidden">
            <Wordmark href={homeHref} badge={badge} />
            <div className="ml-auto flex items-center">
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label={searchLabel}
                className="flex h-11 w-10 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <SearchIcon className="h-[18px] w-[18px]" />
              </button>
              {avatar}
            </div>
          </header>
        )}

        {/* ---------- iPad and laptop top bar: slim, no fill (the inverted L) ---------- */}
        {!focus && (
          <div className="hidden border-b border-[var(--hairline)] md:block">
            <div className="mx-auto flex h-14 w-full max-w-[1184px] items-center gap-3 px-6 lg:px-8">
              <button
                type="button"
                onClick={openCommandPalette}
                className="flex h-11 w-full max-w-[360px] items-center gap-2.5 rounded-[var(--radius-control)] border border-[var(--hairline-strong)] bg-ink-800 px-3 text-[0.8125rem] text-gray-500 transition-colors hover:border-[var(--c-faint)] hover:text-gray-300 [@media(pointer:fine)]:h-10"
              >
                <SearchIcon className="h-4 w-4 shrink-0" />
                <span>{searchLabel}</span>
                <kbd className="ml-auto rounded-md border border-[var(--hairline-strong)] px-1.5 py-0.5 font-sans text-[11px] leading-none text-gray-500 [@media(pointer:coarse)]:hidden">
                  {isMac ? "⌘ K" : "Ctrl K"}
                </kbd>
              </button>
              <div className="ml-auto flex items-center">
                {avatar}
              </div>
            </div>
          </div>
        )}

        <main
          className={`min-w-0 flex-1 ${
            focus ? "px-4 pb-28 pt-4 sm:px-6 lg:pb-24" : "px-4 pb-32 pt-6 sm:px-6 md:pb-24 md:pt-7 lg:px-8 lg:pt-8"
          }`}
        >
          <div className="mx-auto w-full max-w-[1120px]">{children}</div>
        </main>

        {/* ---------- Phone bottom bar: four tabs and More, labels never truncated ---------- */}
        {!focus && (
          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--hairline-strong)] bg-ink-800 pb-[env(safe-area-inset-bottom)] md:hidden"
          >
            <div className="mx-auto grid h-16 max-w-xl grid-cols-5">
              {phoneTabs.map((item) => {
                const active = isActive(pathname, item.href);
                const count = countFor(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-label={count > 0 ? `${label(item)}, ${count}` : undefined}
                    className={`relative flex min-w-0 flex-col items-center justify-center gap-1 px-0.5 text-xs font-medium leading-none ${
                      active ? "text-royal-300" : "text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    {active && <span className="absolute inset-x-3 top-0 h-0.5 rounded-b-sm bg-royal-500" aria-hidden="true" />}
                    <span className="relative">
                      <item.Icon className="h-5 w-5" />
                      {count > 0 && (
                        <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-royal-500 ring-2 ring-[var(--c-surface)]" aria-hidden="true" />
                      )}
                    </span>
                    <span className="whitespace-nowrap">{label(item)}</span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={openMore}
                aria-haspopup="dialog"
                aria-expanded={moreOpen}
                className={`relative flex min-w-0 flex-col items-center justify-center gap-1 px-0.5 text-xs font-medium leading-none ${
                  moreActiveOnPhone || moreOpen ? "text-royal-300" : "text-gray-400 hover:text-gray-300"
                }`}
              >
                {moreActiveOnPhone && <span className="absolute inset-x-3 top-0 h-0.5 rounded-b-sm bg-royal-500" aria-hidden="true" />}
                <MenuIcon className="h-5 w-5" />
                <span className="whitespace-nowrap">{moreLabel}</span>
              </button>
            </div>
          </nav>
        )}
      </div>

      {/* ---------- The More sheet (phone) / drawer (iPad portrait) ----------
          Every section from the same groups as the rail, plus the rail footer. */}
      {moreOpen && !focus && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-[rgba(8,16,15,0.6)]" onClick={() => setMoreOpen(false)} aria-hidden="true" />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="more-sheet-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col overflow-hidden rounded-t-xl bg-ink-800 shadow-[var(--shadow-float)] md:inset-y-0 md:left-20 md:right-auto md:max-h-none md:w-[320px] md:rounded-none"
          >
            <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-[var(--hairline-strong)] md:hidden" aria-hidden="true" />
            <div className="flex items-center justify-between gap-3 pl-5 pr-2 pt-2 md:pt-4">
              <h2 id="more-sheet-title" className="t-h2">
                {t("nav.moreTitle", "Everything in Setu")}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label={t("nav.moreClose", "Close menu")}
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-gray-400 transition-colors hover:bg-[var(--c-sunken)] hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-3 pb-[calc(16px+env(safe-area-inset-bottom))] pt-3">
              {isStudent && (
                <div className="night mb-3 rounded-[var(--radius-control)] bg-[var(--c-sky)] px-4 py-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[0.8125rem] font-medium text-white">{level.name}</span>
                    <span className="tabular shrink-0 text-xs text-gray-400">{state.xp.toLocaleString()} XP</span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <Bar value={level.progress} className="flex-1" />
                    <span className="tabular inline-flex shrink-0 items-center gap-1 text-xs text-gray-300">
                      <FlameIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {state.streak} {streakWord}
                    </span>
                  </div>
                </div>
              )}
              <nav aria-label={t("nav.moreTitle", "Everything in Setu")}>
                {visibleGroups.map((group, gi) => (
                  <div key={group.label ?? `m${gi}`} className={gi > 0 ? "mt-3" : ""}>
                    {group.label && <div className="t-label mb-0.5 px-2">{group.k ? t(group.k, group.label) : group.label}</div>}
                    {group.items.map((item) => {
                      const active = isActive(pathname, item.href);
                      const count = countFor(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMoreOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`relative flex min-h-12 items-center gap-3 rounded-[var(--radius-control)] pl-5 pr-3 text-sm transition-colors ${
                            active ? "bg-royal-500/10 font-medium text-royal-300" : "text-gray-200 hover:bg-[var(--c-sunken)]"
                          }`}
                        >
                          {/* Star gold lives on Night only; on the Card sheet the marker is Violet. */}
                          {active && <span className="absolute inset-y-3 left-1.5 w-0.5 rounded-full bg-royal-500" aria-hidden="true" />}
                          <item.Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "" : "text-gray-500"}`} />
                          <span className="min-w-0 flex-1 truncate">{label(item)}</span>
                          {count > 0 && (
                            <span className="tabular rounded-md border border-[var(--hairline)] px-1.5 py-0.5 text-xs font-medium leading-none text-gray-400">
                              {count}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Cmd/Ctrl-K from anywhere in the app. */}
      <CommandPalette />

      {/* Usage telemetry (active-time heartbeat), only with a parent's yes for under-18s. */}
      <ActivityTracker />

      {/* The AI tutor, floating, for students. */}
      {isStudent && <FloatingTutor />}
    </div>
    </>
  );
}
