"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSetu } from "@/lib/store";
import { EmptyState } from "@/components/ui";
import { ArrowRightIcon, ChevronLeftIcon, SearchIcon } from "@/components/icons";
import { useWbT } from "@/lib/word-bridge-i18n";
import { ClassLanguagesPanel } from "@/components/word-bridge/class-languages";

interface LessonRow {
  id: string;
  subjectId: string;
  subject: string;
  unit: string;
  title: string;
  titleHi: string | null;
  words: number;
  approved: number;
  drafts: number;
  example: boolean;
}

/** Word bridge, step 1: set the class languages and pick a lesson to make word cards for. */
export default function WordBridgeLessons() {
  const { user } = useSetu();
  const w = useWbT();
  const [lessons, setLessons] = useState<LessonRow[] | null>(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/api/word-bridge/lessons", { cache: "no-store" })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d?.error || "error");
        setLessons(d.lessons ?? []);
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  const shown = useMemo(() => {
    if (!lessons) return [];
    const needle = q.trim().toLowerCase();
    const list = needle
      ? lessons.filter((l) => [l.title, l.titleHi ?? "", l.subject, l.unit].some((s) => s.toLowerCase().includes(needle)))
      : lessons;
    return list.slice(0, 40);
  }, [lessons, q]);

  if (user && user.role !== "educator")
    return <EmptyState title={w("wb.ed.onlyTitle", "For teachers")} body={w("wb.ed.onlyBody", "Word cards are checked by a class's teacher.")} />;

  return (
    <div className="max-w-[880px] space-y-6">
      <div>
        <Link href="/teacher" className="btn-ghost btn-sm !px-2">
          <ChevronLeftIcon className="h-4 w-4" />
          {w("wb.ed.back", "My class")}
        </Link>
        <h1 className="t-h1 mt-3">{w("wb.pick.title", "Word bridge: pick a lesson")}</h1>
        <p className="t-meta mt-2">
          {w(
            "wb.home.body",
            "Check plain-language cards for a lesson's hard words, and add a clip in the children's home language.",
          )}
        </p>
      </div>

      <ClassLanguagesPanel />

      <section aria-labelledby="wb-pick" className="space-y-3">
        <h2 id="wb-pick" className="t-h2">
          {w("wb.home.pick", "Pick a lesson")}
        </h2>
        <p className="t-meta">{w("wb.pick.intro", "Lessons that have a word list. Lessons with a Hindi version come first.")}</p>
        <label className="relative block max-w-[420px]">
          <span className="sr-only">{w("wb.pick.search", "Search lessons")}</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input className="field w-full !pl-9" value={q} placeholder={w("wb.pick.search", "Search lessons")} onChange={(e) => setQ(e.target.value)} />
        </label>
        {error && <p className="t-meta text-gold-300">{error}</p>}
        {!lessons && !error && <p className="t-meta">{w("wb.ed.loading", "Loading…")}</p>}
        {lessons && shown.length === 0 && <p className="t-meta">{w("wb.pick.none", "No lessons found.")}</p>}
        <ul className="space-y-2">
          {shown.map((l) => (
            <li key={l.id}>
              <Link
                href={`/teacher/lesson/${encodeURIComponent(l.id)}/words`}
                className="glass glass-hover flex items-center gap-3 rounded-[12px] p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-white">
                    {l.title}
                    {l.example && <span className="chip ml-2 align-middle">{w("wb.pick.example", "Worked example")}</span>}
                  </p>
                  {l.titleHi && (
                    <p lang="hi" className="text-sm text-gray-300">
                      {l.titleHi}
                    </p>
                  )}
                  <p className="t-meta mt-0.5">
                    {l.subject} · {l.unit} · {w("wb.pick.words", "{n} words", { n: l.words })} ·{" "}
                    {l.titleHi ? w("wb.pick.hasHindi", "Has a Hindi version") : w("wb.pick.noHindi", "English only")}
                    {l.approved + l.drafts > 0 && <> · {w("wb.pick.cards", "{a} approved, {d} to check", { a: l.approved, d: l.drafts })}</>}
                  </p>
                </div>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-gray-400" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
