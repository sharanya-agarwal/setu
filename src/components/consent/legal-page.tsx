"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage, LANGS } from "@/lib/i18n";
import { LEGAL, type Audience, type LegalDoc } from "@/lib/legal-content";
import { PublicFooter, PublicHeader } from "@/components/public-frame";

/**
 * /privacy and /terms: one reading column, a "For parents / For students" switch and an
 * English / हिन्दी switch (the same language setting as the rest of Setu). ?for=child
 * opens the students' version. Admins also see the lawyer notes under each section.
 */
const UI = {
  en: { parents: "For parents and guardians", students: "For students", version: "Which version", other: { privacy: "Terms of use", terms: "Privacy notice" } },
  hi: { parents: "माता-पिता और अभिभावकों के लिए", students: "छात्रों के लिए", version: "कौन-सा संस्करण", other: { privacy: "उपयोग की शर्तें", terms: "गोपनीयता सूचना" } },
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { lang, setLang } = useLanguage();
  const [audience, setAudience] = useState<Audience>("parent");
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get("for") === "child") setAudience("child");
    } catch {
      /* ignore */
    }
  }, []);
  const text = LEGAL[doc][audience][lang] ?? LEGAL[doc][audience].en;
  const ui = UI[lang] ?? UI.en;

  return (
    <div className="min-h-screen bg-[var(--c-bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-[680px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label={ui.version} className="flex flex-wrap gap-2">
            <button type="button" className="pick" aria-pressed={audience === "parent"} onClick={() => setAudience("parent")}>
              {ui.parents}
            </button>
            <button type="button" className="pick" aria-pressed={audience === "child"} onClick={() => setAudience("child")}>
              {ui.students}
            </button>
          </div>
          <div role="group" aria-label="Language" className="flex gap-2">
            {LANGS.map((l) => (
              <button key={l.id} type="button" className="pick" aria-pressed={lang === l.id} onClick={() => setLang(l.id)} lang={l.id}>
                {l.native}
              </button>
            ))}
          </div>
        </div>

        <h1 className="t-h1 mt-6">{text.title}</h1>
        <p className="t-body mt-2.5">{text.intro}</p>

        <div className="mt-6 space-y-7">
          {text.sections.map((s) => (
            <section key={s.id} aria-labelledby={`legal-${s.id}`}>
              <h2 id={`legal-${s.id}`} className="t-h2">
                {s.title}
              </h2>
              {s.paras?.map((p, i) => (
                <p key={i} className="t-read mt-2 text-[0.9375rem] leading-relaxed text-gray-300">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-gray-300">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
              {s.after?.map((p, i) => (
                <p key={i} className="mt-2 text-[0.9375rem] leading-relaxed text-gray-300">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="t-meta mt-10">
          <Link href={doc === "privacy" ? "/terms" : "/privacy"} className="text-royal-300 underline-offset-2 hover:underline">
            {ui.other[doc]}
          </Link>
        </p>
      </main>
      <PublicFooter />
    </div>
  );
}
