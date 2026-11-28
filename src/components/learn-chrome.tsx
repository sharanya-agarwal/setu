"use client";

import { ReadingComfortButton } from "@/components/reading-comfort";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { CheckCircleIcon, CheckIcon, CloseIcon, SubjectIcon, WarningIcon } from "@/components/icons";
import { SUBJECT_IMAGES } from "@/lib/subject-images";

/*
 * Chrome shared by the learning screens (DESIGN.md v2 > Lesson page chrome):
 * the lesson, the practice round and the unit test run in focus mode, with the
 * rail and bottom bar hidden (shell.tsx, isFocusRoute) and these two bars in
 * their place.
 *
 *   FocusTopBar   56px Card bar, bottom hairline: (x) back to the subject, the
 *                 title, optional tools, the step count, a 3px Violet progress
 *                 line along its bottom edge.
 *   ActionBar     the sticky bottom bar that holds the one main action
 *                 (Continue, Check my answer). It tells the shell its height
 *                 (--lesson-bar), so the tutor button sits above it and never
 *                 covers Continue.
 */

export function FocusTopBar({
  exitHref,
  exitLabel,
  context,
  title,
  tools,
  count,
  progress,
  progressLabel,
}: {
  exitHref: string;
  /** Spoken name of the (x) button, e.g. "Close the lesson, back to Mathematics". */
  exitLabel: string;
  /** A short line above the title: the subject and unit. */
  context?: ReactNode;
  title: ReactNode;
  tools?: ReactNode;
  /** "4 of 9", shown right-aligned and tabular. */
  count?: string;
  /** 0..1. Leave out for no progress line. */
  progress?: number;
  progressLabel?: string;
}) {
  const pct = progress === undefined ? 0 : Math.round(Math.min(1, Math.max(0, progress)) * 100);
  return (
    <>
      <div className="fixed inset-x-0 top-[var(--va,0px)] z-30 border-b border-[var(--hairline)] bg-ink-800">
        <div className="mx-auto flex h-14 w-full max-w-[1120px] items-center gap-1.5 px-2 sm:gap-2 sm:px-4">
          <Link
            href={exitHref}
            aria-label={exitLabel}
            title={exitLabel}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] text-gray-400 transition-colors hover:bg-[var(--c-sunken)] hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </Link>
          <div className="min-w-0 flex-1">
            {context && <div className="t-meta truncate !leading-tight">{context}</div>}
            <h1 className="font-display truncate text-[1.0625rem] leading-tight text-white">{title}</h1>
          </div>
          {tools}
          <ReadingComfortButton />
          {count && (
            <span className="tabular shrink-0 whitespace-nowrap pl-1 pr-2 text-[0.8125rem] font-medium text-gray-400">{count}</span>
          )}
        </div>
        {progress !== undefined && (
          <div
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="h-[3px] w-full bg-[var(--c-faint-2)]"
          >
            <div className="h-full bg-royal-500 transition-[width] duration-300 ease-out" style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>
      {/* Holds the bar's space in the page flow. */}
      <div aria-hidden="true" className="h-14" />
    </>
  );
}

/** Height of the action bar, including its padding (the safe-area inset is added on top). */
const ACTION_BAR_PX = 80;

export function ActionBar({ children }: { children: ReactNode }) {
  // Tell the shell (and the tutor button inside it) that a bottom bar is showing.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--lesson-bar", `${ACTION_BAR_PX}px`);
    return () => {
      root.style.removeProperty("--lesson-bar");
    };
  }, []);
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--hairline)] bg-ink-800 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex h-20 w-full max-w-[680px] items-center gap-3 px-4">{children}</div>
      </div>
      <div aria-hidden="true" className="h-12" />
    </>
  );
}

/**
 * The subject's real photo (src/lib/subject-images.ts; credits on /credits).
 * Decorative next to a visible name, so alt="" unless `alt` is given.
 * Subjects without a photo get a quiet icon tile, never a drawing.
 */
export function SubjectPhoto({
  id,
  className = "",
  width,
  height,
  alt = "",
  eager = false,
}: {
  id: string;
  className?: string;
  width: number;
  height: number;
  alt?: string;
  eager?: boolean;
}) {
  const img = SUBJECT_IMAGES[id];
  if (!img) {
    return (
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--c-sunken)] text-gray-400 ${className}`}
      >
        <SubjectIcon id={id} className="h-5 w-5" />
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`shrink-0 rounded-[var(--radius-control)] object-cover ring-1 ring-[var(--hairline)] ${className}`}
    />
  );
}

/**
 * A multiple-choice option: the .option row (globals.css) plus the checked
 * states. Right and wrong carry an icon as well as a colour.
 */
export function ChoiceButton({
  label,
  picked,
  isAnswer,
  isWrong,
  disabled,
  onClick,
}: {
  label: ReactNode;
  picked: boolean;
  isAnswer?: boolean;
  isWrong?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  const tone = isAnswer
    ? "!border-mint-400 !bg-mint-400/10 ![box-shadow:inset_0_0_0_1px_var(--c-mint-400)] text-white"
    : isWrong
      ? "!border-coral-400 !bg-coral-400/10 ![box-shadow:inset_0_0_0_1px_var(--c-coral-400)] text-white"
      : picked
        ? "text-white"
        : "";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={picked}
      className={`option min-h-12 text-[0.9375rem] disabled:cursor-default ${tone}`}
    >
      <span className="min-w-0 flex-1">{label}</span>
      {isAnswer && <CheckIcon className="h-4 w-4 shrink-0 text-mint-300" />}
      {isWrong && <CloseIcon className="h-4 w-4 shrink-0 text-coral-300" />}
    </button>
  );
}

/** The line after checking an answer: colour plus an icon, never colour alone. */
export function FeedbackLine({ correct, children }: { correct: boolean; children: ReactNode }) {
  return (
    <div
      role="status"
      className={`flex items-start gap-2 text-[0.9375rem] font-medium ${correct ? "text-mint-300" : "text-coral-300"}`}
    >
      {correct ? (
        <CheckCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0" />
      ) : (
        <WarningIcon className="mt-0.5 h-[18px] w-[18px] shrink-0" />
      )}
      <span>{children}</span>
    </div>
  );
}

/** Question difficulty as three small marks, with the number spoken. */
export function DifficultyMarks({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1" role="img" aria-label={`Difficulty ${level} of 3`} title={`Difficulty ${level} of 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-1.5 w-3 rounded-full ${n <= level ? "bg-gray-500" : "bg-[var(--c-faint-2)]"}`} />
      ))}
    </span>
  );
}

/**
 * The one motion moment (DESIGN.md v2 > Section 9): on lesson complete the
 * unit's progress bar fills from its old value to its new one, 500ms ease-out,
 * once. Under reduced motion it simply shows the new value.
 */
export function FillOnce({ from, to, label }: { from: number; to: number; label: string }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : from);
  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setValue(to));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [to, reduce]);
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(Math.min(1, Math.max(0, to)) * 100)}
      className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--c-faint-2)]"
    >
      <div
        className="h-full bg-royal-500"
        style={{ width: `${pct}%`, transition: reduce ? "none" : "width 500ms cubic-bezier(0.22, 0.61, 0.36, 1) 150ms" }}
      />
    </div>
  );
}
