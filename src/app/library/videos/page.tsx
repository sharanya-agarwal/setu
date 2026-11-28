"use client";

import Link from "next/link";
import { useSetu } from "@/lib/store";
import { curriculumFor } from "@/lib/curriculum";
import { useSubjectName } from "@/lib/use-subject-name";
import { GlassCard, SectionTitle } from "@/components/ui";
import { SubjectIcon, VideoIcon, LinkIcon, ExternalIcon } from "@/components/icons";
import type { SubjectId } from "@/lib/types";

interface VideoLink {
  name: string;
  source: string;
  url: string;
  note: string;
}

const VIDEOS: Partial<Record<SubjectId, VideoLink[]>> = {
  math: [
    { name: "Khan Academy — Math", source: "Khan Academy", url: "https://www.khanacademy.org/math", note: "Full video courses by topic and grade" },
    { name: "3Blue1Brown", source: "YouTube", url: "https://www.youtube.com/@3blue1brown", note: "Beautiful visual intuition for maths" },
    { name: "Corbettmaths", source: "YouTube", url: "https://www.youtube.com/@corbettmaths", note: "Short topic videos + practice" },
  ],
  science: [
    { name: "Khan Academy — Science", source: "Khan Academy", url: "https://www.khanacademy.org/science", note: "Physics, chemistry, biology courses" },
    { name: "PhET Simulations", source: "PhET", url: "https://phet.colorado.edu/", note: "Interactive science you can play with" },
    { name: "CrashCourse", source: "YouTube", url: "https://www.youtube.com/@crashcourse", note: "Fast, engaging science overviews" },
  ],
  english: [
    { name: "Khan Academy — Grammar", source: "Khan Academy", url: "https://www.khanacademy.org/humanities/grammar", note: "Grammar and language mechanics" },
    { name: "CrashCourse — Literature", source: "YouTube", url: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtOeEc9ME62zTfqc0h6Pe8vb", note: "How to read and analyse literature" },
  ],
  societies: [
    { name: "CrashCourse — World History", source: "YouTube", url: "https://www.youtube.com/@crashcourse", note: "History, geography and civics" },
    { name: "National Geographic Education", source: "NatGeo", url: "https://education.nationalgeographic.org/", note: "Geography and the natural world" },
  ],
};

// Names come from the student's board (subject-rules.ts): "Individuals & Societies"
// is IB's name for what CBSE calls Social Science and ICSE History, Civics & Geography.
const SUBJECT_META: SubjectId[] = ["math", "science", "english", "societies"];

export default function VideosPage() {
  const { state } = useSetu();
  const cfg = curriculumFor(state.personalization);
  const subjectNameOf = useSubjectName();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/library" className="chip hover:bg-white/15">← Library</Link>
        <h1 className="t-h1">Video library</h1>
      </div>
      <p className="text-sm text-gray-400">
        Hand-picked free video lessons. These are third-party resources curated by Setu — they open on the provider&apos;s site.
      </p>

      {SUBJECT_META.map((id) => (
        <section key={id} className="space-y-2">
          <SectionTitle className="flex items-center gap-2">
            <SubjectIcon id={id} className="h-5 w-5 shrink-0 text-royal-300" />
            {subjectNameOf(id)}
          </SectionTitle>
          {(VIDEOS[id] ?? []).map((v) => (
            <a key={v.url} href={v.url} target="_blank" rel="noopener noreferrer">
              <GlassCard hover className="mb-2 flex items-center gap-4 p-4">
                <VideoIcon className="h-5 w-5 shrink-0 text-electric-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-electric-400">{v.name}</div>
                  <div className="text-xs text-gray-400">{v.note}</div>
                </div>
                <span className="chip inline-flex items-center gap-1 text-gray-400">Watch on {v.source} <ExternalIcon className="h-3 w-3" /></span>
              </GlassCard>
            </a>
          ))}
        </section>
      ))}

      <section className="space-y-2">
        <SectionTitle>{cfg.short} curriculum resources</SectionTitle>
        {cfg.resources.map((r) => (
          <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">
            <GlassCard hover className="mb-2 flex items-center gap-4 p-4">
              <LinkIcon className="h-5 w-5 shrink-0 text-electric-400" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-electric-400">{r.name}</div>
                <div className="text-xs text-gray-400">{r.note}</div>
              </div>
              <ExternalIcon className="h-4 w-4 shrink-0 text-gray-500" />
            </GlassCard>
          </a>
        ))}
      </section>
    </div>
  );
}
