"use client";

import type { ReactElement } from "react";
import { BookIcon, FileIcon, StarIcon, type IconProps } from "@/components/icons";
import type { CurriculumId, Plan } from "@/lib/types";

/** ---------- Shared parent-portal types (mirror the parent APIs) ---------- */

export interface ChildSubject {
  subjectId: string;
  name: string;
  icon: string;
  accent: string;
  masteryPct: number;
  completionPct: number;
  answered: number;
  level: number;
  lessonsCompleted: number;
  lessonsTotal: number;
}

export interface RecentMistake {
  at: number;
  subjectId: string;
  skill: string;
  prompt: string;
}

export interface ChildExam {
  id: string;
  subjectId: string;
  at: number;
  total: number;
  correct: number;
  scorePct: number;
  level: number;
}

export type HomeworkKind = "lesson" | "exam" | "custom";

export interface HW {
  id: string;
  /** Present on rows from the homework API (from the underlying assignment). */
  studentId?: string;
  kind: HomeworkKind;
  subjectId?: string;
  lessonId?: string;
  title: string;
  note?: string;
  dueAt: number;
  createdAt: number;
  completedAt?: number;
  done: boolean;
}

export interface Child {
  id: string;
  name: string;
  email: string;
  grade: string;
  /** The child's board, for naming subjects the way their board does. */
  curriculum?: CurriculumId | null;
  goals: string[];
  plan: Plan;
  xp: number;
  streak: number;
  lessonsCompleted: number;
  subjects: ChildSubject[];
  weakest: ChildSubject | null;
  recentMistakes: RecentMistake[];
  examHistory: ChildExam[];
  homework: HW[];
}

export const HW_KIND_ICON: Record<HomeworkKind, (p: IconProps) => ReactElement> = {
  lesson: BookIcon,
  exam: FileIcon,
  custom: StarIcon,
};

/** First name only — parents scan a lot of these, keep the pills compact. */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] || name;
}

/**
 * Horizontal pill picker shown when a parent has more than one linked child.
 * Renders nothing for a single child (the caller shows that child directly).
 */
export function ChildPicker<T extends { id: string; name: string }>({
  children,
  selectedId,
  onSelect,
  className = "",
}: {
  children: T[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  className?: string;
}) {
  if (children.length <= 1) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {children.map((c) => {
        const active = c.id === selectedId;
        return (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              active
                ? "bg-white/10 text-white ring-1 ring-white/20"
                : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
            }`}
          >
            {c.name}
          </button>
        );
      })}
    </div>
  );
}
