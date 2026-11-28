"use client";

import { useEffect, useState } from "react";
import { HOME_LANGUAGE_EXAMPLES, LANGUAGE_MAX, TEACHING_LANGUAGE_EXAMPLES } from "@/lib/class-language";
import { useWbT } from "@/lib/word-bridge-i18n";

export interface ClassLanguages {
  id: string;
  name: string;
  homeLanguage: string;
  teachingLanguage: string;
}

/**
 * The teacher picks her class's home language from any language in the world (free
 * text, with tap-to-fill examples from several continents). Word bridge drafts for that
 * language; other teacher tools can read it from the class.
 */
export function ClassLanguagesPanel({ onChange }: { onChange?: (k: ClassLanguages) => void }) {
  const w = useWbT();
  const [k, setK] = useState<ClassLanguages | null>(null);
  const [home, setHome] = useState("");
  const [teaching, setTeaching] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/word-bridge/language", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        const first: ClassLanguages | undefined = d.classes?.[0];
        if (!first) return;
        setK(first);
        setHome(first.homeLanguage);
        setTeaching(first.teachingLanguage);
        onChange?.(first);
      })
      .catch(() => setError(w("wb.lang.loadError", "Couldn't load the class languages.")));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save() {
    if (!k) return;
    setState("saving");
    setError("");
    try {
      const r = await fetch("/api/word-bridge/language", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ class: k.id, homeLanguage: home, teachingLanguage: teaching }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d?.error || "error");
      setK(d.class);
      setHome(d.class.homeLanguage);
      setTeaching(d.class.teachingLanguage);
      onChange?.(d.class);
      setState("saved");
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
      setState("error");
    }
  }

  if (!k) return error ? <p className="t-meta">{error}</p> : null;

  return (
    <section className="glass rounded-[var(--radius-card,16px)] p-4 sm:p-5" aria-labelledby="class-lang-title">
      <h2 id="class-lang-title" className="t-h3">
        {w("wb.lang.title", "Class languages")}
      </h2>
      <p className="t-meta mt-1">
        {w("wb.lang.body", "Setu is for any classroom where the teaching language is not the children's home language, in India or anywhere else.")}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="t-label">{w("wb.lang.teaching", "Teaching language")}</span>
          <input
            className="field mt-1 w-full"
            value={teaching}
            maxLength={LANGUAGE_MAX}
            list="teaching-lang-examples"
            onChange={(e) => {
              setTeaching(e.target.value);
              setState("idle");
            }}
          />
          <datalist id="teaching-lang-examples">
            {TEACHING_LANGUAGE_EXAMPLES.map((l) => (
              <option key={l} value={l} />
            ))}
          </datalist>
        </label>
        <label className="block">
          <span className="t-label">{w("wb.lang.home", "Home language of most children")}</span>
          <input
            className="field mt-1 w-full"
            value={home}
            maxLength={LANGUAGE_MAX}
            placeholder={w("wb.lang.homePh", "Type any language")}
            onChange={(e) => {
              setHome(e.target.value);
              setState("idle");
            }}
          />
        </label>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span className="t-meta">{w("wb.lang.examples", "Examples:")}</span>
        {HOME_LANGUAGE_EXAMPLES.map((l) => (
          <button
            key={l}
            type="button"
            className={`chip ${home === l ? "!border-mint-400/40 !bg-mint-400/10 !text-mint-300" : ""}`}
            aria-pressed={home === l}
            onClick={() => {
              setHome(l);
              setState("idle");
            }}
          >
            {l}
          </button>
        ))}
      </div>
      <p className="t-meta mt-3">
        {w(
          "wb.lang.aiWarn",
          "AI often doesn't know smaller languages well. A home-language word stays an AI draft until you check it, and you can always write or record it yourself.",
        )}
      </p>
      {teaching && teaching.toLowerCase() !== "hindi" && (
        <p className="t-meta mt-1">
          {w("wb.lang.teachingNote", "In this prototype the lessons' second version is Hindi only, so cards start from Hindi and English.")}
        </p>
      )}
      <div className="mt-3 flex items-center gap-3">
        <button type="button" className="btn-primary btn-sm" onClick={save} disabled={state === "saving"}>
          {w("wb.lang.save", "Save languages")}
        </button>
        {state === "saved" && (
          <span className="t-meta" role="status">
            {w("wb.lang.saved", "Saved.")}
          </span>
        )}
        {error && (
          <span className="t-meta text-gold-300" role="alert">
            {error}
          </span>
        )}
      </div>
    </section>
  );
}
