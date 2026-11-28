"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SUBJECTS, allLessons } from "@/content";
import { useSetu } from "@/lib/store";
import { pickedSubjectId, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { useSubjectName } from "@/lib/use-subject-name";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { renderRich } from "@/lib/rich";
import { GlassCard, SectionTitle } from "@/components/ui";
import { SubjectIcon, NotebookIcon, PencilIcon, BookIcon, LinkIcon, ExternalIcon } from "@/components/icons";
import type { SubjectId } from "@/lib/types";

const LINKS: Partial<Record<SubjectId, { name: string; url: string; note: string }[]>> = {
  math: [
    { name: "Khan Academy — Grade 7 Math", url: "https://www.khanacademy.org/math/cc-seventh-grade-math", note: "Free video lessons and practice for every topic" },
    { name: "CK-12 Middle School Math", url: "https://www.ck12.org/fbbrowse/list?Subject=Mathematics", note: "Free interactive textbook (FlexBooks)" },
    { name: "Corbettmaths", url: "https://corbettmaths.com/contents/", note: "Short videos + practice questions by topic" },
    { name: "Desmos Graphing Calculator", url: "https://www.desmos.com/calculator", note: "Free online graphing tool" },
    { name: "OpenStax Prealgebra (free textbook)", url: "https://openstax.org/details/books/prealgebra-2e", note: "Complete free textbook, download as PDF" },
  ],
  science: [
    { name: "PhET Interactive Simulations", url: "https://phet.colorado.edu/en/simulations/browse", note: "Run virtual science experiments (circuits, states of matter…)" },
    { name: "CK-12 Science", url: "https://www.ck12.org/fbbrowse/list?Subject=Science", note: "Free interactive science textbooks" },
    { name: "BBC Bitesize KS3 Science", url: "https://www.bbc.co.uk/bitesize/subjects/zng4d2p", note: "Clear revision notes and quick quizzes" },
    { name: "NASA Climate Kids", url: "https://climatekids.nasa.gov/", note: "Energy, climate and Earth science made visual" },
  ],
  english: [
    { name: "Project Gutenberg", url: "https://www.gutenberg.org/", note: "70,000+ free classic books to read online" },
    { name: "CommonLit", url: "https://www.commonlit.org/", note: "Free reading passages with questions" },
    { name: "BBC Bitesize KS3 English", url: "https://www.bbc.co.uk/bitesize/subjects/z3kw2hv", note: "Grammar, writing and literature revision" },
    { name: "Poetry Foundation", url: "https://www.poetryfoundation.org/", note: "Poems and poet biographies" },
    { name: "Purdue OWL", url: "https://owl.purdue.edu/owl/purdue_owl.html", note: "The reference for grammar and citations" },
  ],
  societies: [
    { name: "BBC Bitesize KS3 Geography", url: "https://www.bbc.co.uk/bitesize/subjects/zrw76sg", note: "Biomes, climate, map skills revision" },
    { name: "BBC Bitesize KS3 History", url: "https://www.bbc.co.uk/bitesize/subjects/zk26n39", note: "Medieval history and source skills" },
    { name: "World History Encyclopedia", url: "https://www.worldhistory.org/", note: "Reliable articles on any historical topic" },
    { name: "Our World in Data", url: "https://ourworldindata.org/", note: "Real data and charts for inquiry projects" },
    { name: "National Geographic Education", url: "https://education.nationalgeographic.org/", note: "Geography articles, maps and media" },
  ],
};

const DEFAULT_LINKS = [
  { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free lessons across every subject" },
  // IB students only: an MYP link in a CBSE student's list reads as Setu following MYP for them.
  { name: "IB — Middle Years Programme", url: "https://www.ibo.org/programmes/middle-years-programme/", note: "Official MYP subject guides", ibOnly: true },
  { name: "CK-12", url: "https://www.ck12.org/", note: "Free interactive textbooks" },
];

export default function ResourcesPage() {
  const { state, update } = useSetu();
  // Only the student's own subjects, under their board's names (subject-rules.ts):
  // the raw library list showed Design and "Individuals & Societies" to every board.
  const visibleSubjects = subjectsFor(state.personalization, state.grade, usedSubjectIds(state));
  const subjectNameOf = useSubjectName();
  // The raw pick; the selection is derived so it is always a listed subject
  // (a "math" default would point at nothing for a student who dropped Maths).
  const [activePick, setActive] = useState<SubjectId | null>(null);
  const active = pickedSubjectId(visibleSubjects, activePick);
  const [tab, setTab] = useState<"notes" | "notebook" | "links">("notes");
  const [openLesson, setOpenLesson] = useState<string | null>(null);

  const subject = SUBJECTS.find((s) => s.id === active)!;
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const lessons = allLessons(subject).filter(({ unit }) => unitVisible(unit, band, lang, board));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="t-h1">Resources</h1>
        <p className="t-body mt-2.5 max-w-2xl">
          Revision notes from every lesson, your own notebook, and the best free textbooks & sites on the internet.
        </p>
      </div>

      {/* subject switcher */}
      <div className="flex flex-wrap gap-2">
        {visibleSubjects.map((s) => (
          <button
            key={s.id}
            onClick={() => { setActive(s.id); setOpenLesson(null); }}
            className={`chip cursor-pointer ${active === s.id ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
          >
            <SubjectIcon id={s.id} className="h-4 w-4 shrink-0" />
            {s.name}
          </button>
        ))}
      </div>

      {/* tab switcher */}
      <div className="-mx-4 flex gap-2 overflow-x-auto border-b border-white/10 px-4 pb-0 text-sm sm:mx-0 sm:px-0">
        {([
          ["notes", "Revision notes", NotebookIcon],
          ["notebook", "My notebook", PencilIcon],
          ["links", "Textbooks & links", BookIcon],
        ] as const).map(([key, label, TabIcon]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-t-xl px-4 py-2.5 font-medium transition ${tab === key ? "bg-white/10 text-white" : "text-gray-400 hover:text-gray-200"}`}
          >
            <TabIcon className="h-4 w-4 shrink-0" />
            {label}
          </button>
        ))}
      </div>

      {tab === "notes" && (
        <div className="space-y-3">
          {lessons.map(({ unit, lesson }) => {
            const open = openLesson === lesson.id;
            return (
              <GlassCard key={lesson.id} className="p-5">
                <button onClick={() => setOpenLesson(open ? null : lesson.id)} className="flex w-full items-center gap-3 text-left">
                  <NotebookIcon className="h-5 w-5 shrink-0 text-gray-400" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">{lesson.title}</span>
                    <span className="text-xs text-gray-500">{unit.title}</span>
                  </span>
                  <span className="text-xs text-gray-500">{open ? "▲" : "▼"}</span>
                </button>
                {open && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 space-y-4">
                    {lesson.sections.map((sec, i) => (
                      <div key={i} className="rounded-xl bg-white/5 p-4">
                        <div className="mb-1.5 text-sm font-semibold" style={{ color: subject.accent }}>{sec.title}</div>
                        <div className="text-sm text-gray-300">{renderRich(sec.body)}</div>
                      </div>
                    ))}
                    {lesson.vocabulary && lesson.vocabulary.length > 0 && (
                      <div className="rounded-xl bg-white/5 p-4">
                        <div className="mb-2 text-sm font-semibold text-gold-300">Key vocabulary</div>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {lesson.vocabulary.map((v) => (
                            <div key={v.term} className="text-xs text-gray-400">
                              <span className="font-semibold text-gray-200">{v.term}</span> — {v.definition}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </GlassCard>
            );
          })}
        </div>
      )}

      {tab === "notebook" && (
        <GlassCard className="space-y-3 p-5">
          <SectionTitle className="flex items-center gap-2">
            <SubjectIcon id={subject.id} className="h-5 w-5 shrink-0 text-royal-300" />
            My {subjectNameOf(subject.id, subject.name)} notebook
          </SectionTitle>
          <p className="text-xs text-gray-500">
            Your personal notes — saved to your account automatically as you type.
          </p>
          <textarea
            value={state.notes[subject.id] ?? ""}
            onChange={(e) => update((s) => ({ ...s, notes: { ...s.notes, [subject.id]: e.target.value } }))}
            placeholder={`Write anything — formulas to remember, teacher's tips, things to ask Setu about…`}
            rows={14}
            className="w-full resize-y rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
          />
        </GlassCard>
      )}

      {tab === "links" && (
        <div className="space-y-3">
          <p className="text-xs text-gray-500">
            Hand-picked free and legal resources — real textbooks, simulations and reading libraries that pair well with your Setu lessons.
          </p>
          {(LINKS[active] ?? DEFAULT_LINKS.filter((l) => !("ibOnly" in l) || board === "ib")).map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
              <GlassCard hover className="mb-2 flex items-center gap-4 p-4">
                <LinkIcon className="h-5 w-5 shrink-0 text-electric-400" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-electric-400">{l.name}</span>
                  <span className="text-xs text-gray-400">{l.note}</span>
                </span>
                <ExternalIcon className="h-4 w-4 shrink-0 text-gray-500" />
              </GlassCard>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
