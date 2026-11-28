"use client";

import { useState } from "react";
import { CheckCircleIcon, SpeakerIcon } from "@/components/icons";
import { StatusChip, usePick } from "./bits";

/**
 * 4.1 live preview: the Both-languages view of three sentences from the demo
 * lesson ("Water: sources, uses and saving water"; the third is shortened), with its
 * key terms tappable.
 *
 * The meanings shown are the lesson's own word list (Hindi and English), not AI text,
 * so nothing unchecked is shown here. The card a child sees in the app is the one
 * their teacher approved, and it adds a plain-Hindi explanation and an example.
 */
interface Term {
  id: string;
  hi: string;
  en: string;
  hiMeaning: string;
  enMeaning: string;
}

const TERMS: Term[] = [
  { id: "source", hi: "स्रोत", en: "source", hiMeaning: "वह जगह जहाँ से पानी आता है, जैसे वर्षा या नदी।", enMeaning: "The place water comes from, like rain or a river." },
  { id: "well", hi: "कुओं", en: "Wells", hiMeaning: "कुआँ: ज़मीन में खोदा गया गहरा गड्ढा, जिससे ज़मीन के अंदर के पानी तक पहुँचा जाता है।", enMeaning: "Well: a deep hole dug in the ground to reach water underground." },
  { id: "vapour", hi: "जलवाष्प", en: "water vapour", hiMeaning: "गैस के रूप में पानी, जो पानी को गरम करने पर बनता है।", enMeaning: "Water in the form of a gas, made when water is heated." },
];

/** Sentences as runs of plain text and term ids, Hindi and English, from the lesson. */
const LINES: { hi: (string | { t: string })[]; en: (string | { t: string })[] }[] = [
  { hi: ["वर्षा मीठे पानी का मुख्य ", { t: "source" }, " है।"], en: ["Rain is the main ", { t: "source" }, " of fresh water."] },
  { hi: [{ t: "well" }, " और झरनों में वह पानी होता है जो ज़मीन के अंदर रिस गया है।"], en: [{ t: "well" }, " and springs hold water that has soaked into the ground."] },
  { hi: ["गरम करने पर पानी ", { t: "vapour" }, " या भाप बन जाता है।"], en: ["When it is heated, water becomes a gas: ", { t: "vapour" }, " or steam."] },
];

export default function WordDemo() {
  const pick = usePick();
  const [open, setOpen] = useState<string>("vapour");
  const term = TERMS.find((t) => t.id === open) ?? TERMS[2];

  const run = (parts: (string | { t: string })[], lang: "hi" | "en") =>
    parts.map((p, i) => {
      if (typeof p === "string") return <span key={i}>{p}</span>;
      const t = TERMS.find((x) => x.id === p.t)!;
      const on = t.id === open;
      return (
        <button
          key={i}
          type="button"
          onClick={() => setOpen(t.id)}
          aria-pressed={on}
          className={`rounded-[4px] px-0.5 font-medium underline decoration-2 underline-offset-4 ${
            on ? "bg-royal-500/10 text-royal-500 decoration-royal-500" : "decoration-royal-500/50 hover:decoration-royal-500"
          }`}
        >
          {lang === "hi" ? t.hi : t.en}
        </button>
      );
    });

  return (
    <div className="glass p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="t-label">{pick({ en: "Both languages, side by side", hi: "दोनों भाषाएँ, साथ-साथ" })}</p>
        <span className="t-meta">{pick({ en: "Tap an underlined word", hi: "रेखांकित शब्द पर टैप करें" })}</span>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div lang="hi" className="glass-sunken space-y-2 p-3 text-[1.0625rem] leading-[1.8] text-white">
          {LINES.map((l, i) => (
            <p key={i}>{run(l.hi, "hi")}</p>
          ))}
        </div>
        <div lang="en" className="glass-sunken space-y-2 p-3 text-[1rem] leading-[1.7] text-[var(--c-text)]">
          {LINES.map((l, i) => (
            <p key={i}>{run(l.en, "en")}</p>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-[var(--radius-card)] border border-[var(--hairline-strong)] p-4" aria-live="polite">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span lang="hi" className="font-display text-[1.5rem] font-semibold leading-tight text-white">
            {term.id === "well" ? "कुआँ" : term.hi}
          </span>
          <span lang="en" className="t-body">
            {term.id === "well" ? "well" : term.en}
          </span>
        </div>
        <p lang="hi" className="mt-2 text-[1rem] leading-[1.7] text-white">
          {term.hiMeaning}
        </p>
        <p lang="en" className="t-meta mt-1">
          {term.enMeaning}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="chip">
            <CheckCircleIcon className="h-3.5 w-3.5" />
            {pick({ en: "From the lesson's word list", hi: "पाठ के शब्दकोश से" })}
          </span>
          <span className="chip">
            <SpeakerIcon className="h-3.5 w-3.5" />
            {pick({ en: "In the app: the teacher's own clip of the home-language word", hi: "ऐप में: घर की भाषा का शब्द, शिक्षक की अपनी आवाज़ में" })}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <p className="t-label">{pick({ en: "How a card reaches a child in the app", hi: "ऐप में कार्ड बच्चे तक कैसे पहुँचता है" })}</p>
        <ol className="mt-2 grid gap-2 sm:grid-cols-3">
          <li className="glass-sunken p-3">
            <StatusChip status="ai">{pick({ en: "AI draft, not yet checked", hi: "AI का मसौदा, अभी जाँचा नहीं गया" })}</StatusChip>
            <p className="t-meta mt-2">{pick({ en: "The AI drafts a plain-Hindi explanation and an everyday example for each key term.", hi: "AI हर मुख्य शब्द के लिए आसान हिन्दी में अर्थ और रोज़ की ज़िंदगी का एक उदाहरण लिखता है।" })}</p>
          </li>
          <li className="glass-sunken p-3">
            <span className="chip">{pick({ en: "Teacher checks", hi: "शिक्षक जाँचती हैं" })}</span>
            <p className="t-meta mt-2">{pick({ en: "The teacher fixes, approves or rejects each card. She can record the home-language word in her own voice.", hi: "शिक्षक हर कार्ड को सुधारती, मंज़ूर करती या हटाती हैं। वे घर की भाषा का शब्द अपनी आवाज़ में रिकॉर्ड कर सकती हैं।" })}</p>
          </li>
          <li className="glass-sunken p-3">
            <span className="chip bg-mint-400/10 text-mint-300">{pick({ en: "Child sees it", hi: "बच्चा देखता है" })}</span>
            <p className="t-meta mt-2">{pick({ en: "Only approved cards reach children, still tagged as checked by the teacher.", hi: "केवल मंज़ूर कार्ड ही बच्चों तक पहुँचते हैं, \"शिक्षक ने जाँचा\" के निशान के साथ।" })}</p>
          </li>
        </ol>
      </div>
    </div>
  );
}
