"use client";

import { useLanguage } from "@/lib/i18n";
import { ExternalIcon } from "@/components/icons";

/**
 * Small shared pieces of the signed-out home page.
 *
 * The page's words sit beside the markup as { en, hi } pairs (like the word bridge's
 * own strings) rather than in the shared dictionary, so the English and the Hindi of
 * each sentence can be read and checked together.
 */
export type Bi = { en: string; hi: string };

export function usePick() {
  const { lang } = useLanguage();
  return (b: Bi) => (lang === "hi" ? b.hi : b.en);
}

export type Status = "real" | "simulated" | "prototype" | "ai" | "guess" | "out" | "planned";

const STATUS: Record<Status, { label: Bi; cls: string }> = {
  real: { label: { en: "Real", hi: "असली" }, cls: "bg-mint-400/10 text-mint-300 border-mint-400/30" },
  simulated: { label: { en: "Simulated", hi: "नकली (सिम्युलेटेड)" }, cls: "bg-electric-500/10 text-electric-400 border-electric-400/30" },
  prototype: { label: { en: "Prototype, not validated", hi: "प्रोटोटाइप, जाँचा नहीं गया" }, cls: "bg-gold-400/10 text-gold-300 border-gold-400/30" },
  ai: { label: { en: "AI draft", hi: "AI का मसौदा" }, cls: "bg-electric-500/10 text-electric-400 border-electric-400/30" },
  guess: { label: { en: "Guess", hi: "अनुमान" }, cls: "bg-gold-400/10 text-gold-300 border-gold-400/30" },
  out: { label: { en: "Left out on purpose", hi: "जानबूझकर शामिल नहीं" }, cls: "" },
  planned: { label: { en: "Planned, not built yet", hi: "योजना में, अभी बना नहीं" }, cls: "bg-coral-400/10 text-coral-300 border-coral-400/30" },
};

export function StatusChip({ status, children }: { status: Status; children?: React.ReactNode }) {
  const pick = usePick();
  const s = STATUS[status];
  return <span className={`chip ${s.cls}`}>{children ?? pick(s.label)}</span>;
}

/** One source: name and link, the exact words, and when it was opened. */
export interface Source {
  name: string;
  url: string;
  quote: string;
}

export function SourceLine({ source }: { source: Source }) {
  const pick = usePick();
  return (
    <p className="t-meta mt-2">
      <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-royal-500 underline underline-offset-2">
        {source.name}
        <ExternalIcon className="h-3 w-3" />
      </a>
      <span className="block" lang="en">
        &ldquo;{source.quote}&rdquo;
      </span>
      <span className="block">{pick({ en: "Opened 28 Nov 2026.", hi: "28 नवंबर 2026 को खोला गया।" })}</span>
    </p>
  );
}

/** A "what is real / what is simulated" row under each feature. */
export function HonestyList({ rows }: { rows: { status: Status; text: Bi }[] }) {
  const pick = usePick();
  return (
    <ul className="row-list mt-4">
      {rows.map((r) => (
        <li key={r.text.en} className="flex flex-col items-start gap-1.5 py-2.5 sm:flex-row sm:gap-3">
          <span className="shrink-0 sm:w-[11rem]">
            <StatusChip status={r.status} />
          </span>
          <span className="t-body min-w-0">{pick(r.text)}</span>
        </li>
      ))}
    </ul>
  );
}
