"use client";

import { useSetu } from "@/lib/store";
import { learningLanguage, studentBand } from "@/lib/band";
import { useT } from "@/lib/i18n";
import { GlassCard } from "@/components/ui";
import type { GradeBand, LanguageId } from "@/lib/types";
import { getSubject } from "@/content";

/**
 * Which language the student is learning in Language Acquisition.
 *
 * The subject shipped as Spanish with no picker at all, so a CBSE student taking
 * Hindi as their second language was taught Spanish greetings and there was nothing
 * they could do about it. Changing this re-points every list of units — lessons,
 * flashcards, summaries, worksheets, word match — because they all filter through
 * the same helper.
 *
 * `available: false` lists a language whose lessons aren't written yet. It shows as
 * "Coming soon" and can't be picked: choosing it would empty every Language
 * Acquisition list at once, which is worse than not offering it. Flip the flag when
 * its units (tagged `language: "<id>"`) land. `onlyWhereWritten` narrows that to the
 * grade bands that have its units (French: Grades 6-10 so far).
 */

export const LANGUAGE_OPTIONS: {
  id: LanguageId;
  label: string;
  native: string;
  note: string;
  available: boolean;
  /**
   * Only offer it to bands that actually have its units. French is written for
   * Grades 6-10 so far; a Grade 3 or Grade 11 student who picked it would get an
   * empty subject, so for them it stays "Coming soon" with an honest note.
   */
  onlyWhereWritten?: boolean;
}[] = [
  { id: "spanish", label: "Spanish", native: "Español", note: "Greetings to exam essays", available: true },
  { id: "hindi", label: "Hindi", native: "हिन्दी", note: "Devanagari from scratch", available: true },
  { id: "english", label: "English", native: "English", note: "As an additional language", available: true },
  { id: "french", label: "French", native: "Français", note: "Greetings to exam writing", available: true, onlyWhereWritten: true },
];

/** Bands that have at least one unit teaching `lang`, read from the real content. */
function bandsWithUnits(lang: LanguageId): Set<GradeBand> {
  const units = getSubject("language")?.units ?? [];
  return new Set(units.filter((u) => u.language === lang && u.band).map((u) => u.band as GradeBand));
}

export function LanguagePicker({ compact = false }: { compact?: boolean }) {
  const { state, update } = useSetu();
  const t = useT();
  const current = learningLanguage(state);
  const band = studentBand(state);
  const soon = t("language.comingSoon", "Coming soon");

  /** Available at all, and (for languages still being written) written for this band. */
  const pickable = (o: (typeof LANGUAGE_OPTIONS)[number]) =>
    o.available && (!o.onlyWhereWritten || bandsWithUnits(o.id).has(band));
  /** Available in general but not yet for this student's grade. */
  const notForGrade = (o: (typeof LANGUAGE_OPTIONS)[number]) => o.available && !pickable(o);

  function choose(id: LanguageId) {
    const o = LANGUAGE_OPTIONS.find((x) => x.id === id);
    if (!o || !pickable(o)) return;
    update((s) => ({ ...s, personalization: { ...s.personalization, language: id } }));
  }

  const buttons = LANGUAGE_OPTIONS.map((o) => {
    const available = pickable(o);
    const active = current === o.id;
    const disabled = !available && !active;
    return (
      <button
        key={o.id}
        type="button"
        onClick={() => choose(o.id)}
        aria-pressed={active}
        disabled={disabled}
        className={
          compact
            ? `chip ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${active ? "!border-royal-400 !bg-royal-500/15 !text-white" : ""}`
            : `flex-1 rounded-[var(--radius-control)] border p-4 text-left transition ${
                active
                  ? "border-royal-400 bg-royal-500/10"
                  : disabled
                    ? "cursor-not-allowed border-dashed border-[var(--hairline)] opacity-70"
                    : "border-[var(--hairline)] hover:border-[var(--hairline-strong)]"
              }`
        }
      >
        {compact ? (
          <>
            {o.native}
            {o.native !== o.label && <span className="ml-1 text-gray-500">({o.label})</span>}
            {!available && <span className="ml-1 text-gray-500">· {soon}</span>}
          </>
        ) : (
          <>
            <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
              {o.native}
              {!available && (
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-gray-300">{soon}</span>
              )}
            </span>
            <span className="block text-xs text-gray-500">
              {available
                ? o.native === o.label
                  ? o.note
                  : `${o.label} · ${o.note}`
                : notForGrade(o)
                  ? `${o.label} · ${t("language.frenchNotYourGrade", "French lessons for your grade are still being written. Grades 6-10 have them now.")}`
                  : `${o.label} · ${t("language.soonNote", "Lessons are being written — you can't pick it just yet.")}`}
            </span>
          </>
        )}
      </button>
    );
  });

  if (compact) return <div className="flex flex-wrap gap-1.5">{buttons}</div>;

  return (
    <GlassCard className="p-5">
      <div className="t-h2">{t("language.whichLanguage", "Which language are you learning?")}</div>
      <p className="mt-1 text-sm text-gray-500">
        {t("language.pickerHelp", "This changes the units, flashcards and practice you get in this subject.")}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">{buttons}</div>
    </GlassCard>
  );
}
