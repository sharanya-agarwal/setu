"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { EyeIcon, LockIcon, PauseIcon, SpeakerIcon } from "@/components/icons";
import { DEFAULT_COMFORT, comfortVars, type ComfortSize, type ComfortSpacing } from "@/lib/reading-comfort";
import { deviceVoiceFor } from "@/lib/voice";
import { useLanguage } from "@/lib/i18n";
import { StatusChip, usePick, type Bi } from "./bits";

/**
 * 4.3 live preview: reading comfort on a short passage from the demo lesson, using the
 * same size and spacing values as the app (comfortVars), a line-focus band inside the
 * box, and read-aloud on this device's own voice with the spoken word highlighted.
 * Nothing is stored and nothing leaves the browser.
 *
 * Below it, the teacher-only note as the teacher would see it, on fictional demo data.
 */
const PASSAGE: Bi = {
  en: "Rain is the main source of fresh water. Rain fills our rivers, lakes and ponds. Sea water is salty, so we cannot drink it.",
  hi: "वर्षा मीठे पानी का मुख्य स्रोत है। वर्षा से हमारी नदियाँ, झीलें और तालाब भरते हैं। समुद्र का पानी खारा होता है, इसलिए हम उसे पी नहीं सकते।",
};

function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div>
      <p className="t-label">{label}</p>
      <div role="group" aria-label={label} className="mt-1.5 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button key={o.id} type="button" className="pick min-w-[4.5rem] px-3" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
            {o.id === value && <Check className="h-3.5 w-3.5 text-royal-500" aria-hidden="true" />}
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ComfortDemo({ noteBuilt = false }: { noteBuilt?: boolean }) {
  const pick = usePick();
  const { lang } = useLanguage();
  const text = pick(PASSAGE);
  const [size, setSize] = useState<ComfortSize>("normal");
  const [spacing, setSpacing] = useState<ComfortSpacing>("normal");
  const [focus, setFocus] = useState(false);
  const [bandY, setBandY] = useState(40);
  const [speaking, setSpeaking] = useState(false);
  const [word, setWord] = useState<{ at: number; len: number } | null>(null);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  useEffect(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setWord(null);
  }, [lang]);

  const v = comfortVars({ ...DEFAULT_COMFORT, size, spacing });
  const hindi = lang === "hi";
  const style: React.CSSProperties = {
    fontSize: `calc(1.0625rem * ${v["--rc-scale"]})`,
    lineHeight: v["--rc-line"],
    wordSpacing: v["--rc-word"],
    // Devanagari conjuncts break when letters are spaced, so Hindi gets word spacing only (as in the app).
    letterSpacing: hindi ? "0" : v["--rc-letter"],
  };

  function readAloud() {
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (!synth) return setVoiceNote(pick({ en: "This browser has no voice for reading aloud. The text settings still work.", hi: "इस ब्राउज़र में पढ़कर सुनाने की आवाज़ नहीं है। अक्षरों की सेटिंग फिर भी काम करती है।" }));
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      setWord(null);
      return;
    }
    const { voice, hindi: isHindi } = deviceVoiceFor(text);
    if (isHindi && !voice) return setVoiceNote(pick({ en: "This device has no Hindi voice installed, so read-aloud is off for Hindi here.", hi: "इस डिवाइस में हिन्दी आवाज़ नहीं है, इसलिए यहाँ हिन्दी पढ़कर नहीं सुनाई जा सकती।" }));
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || (isHindi ? "hi-IN" : "en-IN");
    u.rate = 0.9;
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      const len = e.charLength || text.slice(e.charIndex).match(/^\S+/)?.[0].length || 1;
      setWord({ at: e.charIndex, len });
    };
    u.onend = u.onerror = () => {
      setSpeaking(false);
      setWord(null);
    };
    setVoiceNote(null);
    setSpeaking(true);
    synth.speak(u);
  }

  const shown =
    word && word.at >= 0 && word.at < text.length ? (
      <>
        {text.slice(0, word.at)}
        <mark className="rounded-[3px] bg-gold-400/25 px-0.5 text-white">{text.slice(word.at, word.at + word.len)}</mark>
        {text.slice(word.at + word.len)}
      </>
    ) : (
      text
    );

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="glass p-4 sm:p-5">
        <p className="t-label">{pick({ en: "Reading comfort, offered to every child", hi: "पढ़ने में आसानी, हर बच्चे के लिए" })}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Seg
            label={pick({ en: "Text size", hi: "अक्षरों का आकार" })}
            value={size}
            onChange={setSize}
            options={[
              { id: "normal", label: pick({ en: "Normal", hi: "सामान्य" }) },
              { id: "large", label: pick({ en: "Large", hi: "बड़ा" }) },
              { id: "larger", label: pick({ en: "Larger", hi: "और बड़ा" }) },
            ]}
          />
          <Seg
            label={pick({ en: "Spacing", hi: "बीच की जगह" })}
            value={spacing}
            onChange={setSpacing}
            options={[
              { id: "normal", label: pick({ en: "Normal", hi: "सामान्य" }) },
              { id: "wide", label: pick({ en: "Wide", hi: "ज़्यादा" }) },
              { id: "wider", label: pick({ en: "Wider", hi: "और ज़्यादा" }) },
            ]}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="pick" aria-pressed={focus} onClick={() => setFocus((f) => !f)}>
            <EyeIcon className="h-4 w-4" />
            {pick({ en: "Line focus", hi: "एक पंक्ति पर ध्यान" })}
          </button>
          <button type="button" className="pick" aria-pressed={speaking} onClick={readAloud}>
            {speaking ? <PauseIcon className="h-4 w-4" /> : <SpeakerIcon className="h-4 w-4" />}
            {speaking ? pick({ en: "Stop", hi: "रोकें" }) : pick({ en: "Read aloud", hi: "पढ़कर सुनाएँ" })}
          </button>
        </div>
        {voiceNote && <p className="t-meta mt-2">{voiceNote}</p>}

        <div
          ref={boxRef}
          className="glass-sunken relative mt-4 overflow-hidden p-4"
          onPointerMove={(e) => {
            if (!focus || !boxRef.current) return;
            const r = boxRef.current.getBoundingClientRect();
            setBandY(Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100)));
          }}
          onPointerDown={(e) => {
            if (!focus || !boxRef.current) return;
            const r = boxRef.current.getBoundingClientRect();
            setBandY(Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100)));
          }}
        >
          <p lang={lang} className="text-white" style={style}>
            {shown}
          </p>
          {focus && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-x-0 top-0 bg-[var(--c-bg)]/70" style={{ height: `calc(${bandY}% - 1.1em)` }} />
              <div className="absolute inset-x-0 bottom-0 bg-[var(--c-bg)]/70" style={{ top: `calc(${bandY}% + 1.1em)` }} />
            </div>
          )}
        </div>
        <p className="t-meta mt-2">
          {pick({
            en: "Read-aloud uses this device's own voice, so it also works without internet once the voice is on the phone. Setu offers wider spacing rather than a special font: ",
            hi: "पढ़कर सुनाना इस डिवाइस की अपनी आवाज़ से होता है, इसलिए फ़ोन में आवाज़ हो तो बिना इंटरनेट भी चलता है। सेतु खास फ़ॉन्ट की जगह ज़्यादा जगह देता है: ",
          })}
          <a href="https://strathprints.strath.ac.uk/97732/" target="_blank" rel="noopener noreferrer" className="text-royal-500 underline underline-offset-2">
            {pick({ en: "a 2026 review found special fonts gave no substantial benefit", hi: "2026 की एक समीक्षा में खास फ़ॉन्ट से कोई बड़ा फ़ायदा नहीं मिला" })}
          </a>
          .
        </p>
      </div>

      {/* What the teacher alone sees */}
      <div className="glass p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <LockIcon className="h-4 w-4 text-[var(--c-muted)]" />
          <p className="t-label">
            {noteBuilt
              ? pick({ en: "Only the teacher sees this", hi: "यह केवल शिक्षक देखती हैं" })
              : pick({ en: "What only the teacher would see (a mock-up)", hi: "जो केवल शिक्षक देखेंगी (नमूना)" })}
          </p>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <StatusChip status={noteBuilt ? "prototype" : "planned"} />
          <span className="chip">{pick({ en: "Fictional demo child", hi: "काल्पनिक डेमो बच्चा" })}</span>
        </div>
        <div className="glass-sunken mt-3 p-3">
          <p className="t-h3">{pick({ en: "Something that might help", hi: "कुछ जो मदद कर सकता है" })}</p>
          <p className="t-body mt-1.5">
            {pick({
              en: "This child gets more right with read-aloud on. It might help to keep read-aloud on and try shorter passages. If you're still worried, your school's special educator can help.",
              hi: "यह बच्चा पढ़कर सुनाने के साथ ज़्यादा सवाल सही करता है। पढ़कर सुनाना चालू रखना और छोटे हिस्से देना मदद कर सकता है। अगर फिर भी चिंता हो, तो आपके स्कूल के विशेष शिक्षक मदद कर सकते हैं।",
            })}
          </p>
        </div>
        <ul className="t-meta mt-3 list-disc space-y-1 pl-5">
          <li>{pick({ en: "Compares the child with themselves (read-aloud on and off), never with classmates.", hi: "बच्चे की तुलना उसी से होती है (पढ़कर सुनाना चालू और बंद), कभी सहपाठियों से नहीं।" })}</li>
          <li>{pick({ en: "Names no condition and is not a screening. The child never sees it or any score.", hi: "किसी स्थिति का नाम नहीं लेता और यह जाँच (स्क्रीनिंग) नहीं है। बच्चा इसे या कोई अंक कभी नहीं देखता।" })}</li>
          <li>{pick({ en: "Appears only with a parent's consent and enough answers both ways. The cut-off is a guess still to be tested.", hi: "केवल अभिभावक की सहमति और दोनों तरह के पर्याप्त जवाब होने पर दिखता है। सीमा अभी एक अनुमान है, जिसे परखना बाकी है।" })}</li>
          <li>{pick({ en: "The teacher can dismiss it.", hi: "शिक्षक इसे हटा सकती हैं।" })}</li>
        </ul>
      </div>
    </div>
  );
}
