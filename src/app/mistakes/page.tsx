"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { useNow } from "@/lib/use-now";
import { getSubject } from "@/content";
import { useSubjectName } from "@/lib/use-subject-name";
import { renderRich } from "@/lib/rich";
import { EmptyState, GlassCard } from "@/components/ui";
import { SubjectIcon } from "@/components/icons";
import type { SubjectId } from "@/lib/types";

/**
 * `now` of 0 means the clock is not known yet (pre-mount). An ISO date is
 * time-independent, so it renders identically on the server and in the browser; the
 * relative phrasing appears once the browser's clock is available.
 */
function relativeDate(ts: number, now: number): string {
  if (!now) return new Date(ts).toISOString().slice(0, 10);
  const days = Math.floor((now - ts) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(ts).toLocaleDateString();
}

export default function MistakesPage() {
  const { state } = useSetu();
  const subjectNameOf = useSubjectName();
  const t = useT();
  // Post-mount only — reading the clock during render disagrees with the
  // prerendered HTML and throws a hydration error.
  const now = useNow();
  const [filter, setFilter] = useState<SubjectId | "all">("all");
  const [open, setOpen] = useState<string | null>(null);

  const subjectsPresent = [...new Set(state.mistakes.map((m) => m.subjectId))];
  const mistakes = state.mistakes.filter((m) => filter === "all" || m.subjectId === filter);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="t-h1">{t("page.mistakes", "Mistake Notebook")}</h1>
        <p className="t-body mt-2.5 max-w-2xl">
          {t(
            "mistakes.subtitle",
            "Every mistake is a learning opportunity — Setu keeps them here so you can revisit exactly what went wrong."
          )}
        </p>
      </div>

      {state.mistakes.length === 0 ? (
        <EmptyState
          title={t("mistakes.emptyTitle", "A clean page")}
          body={t(
            "mistakes.emptyBody",
            "Mistakes you make in practice will be collected here — along with the correct answer, the full explanation, and the trap to avoid next time."
          )}
        />
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`chip cursor-pointer ${filter === "all" ? "!bg-white/20 text-white" : "hover:bg-white/15"}`}
            >
              {t("mistakes.all", "All")} ({state.mistakes.length})
            </button>
            {subjectsPresent.map((id) => {
              const s = getSubject(id);
              if (!s) return null;
              const count = state.mistakes.filter((m) => m.subjectId === id).length;
              return (
                <button
                  key={id}
                  onClick={() => setFilter(id)}
                  className={`chip cursor-pointer ${filter === id ? "!bg-white/20 text-white" : "hover:bg-white/15"}`}
                >
                  <SubjectIcon id={s.id} className="h-4 w-4 shrink-0" />
                  <span>
                    {subjectNameOf(s.id, s.name)} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {mistakes.map((m, i) => {
              const expanded = open === m.id;
              return (
                <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
                  <GlassCard className="p-5">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                      <SubjectIcon id={m.subjectId} className="h-4 w-4 shrink-0" />
                      <span className="chip">{m.skill}</span>
                      <span className="ml-auto">{relativeDate(m.at, now)}</span>
                    </div>
                    <div className="text-sm font-medium text-white">{renderRich(m.prompt)}</div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <div className="rounded-xl border border-coral-400/25 bg-coral-400/10 px-3.5 py-2.5 text-sm">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-coral-300">
                          {t("mistakes.youAnswered", "You answered")}
                        </div>
                        <div className="text-gray-200">{m.yourAnswer}</div>
                      </div>
                      <div className="rounded-xl border border-mint-400/25 bg-mint-400/10 px-3.5 py-2.5 text-sm">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-mint-300">
                          {t("mistakes.correctAnswer", "Correct answer")}
                        </div>
                        <div className="text-gray-200">{m.correctAnswer}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setOpen(expanded ? null : m.id)}
                      className="mt-3 text-xs font-medium text-electric-400 hover:underline"
                    >
                      {expanded
                        ? t("mistakes.hideExplanation", "Hide explanation ▲")
                        : t("mistakes.showExplanation", "Show explanation ▼")}
                    </button>
                    {expanded && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 rounded-xl bg-white/5 px-4 py-3 text-sm text-gray-300">
                        {renderRich(m.explanation)}
                        {m.misconception && (
                          <div className="mt-2 text-xs text-amber-300/90">
                            {t("mistakes.commonTrap", "Common trap:")} {m.misconception}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
