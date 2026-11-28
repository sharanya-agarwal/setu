"use client";

import Link from "next/link";
import { useState } from "react";
import { GlassCard } from "@/components/ui";
import { SubjectIcon, CheckCircleIcon } from "@/components/icons";
import { useSetu } from "@/lib/store";
import { useSubjectName } from "@/lib/use-subject-name";
import { artStudioAllowed, isSubjectShown } from "@/lib/subject-rules";
import { usedSubjectIds } from "@/lib/subject-view";
import { DesignCycle } from "@/components/interactive/design-cycle";
import { FractionBars } from "@/components/interactive/fraction-bars";
import { RatioBar } from "@/components/interactive/ratio-bar";
import { StatesOfMatter } from "@/components/interactive/states-of-matter";
import { round2 } from "@/components/interactive/slider";

/**
 * Interactive lessons — hands-on animated explainers a student manipulates to
 * understand a concept, then checks with a quick question. Original, dependency-free.
 */

const TOPICS = [
  { id: "ratio", subjectId: "math", title: "Ratio bar model", blurb: "Drag the ratio and watch a total split fairly." },
  { id: "fraction", subjectId: "math", title: "Fraction visualiser", blurb: "See a fraction as parts, a decimal and a percentage at once." },
  { id: "particles", subjectId: "science", title: "States of matter", blurb: "Heat the particles and watch a solid melt and boil." },
  { id: "designcycle", subjectId: "design", title: "The MYP design cycle", blurb: "Click around the wheel every designer loops through." },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];

export default function InteractivePage() {
  const [active, setActive] = useState<TopicId>("ratio");
  const { state } = useSetu();
  const subjectNameOf = useSubjectName();
  const p = state.personalization;
  // Design (and its design-cycle explainer) only where the board has Design, or
  // where the student already has Design progress.
  const designShown = isSubjectShown(p, "design", state.grade) || usedSubjectIds(state).has("design");
  const topics = TOPICS.filter((t) => t.subjectId !== "design" || designShown);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/library" className="chip hover:bg-white/15">← Library</Link>
        <h1 className="t-h1">Interactive lessons</h1>
      </div>
      <p className="text-sm text-gray-400">
        Learn by playing. Drag, slide and experiment — these animated lessons teach the idea, then check your understanding.
      </p>

      <div className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`chip cursor-pointer ${active === t.id ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
          >
            <SubjectIcon id={t.subjectId} className="h-4 w-4 shrink-0" />
            {t.title}
          </button>
        ))}
      </div>

      {active === "ratio" && <RatioLesson />}
      {active === "fraction" && <FractionLesson />}
      {active === "particles" && <ParticlesLesson />}
      {active === "designcycle" && <DesignCycleLesson />}
    </div>
  );
}

// The explainers themselves live in src/components/interactive/ so lessons can use
// them too (lesson widgets); this page frames each one with a short note and a check.

// ---------- MYP design cycle (interactive wheel) ----------

function DesignCycleLesson() {
  return (
    <GlassCard className="space-y-4 p-5">
      <p className="text-sm text-gray-300">
        Every MYP Design project moves through four stages — and the stages ARE the assessment criteria A–D.
        Click each part of the wheel.
      </p>
      <DesignCycle />
      <p className="text-xs text-gray-500">
        The arrows go around forever on purpose: evaluating (D) sends you back to inquiring (A) with better questions. That loop is called <b>iteration</b>.
      </p>
      <Check
        prompt="Which stage comes immediately after 'Creating the solution'? (one word)"
        answer="evaluating"
        hint="it's stage D — you test and judge what you built."
      />
    </GlassCard>
  );
}

// ---------- shared check-question ----------

function Check({ prompt, answer, hint }: { prompt: string; answer: string; hint: string }) {
  const [val, setVal] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const ok = () => {
    const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "");
    setResult(norm(val) === norm(answer));
  };
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-2 text-sm font-medium text-white">
        <CheckCircleIcon className="h-4 w-4 shrink-0 text-mint-300" />
        Check yourself
      </div>
      <div className="mt-1 text-sm text-gray-300">{prompt}</div>
      <div className="mt-2 flex gap-2">
        <input
          value={val}
          onChange={(e) => { setVal(e.target.value); setResult(null); }}
          onKeyDown={(e) => e.key === "Enter" && ok()}
          placeholder="Your answer…"
          aria-label="Your answer"
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white focus:border-royal-400 focus:outline-none"
        />
        <button onClick={ok} className="btn-primary min-h-11 !px-4 !py-2 text-sm">Check</button>
      </div>
      {result === true && <div className="mt-2 text-sm text-mint-300">Correct!</div>}
      {result === false && <div className="mt-2 text-sm text-coral-300">Not yet — {hint}</div>}
    </div>
  );
}

// ---------- Ratio bar model ----------

function RatioLesson() {
  const [v, setV] = useState({ a: 3, b: 5, total: 40 });
  const parts = v.a + v.b;
  const per = v.total / parts;
  return (
    <GlassCard className="space-y-4 p-5">
      <RatioBar a={3} b={5} total={40} onChange={setV} />
      <p className="text-xs text-gray-500">
        Notice: change the ratio and the boxes rearrange, but every box always holds the same amount. That&apos;s the secret of ratio sharing — <b>add the parts, find one box, multiply up</b>.
      </p>
      <Check
        prompt={`Share ${v.total} in the ratio ${v.a}:${v.b}. How much does Part A get?`}
        answer={String(round2(per * v.a))}
        hint={`there are ${parts} parts, so one box is ${round2(per)}; A has ${v.a} boxes.`}
      />
    </GlassCard>
  );
}

// ---------- Fraction visualiser ----------

function FractionLesson() {
  const [v, setV] = useState({ numerator: 3, denominator: 4 });
  const pct = Math.round((v.numerator / v.denominator) * 1000) / 10;
  return (
    <GlassCard className="space-y-4 p-5">
      <FractionBars numerator={3} denominator={4} onChange={setV} />
      <p className="text-xs text-gray-500">
        The denominator sets how many equal parts the whole is cut into; the numerator is how many you shade. Same fraction, three ways to write it.
      </p>
      <Check
        prompt={`What is ${v.numerator}/${v.denominator} as a percentage? (just the number)`}
        answer={String(pct)}
        hint={`divide ${v.numerator} by ${v.denominator} and multiply by 100.`}
      />
    </GlassCard>
  );
}

// ---------- States of matter (particle animation) ----------

function ParticlesLesson() {
  return (
    <GlassCard className="space-y-4 p-5">
      <StatesOfMatter temperature={15} />
      <p className="text-xs text-gray-500">
        In a <b>solid</b>, particles only vibrate in a fixed lattice. Add heat and they gain energy: a <b>liquid</b> flows but stays close, and a <b>gas</b> spreads to fill the space. Same particles — more energy.
      </p>
      <Check
        prompt="In which state do particles vibrate but stay in fixed positions?"
        answer="solid"
        hint="it's the coldest state, with a fixed shape."
      />
    </GlassCard>
  );
}
