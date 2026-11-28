"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { useCapabilities } from "@/lib/capabilities";
import { subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { artStudioAllowed, isSubjectShown } from "@/lib/subject-rules";
import { SHOW_PRICING } from "@/lib/types";
import { SPRING } from "@/lib/motion";
import { SearchIcon, SubjectIcon, type IconProps } from "@/components/icons";
import {
  BookIcon,
  CalendarIcon,
  CameraIcon,
  ChartIcon,
  ClassroomIcon,
  ClipboardIcon,
  CompassIcon,
  FileIcon,
  GamepadIcon,
  GearIcon,
  GemIcon,
  HomeIcon,
  LayersIcon,
  NotebookIcon,
  NotesIcon,
  RefreshIcon,
  UsersIcon,
} from "@/components/icons";

/**
 * Command palette — Cmd/Ctrl-K.
 *
 * Seventeen sidebar destinations plus eight subjects is more than anyone wants to
 * hunt through with a mouse, and the fastest students in any app are the ones who
 * never touch one. Type two letters, hit enter.
 *
 * Matching is subsequence-based rather than substring, so "mkex" finds "Mock Exams"
 * — that is the behaviour people expect from this control, and plain includes()
 * would fail it.
 */

export const PALETTE_EVENT = "setu:open-palette";

/** Open the palette from anywhere without wiring props through the tree. */
export function openCommandPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

type Cmd = {
  id: string;
  label: string;
  hint?: string;
  href: string;
  Icon: (p: IconProps) => React.ReactElement;
  group: string;
  needs?: "ai" | "vision";
};

/**
 * Subsequence match with a score: earlier and tighter runs rank higher, so typing
 * "rev" puts Revision above "Curriculum Roadmap review".
 * Returns null when the query does not match at all.
 */
function score(query: string, text: string): number | null {
  if (!query) return 0;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.startsWith(q)) return 1000 - t.length;

  let qi = 0;
  let best = 0;
  let run = 0;
  let firstAt = -1;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) {
      if (firstAt < 0) firstAt = i;
      run++;
      best += run * 2;
      qi++;
    } else {
      run = 0;
    }
  }
  if (qi < q.length) return null;
  return best - firstAt - t.length * 0.1;
}

