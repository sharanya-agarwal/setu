"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSetu } from "@/lib/store";
import { studentBand } from "@/lib/band";
import { hasReaders } from "@/content/readers";
import { useCapabilities } from "@/lib/capabilities";
import { useT } from "@/lib/i18n";
import { curriculumText } from "@/lib/curriculum-text";
import { practiceFrameFor } from "@/lib/curriculum";
import { artStudioAllowed, isSubjectShown } from "@/lib/subject-rules";
import { usedSubjectIds } from "@/lib/subject-view";
import { GlassCard } from "@/components/ui";
import {
  ActivityIcon,
  BookIcon,
  CardIcon,
  FileIcon,
  GamepadIcon,
  type IconProps,
  NotebookIcon,
  DesignIcon,
  PaletteIcon,
  TargetIcon,
  VideoIcon,
} from "@/components/icons";

/**
 * `juniorOnly` tiles are hidden from senior students. The reading shelf is levelled
 * picture-book-to-chapter-book material; offering it to a Grade 11 student is not a
 * neutral extra option, it reads as being talked down to.
 *
 * `gate` ties a tile to who it is for: the tap-to-colour Art studio is a Grades
 * 1-2 activity (older students get artwork feedback on the Arts page), and the
 * Design studio belongs to Design, an IB MYP subject no other board has.
 */
const TILES: {
  href: string | null;
  Icon: (p: IconProps) => React.ReactElement;
  /** Stable id used to look up the translated name/blurb. */
  slug: string;
  name: string;
  blurb: string;
  juniorOnly?: boolean;
  /** Hide unless the server reports this capability. */
  needs?: "ai" | "vision";
  gate?: "artStudio" | "design";
}[] = [
  { href: "/library/readers", Icon: BookIcon, slug: "readers", name: "Reading shelf", blurb: "Levelled short books — read along, or have them read aloud.", juniorOnly: true },
  { href: "/library/interactive", Icon: GamepadIcon, slug: "interactive", name: "Interactive lessons", blurb: "Hands-on animated explainers you learn by playing with." },
  { href: "/library/flashcards", Icon: CardIcon, slug: "flashcards", name: "Flashcards", blurb: "Flip through key terms and questions, spaced for recall." },
  { href: "/library/summaries", Icon: FileIcon, slug: "summaries", name: "Revision summaries", blurb: "One-page distilled notes for every lesson — printable." },
  { href: "/library/misconceptions", Icon: TargetIcon, slug: "misconceptions", name: "Common mistakes", blurb: "The traps students fall into most — know them, avoid them." },
  { href: "/resources", Icon: NotebookIcon, slug: "resources", name: "Notes & links", blurb: "Full lesson notes, your notebook, and curated sites." },
  { href: "/library/worksheets", Icon: FileIcon, slug: "worksheets", name: "Worksheets & papers", blurb: "Generate printable practice papers and quick quizzes." },
  { href: "/library/videos", Icon: VideoIcon, slug: "videos", name: "Video library", blurb: "Hand-picked free video lessons per subject." },
];

export default function LibraryPage() {
  const { state } = useSetu();
  const t = useT();
  // The library is built from the lessons, so it carries the lessons' honest frame:
  // the board's name only for IB MYP (beta), General practice otherwise.
  const cfg = practiceFrameFor(state.personalization);
  const caps = useCapabilities();
  const p = state.personalization;
  // Design shows where the board has it, or where the student already has Design
  // progress (so a rule change never strands their work).
  const designShown = isSubjectShown(p, "design", state.grade) || usedSubjectIds(state).has("design");
  const tiles = TILES.filter(
    (tile) =>
      (!tile.juniorOnly || hasReaders(studentBand(state))) &&
      (!tile.needs || caps[tile.needs]) &&
      (tile.gate !== "artStudio" || artStudioAllowed(p, state.grade)) &&
      (tile.gate !== "design" || designShown)
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="t-h1">{t("page.library", "Learning library")}</h1>
        <p className="t-body mt-2.5 max-w-2xl">
          {t(
            "library.intro",
            "More than a chatbot — flashcards, summaries, worksheets and videos, all built from your lessons."
          )}
        </p>
        <span className="chip mt-3">
          {cfg.short} · {curriculumText(t, cfg, "tagline")}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile, i) => {
          const inner = (
            <GlassCard hover={!!tile.href} className="flex h-full flex-col p-5">
              <span className="text-royal-300"><tile.Icon className="h-7 w-7" /></span>
              <div className="t-h3 mt-3">{t(`library.tile.${tile.slug}.name`, tile.name)}</div>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-500">{t(`library.tile.${tile.slug}.blurb`, tile.blurb)}</p>
              <div className="mt-4 text-xs font-medium text-royal-300">{tile.href ? t("library.open", "Open →") : t("library.comingSoon", "Coming soon")}</div>
            </GlassCard>
          );
          return (
            <motion.div key={tile.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              {tile.href ? <Link href={tile.href} className="block h-full">{inner}</Link> : <div className="h-full opacity-70">{inner}</div>}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
