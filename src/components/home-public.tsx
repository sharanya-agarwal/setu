"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpenText, Languages, School } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-frame";
import { LANGS, useLanguage } from "@/lib/i18n";
import { ArrowRightIcon, ExternalIcon } from "@/components/icons";
import { StatusChip, usePick, type Bi, type Status } from "@/components/landing/bits";
import { DemoButtons } from "@/components/landing/demo-login";

/**
 * The signed-out home page. Deliberately short: one headline, one sentence, two ways
 * into the demo, and one card per tool (one line, one screenshot, one sourced line of
 * evidence, and a tag where something is simulated or AI-drafted). Everything else
 * (the worked example, all sources with their exact words, how it works, what is real
 * and what is not, the biggest risk) lives on /about, linked once at the bottom.
 *
 * Screenshots in public/landing are of the running app with the fictional demo class.
 */

interface Card {
  id: string;
  brief: string;
  icon: React.ReactNode;
  title: Bi;
  line: Bi;
  tag?: { status: Status; text: Bi };
  shot: { src: string; alt: Bi; focus: "top" | "bottom" };
  evidence: { text: Bi; source: string; url: string };
}

const CARDS: Card[] = [
  {
    id: "language",
    brief: "4.1",
    icon: <Languages className="h-5 w-5" aria-hidden />,
    title: { en: "Language", hi: "भाषा" },
    line: {
      en: "Word cards for the hard words, in the teaching language and the child's home language. The teacher checks every card and can record the word in her own voice.",
      hi: "कठिन शब्दों के लिए शब्द कार्ड, पढ़ाई की भाषा और बच्चे की घर की भाषा में। शिक्षक हर कार्ड जाँचती हैं और शब्द अपनी आवाज़ में रिकॉर्ड कर सकती हैं।",
    },
    tag: { status: "ai", text: { en: "AI drafts, the teacher approves", hi: "AI मसौदा बनाता है, शिक्षक मंज़ूर करती हैं" } },
    shot: {
      src: "/landing/word-card.png",
      alt: {
        en: "A child's phone showing a Hindi lesson with underlined words, and the word card for कुआँ (well): its English word, a simple explanation, and a button to hear the teacher's voice in Halbi.",
        hi: "बच्चे का फ़ोन: रेखांकित शब्दों वाला हिन्दी पाठ, और कुआँ का शब्द कार्ड: अंग्रेज़ी शब्द, आसान अर्थ, और हल्बी में शिक्षक की आवाज़ सुनने का बटन।",
      },
      focus: "bottom",
    },
    evidence: {
      text: {
        en: "By one estimate, up to 40% of people worldwide don't get an education in a language they understand.",
        hi: "एक अनुमान के अनुसार, दुनिया के 40% तक लोगों को ऐसी भाषा में शिक्षा नहीं मिलती जिसे वे समझते हैं।",
      },
      source: "UNESCO, 2016",
      url: "https://www.allinschool.org/media/1986/file/Paper-OOSCI-if%20you-dont-understand-how-can-you-learn-2016-en.pdf",
    },
  },
  {
    id: "closures",
    brief: "4.2",
    icon: <School className="h-5 w-5" aria-hidden />,
    title: { en: "School closed", hi: "स्कूल बंद" },
    line: {
      en: "See who hasn't been reached, then send each level group one SMS in the parents' language, with a call script. Saved lessons keep working offline.",
      hi: "देखें किनसे संपर्क नहीं हुआ, फिर हर स्तर के समूह को अभिभावकों की भाषा में एक SMS और कॉल की बातें भेजें। सहेजे गए पाठ बिना इंटरनेट चलते रहते हैं।",
    },
    tag: { status: "simulated", text: { en: "Simulated: no SMS is really sent", hi: "सिम्युलेशन: कोई SMS सच में नहीं जाता" } },
    shot: {
      src: "/landing/school-closed.png",
      alt: {
        en: "The teacher's School closed kit on a phone: a notice that sending is simulated, the parents' language set to Hindi, and a short SMS for the children who are just starting out.",
        hi: "फ़ोन पर शिक्षक की स्कूल-बंद किट: सूचना कि भेजना सिम्युलेशन है, अभिभावकों की भाषा हिन्दी, और शुरुआती बच्चों के लिए एक छोटा SMS।",
      },
      focus: "top",
    },
    evidence: {
      text: {
        en: "Heatwaves disrupted schooling for at least 118 million children in five Asian countries in April 2024 alone.",
        hi: "केवल अप्रैल 2024 में लू ने पाँच एशियाई देशों में कम से कम 11.8 करोड़ बच्चों की पढ़ाई बाधित की।",
      },
      source: "UNICEF, Learning Interrupted",
      url: "https://files.eric.ed.gov/fulltext/ED672677.pdf",
    },
  },
  {
    id: "reading",
    brief: "4.3",
    icon: <BookOpenText className="h-5 w-5" aria-hidden />,
    title: { en: "Reading", hi: "पढ़ना" },
    line: {
      en: "Bigger text, wider spacing, line focus and read-aloud for every child, offered as comfort settings, never as a label.",
      hi: "हर बच्चे के लिए बड़े अक्षर, ज़्यादा जगह, एक पंक्ति पर ध्यान और पढ़कर सुनाना, आराम की सुविधा के रूप में, कभी ठप्पे के रूप में नहीं।",
    },
    shot: {
      src: "/landing/reading-comfort.png",
      alt: {
        en: "The Reading comfort panel in a lesson: text size, space between letters, a preview line, read-aloud and line focus.",
        hi: "पाठ में पढ़ने में आसानी का पैनल: अक्षरों का आकार, अक्षरों के बीच जगह, झलक, पढ़कर सुनाना और एक पंक्ति पर ध्यान।",
      },
      focus: "top",
    },
    evidence: {
      text: {
        en: "One review puts dyslexia at about 7% of primary-school children worldwide, and notes that studies define it differently.",
        hi: "एक समीक्षा के अनुसार दुनिया भर में प्राथमिक स्कूल के लगभग 7% बच्चों को डिस्लेक्सिया है, और अध्ययन इसे अलग-अलग तरह से परिभाषित करते हैं।",
      },
      source: "Yang et al., 2022",
      url: "https://europepmc.org/article/PMC/PMC8870220",
    },
  },
];

