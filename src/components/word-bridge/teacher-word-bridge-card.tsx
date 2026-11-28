"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, BookIcon } from "@/components/icons";
import { EXAMPLE_LESSON } from "@/lib/word-bridge";
import { useWbT } from "@/lib/word-bridge-i18n";

/** The Word bridge tile on the teacher home: class languages at a glance and two ways in. */
export function TeacherWordBridgeCard() {
  const w = useWbT();
  const [home, setHome] = useState<string | null>(null);
  useEffect(() => {
    fetch("/api/word-bridge/language", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setHome(d?.classes?.[0]?.homeLanguage ?? ""))
      .catch(() => setHome(""));
  }, []);
  return (
    <section className="glass rounded-[var(--radius-card,16px)] p-4 sm:p-5" aria-labelledby="wb-home-title">
      <div className="flex items-start gap-3">
        <BookIcon className="mt-0.5 h-5 w-5 shrink-0 text-mint-300" />
        <div className="min-w-0 flex-1">
          <h2 id="wb-home-title" className="t-h2">
            {w("wb.home.title", "Word bridge")}
          </h2>
          <p className="t-meta mt-1">
            {w("wb.home.body", "Check plain-language cards for a lesson's hard words, and add a clip in the children's home language.")}
          </p>
          {home !== null && (
            <p className="t-meta mt-1">
              {w("wb.lang.home", "Home language of most children")}:{" "}
              <span className="font-medium text-gray-300">{home || w("wb.lang.none", "not chosen yet")}</span>
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/teacher/lesson/${EXAMPLE_LESSON}/words`} className="btn-primary btn-sm">
              {w("wb.home.open", "Open the water lesson")}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/teacher/words" className="btn-secondary btn-sm">
              {w("wb.home.pickOrLang", "Pick a lesson or set languages")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
