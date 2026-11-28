"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { Question } from "./types";

export interface TutorInfo {
  subject: string;
  lessonTitle: string;
  question: Question | null;
}

const DEFAULT_INFO: TutorInfo = { subject: "General", lessonTitle: "your studies", question: null };

const TutorCtx = createContext<{ info: TutorInfo; setInfo: (i: TutorInfo) => void } | null>(null);

export function TutorProvider({ children }: { children: React.ReactNode }) {
  const [info, setInfo] = useState<TutorInfo>(DEFAULT_INFO);
  const value = useMemo(() => ({ info, setInfo }), [info]);
  return <TutorCtx.Provider value={value}>{children}</TutorCtx.Provider>;
}

/** Pages (e.g. the lesson player) publish what the student is working on so the floating tutor has context. */
export function useTutorContext() {
  const ctx = useContext(TutorCtx);
  if (!ctx) throw new Error("useTutorContext must be used inside <TutorProvider>");
  return {
    ...ctx,
    reset: () => ctx.setInfo(DEFAULT_INFO),
  };
}