export default function HomePublic() {
  const pick = usePick();
  const { lang, setLang } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--c-bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-[1120px] px-4 pb-8 pt-10 md:px-6 md:pt-16 lg:px-8">
        {/* Hero: one headline, one sentence, two buttons */}
        <section aria-labelledby="hero-title" className="flex flex-col items-start">
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <p className="t-label">{pick({ en: "Setu (सेतु) means bridge", hi: "सेतु का मतलब है पुल" })}</p>
            <div role="group" aria-label={pick({ en: "Language", hi: "भाषा" })} className="flex gap-2">
              {LANGS.map((l) => (
                <button key={l.id} type="button" className="pick" aria-pressed={lang === l.id} onClick={() => setLang(l.id)} lang={l.id}>
                  {l.native}
                </button>
              ))}
            </div>
          </div>
          <h1 id="hero-title" className="t-display mt-6 max-w-[22ch]">
            {pick({ en: "A bridge between home and school", hi: "घर और स्कूल के बीच एक पुल" })}
          </h1>
          <p className="t-body mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed">
            {pick({
              en: "Setu gives teachers three simple tools for children who don't speak the classroom language, who are cut off when school closes, or who quietly struggle to read.",
              hi: "सेतु शिक्षकों को तीन आसान औज़ार देता है, उन बच्चों के लिए जो कक्षा की भाषा नहीं बोलते, जो स्कूल बंद होने पर छूट जाते हैं, या जो चुपचाप पढ़ने में संघर्ष करते हैं।",
            })}
          </p>
          <div className="mt-8">
            <DemoButtons big />
          </div>
        </section>

        {/* Three tools */}
        <section aria-label={pick({ en: "Three tools", hi: "तीन औज़ार" })} className="mt-16 md:mt-20">
          <ul className="grid gap-6 md:grid-cols-3">
            {CARDS.map((c) => (
              <li key={c.id} id={c.id} className="glass flex flex-col p-5">
                <div className="flex items-center gap-2 text-[var(--c-royal-500)]">
                  {c.icon}
                  <span className="t-label">{pick({ en: `Brief ${c.brief}`, hi: `ब्रीफ़ ${c.brief}` })}</span>
                </div>
                <h2 className="t-h2 mt-2">{pick(c.title)}</h2>
                <p className="t-body mt-1.5">{pick(c.line)}</p>
                {c.tag && (
                  <div className="mt-3">
                    <StatusChip status={c.tag.status}>{pick(c.tag.text)}</StatusChip>
                  </div>
                )}
                <div className="mt-4 overflow-hidden rounded-[12px] border border-[var(--hairline)] bg-[var(--c-bg-deep)]">
                  <Image
                    src={c.shot.src}
                    alt={pick(c.shot.alt)}
                    width={750}
                    height={1400}
                    sizes="(min-width: 768px) 340px, 92vw"
                    className={`aspect-[4/5] w-full object-cover ${c.shot.focus === "bottom" ? "object-bottom" : "object-top"}`}
                  />
                </div>
                <p className="t-meta mt-4">
                  {pick(c.evidence.text)}{" "}
                  <a href={c.evidence.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium text-royal-500 underline underline-offset-2">
                    {c.evidence.source}
                    <ExternalIcon className="h-3 w-3" />
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Global framing, and the one link to the detail */}
        <section className="mt-14 max-w-[62ch]">
          <p className="t-body">
            {pick({
              en: "For any classroom where the teaching language is not the home language. Our worked example: Hindi-medium primary schools in Chhattisgarh, India.",
              hi: "हर उस कक्षा के लिए जहाँ पढ़ाई की भाषा घर की भाषा नहीं है। हमारा उदाहरण: भारत के छत्तीसगढ़ के हिन्दी माध्यम प्राथमिक स्कूल।",
            })}
          </p>
          <Link href="/about" className="btn-text mt-2 inline-flex items-center gap-1 px-0">
            {pick({ en: "Evidence, how it works, and what is simulated", hi: "सबूत, यह कैसे काम करता है, और क्या सिम्युलेशन है" })}
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
