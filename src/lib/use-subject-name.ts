"use client";

import { useCallback } from "react";
import { useSetu } from "@/lib/store";
import { subjectNameFor } from "@/lib/subject-rules";

/**
 * The viewer's board-aware subject namer: `name(subject.id)` instead of
 * `subject.name`. The library's stored names are IB terms ("Individuals &
 * Societies", "Design"…), so rendering them raw shows IB subjects to CBSE, ICSE
 * and Cambridge students. Content-free, so any component can use it without
 * pulling in the lesson library.
 */
export function useSubjectName(): (id: string, fallback?: string) => string {
  const { state } = useSetu();
  const p = state.personalization;
  const grade = state.grade;
  return useCallback((id: string, fallback?: string) => subjectNameFor(p, id, grade, fallback), [p, grade]);
}