export function CommandPalette() {
  const router = useRouter();
  const { state, user } = useSetu();
  const caps = useCapabilities();
  const t = useT();

  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const commands: Cmd[] = useMemo(() => {
    const nav: Cmd[] = [
      { id: "dash", label: t("nav.dashboard", "Dashboard"), href: "/", Icon: HomeIcon, group: "Go to" },
      { id: "journey", label: t("nav.journey", "My Journey"), href: "/journey", Icon: CompassIcon, group: "Go to" },
      { id: "subjects", label: t("nav.subjects", "Subjects"), href: "/subjects", Icon: LayersIcon, group: "Go to" },
      { id: "library", label: t("nav.library", "Library"), href: "/library", Icon: BookIcon, group: "Go to" },
      { id: "revision", label: t("nav.revision", "Revision"), href: "/revision", Icon: RefreshIcon, group: "Go to" },
      { id: "mistakes", label: t("nav.mistakes", "Mistakes"), href: "/mistakes", Icon: NotebookIcon, group: "Go to" },
      { id: "settings", label: t("nav.settings", "Settings"), href: "/settings", Icon: GearIcon, group: "Go to" },
    ];

    const used = usedSubjectIds(state);
    const subjects: Cmd[] = subjectsFor(state.personalization, state.grade, used).map((s) => ({
      id: `subject-${s.id}`,
      label: s.name,
      hint: s.tagline,
      href: `/subjects/${s.id}`,
      Icon: (p: IconProps) => <SubjectIcon id={s.id} {...p} />,
      group: "Subjects",
    }));

    const tools: Cmd[] = [
      { id: "flashcards", label: "Flashcards", href: "/library/flashcards", Icon: BookIcon, group: "Tools" },
      { id: "summaries", label: "Revision summaries", href: "/library/summaries", Icon: FileIcon, group: "Tools" },
      { id: "worksheets", label: "Worksheets & papers", href: "/library/worksheets", Icon: ClipboardIcon, group: "Tools" },
    ];

    return [...nav, ...subjects, ...tools].filter((c) => !c.needs || caps[c.needs]);
    // usedSubjectIds reads only lessonProgress, skillStats and examHistory.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.personalization, state.grade, state.lessonProgress, state.skillStats, state.examHistory, caps, t]);

  const results = useMemo(() => {
    if (!q.trim()) return commands.slice(0, 8);
    return commands
      .map((c) => {
        const a = score(q.trim(), c.label);
        const b = c.hint ? score(q.trim(), c.hint) : null;
        const s = a !== null ? a : b !== null ? b - 50 : null;
        return s === null ? null : { cmd: c, s };
      })
      .filter((x): x is { cmd: Cmd; s: number } => !!x)
      .sort((x, y) => y.s - x.s)
      .slice(0, 10)
      .map((x) => x.cmd);
  }, [q, commands]);

  // Cmd/Ctrl-K anywhere. Ignored while typing in a field, so it never steals a
  // keystroke from an answer box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement)?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      }
    };
    // A button in the sidebar opens it too, so the shortcut is discoverable rather
    // than folklore. An event keeps the two components uncoupled.
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      // Focus after the open animation starts, or the caret jumps.
      const id = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(id);
    }
  }, [open]);

  useEffect(() => setSel(0), [q]);

  const run = useCallback(
    (c: Cmd | undefined) => {
      if (!c) return;
      setOpen(false);
      router.push(c.href);
    },
    [router]
  );

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[sel]);
    }
  }

  // Keep the highlighted row in view when arrowing past the fold.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  if (!user) return null;

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={SPRING.snappy}
            onClick={(e) => e.stopPropagation()}
            className="float w-full max-w-xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t("palette.title", "Search Setu")}
          >
            <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4">
              <SearchIcon className="h-[18px] w-[18px] shrink-0 text-gray-500" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onInputKey}
                placeholder={t("palette.placeholder", "Jump to a page, subject or tool…")}
                className="w-full bg-transparent py-4 text-[0.9375rem] outline-none placeholder:text-gray-500"
              />
              <kbd className="chip shrink-0 !px-1.5 !py-0.5 text-[10px]">esc</kbd>
            </div>

            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-gray-500">
                  {t("palette.noResults", "Nothing matches that.")}
                </p>
              ) : (
                results.map((c, i) => {
                  const header = c.group !== lastGroup ? ((lastGroup = c.group), c.group) : null;
                  return (
                    <div key={c.id}>
                      {header && <div className="t-eyebrow px-3 pb-1.5 pt-3">{header}</div>}
                      <button
                        data-idx={i}
                        onMouseEnter={() => setSel(i)}
                        onClick={() => run(c)}
                        className={`flex w-full items-center gap-3 rounded-[var(--radius-inner)] px-3 py-2.5 text-left transition-colors ${
                          i === sel ? "bg-royal-500/12 text-white" : "text-gray-400"
                        }`}
                      >
                        <c.Icon className={`h-4 w-4 shrink-0 ${i === sel ? "text-royal-300" : "text-gray-500"}`} />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">{c.label}</span>
                        {c.hint && <span className="hidden truncate text-xs text-gray-500 sm:block">{c.hint}</span>}
                        {i === sel && <span className="chip shrink-0 !px-1.5 !py-0.5 text-[10px]">&crarr;</span>}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-[var(--hairline)] px-4 py-2.5 text-[11px] text-gray-500">
              <span className="inline-flex items-center gap-1">
                <kbd className="chip !px-1.5 !py-0.5 text-[10px]">&uarr;</kbd>
                <kbd className="chip !px-1.5 !py-0.5 text-[10px]">&darr;</kbd>
                {t("palette.navigate", "navigate")}
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="chip !px-1.5 !py-0.5 text-[10px]">&crarr;</kbd>
                {t("palette.open", "open")}
              </span>
              <span className="ml-auto inline-flex items-center gap-1">
                <kbd className="chip !px-1.5 !py-0.5 text-[10px]">/</kbd>
                {t("palette.orSlash", "opens this too")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
