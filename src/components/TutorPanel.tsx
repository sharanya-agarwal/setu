"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSetu } from "@/lib/store";
import { useCapabilities } from "@/lib/capabilities";
import { useT } from "@/lib/i18n";
import { renderInline } from "@/lib/rich";
import { useVoiceInput } from "@/lib/use-voice-input";
import { MicIcon, SendIcon, SparkIcon } from "@/components/icons";
import type { Question } from "@/lib/types";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = ["Give me a nudge", "Explain it differently", "Why does this work?", "Use a real-life example"];

export default function TutorPanel({
  subject,
  lessonTitle,
  question,
}: {
  subject: string;
  lessonTitle: string;
  question?: Question | null;
}) {
  const { state } = useSetu();
  const caps = useCapabilities();
  const t = useT();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [noKey, setNoKey] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const voice = useVoiceInput((said) => setInput((cur) => (cur ? `${cur} ${said}` : said)));

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next,
          apiKey: state.settings.apiKey,
          context: {
            studentName: state.name,
            subject,
            lessonTitle,
            questionPrompt: question?.prompt,
            questionAnswer: question?.answer,
            questionSkill: question?.skill,
            recentMistakes: state.mistakes.slice(0, 5).map((m) => `${m.skill}: ${m.misconception ?? "incorrect answer"}`),
            // So the tutor talks to this student's board and grade. The server prefers
            // the signed-in profile; these only matter when there isn't one.
            curriculum: state.personalization?.curriculum,
            programme: state.personalization?.programme,
            grade: state.grade,
          },
        }),
      });
      const data = await res.json();
      if (data.error === "no-key") {
        setNoKey(true);
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content: t(
              "ai.offlineReply",
              "AI is offline in this demo, so I can't answer yet. The **Hint** button still has step-by-step help for every question.",
            ),
          },
        ]);
      } else if (data.error) {
        // The server already turns provider errors into a short, child-safe sentence.
        setMessages((m) => [...m, { role: "assistant", content: `Hmm, I hit a snag. ${data.error}` }]);
      } else {
        setMessages((m) => [...m, { role: "assistant", content: data.text }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "I couldn't reach the tutor service. Check your connection and try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="glass flex h-full min-h-[420px] flex-col">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <SparkIcon className="h-5 w-5 text-royal-300" />
        <div>
          <div className="text-sm font-semibold text-white">Setu Tutor</div>
          <div className="text-[11px] text-gray-400">Guides you — never just gives answers</div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="space-y-3 text-sm text-gray-400">
            <p>
              Hi{state.name ? ` ${state.name}` : ""}! I'm here while you work. Stuck? Curious? Ask me anything about{" "}
              <span className="text-gray-200">{lessonTitle}</span>.
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)} className="chip cursor-pointer hover:bg-white/15">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "ml-auto bg-royal-600 on-accent"
                  : "border border-white/10 bg-white/[0.04] text-gray-200"
              }`}
            >
              {renderInline(m.content)}
            </motion.div>
          ))}
        </AnimatePresence>
        {busy && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-royal-400" />
            Setu is thinking…
          </div>
        )}
        {(noKey || !caps.ai) && (
          <p role="status" className="t-meta">
            {t("ai.offlineNote", "AI offline in this demo: no AI key is set on this computer. Lessons, hints and practice still work.")}
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-white/10 p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={voice.listening ? "Listening… speak your question" : "Ask Setu anything…"}
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
        />
        {voice.supported && (
          <button
            type="button"
            onClick={voice.toggle}
            aria-label={voice.listening ? "Stop recording" : "Ask by voice"}
            title={voice.listening ? "Stop recording" : "Ask by voice"}
            className={`btn-ghost !px-3 ${voice.listening ? "!border-coral-400/60 !text-coral-300" : ""}`}
          >
            {voice.listening ? (
              <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>
                ●
              </motion.span>
            ) : (
              <MicIcon className="h-[18px] w-[18px]" />
            )}
          </button>
        )}
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send"
          title="Send"
          className="btn-primary flex h-10 w-10 shrink-0 items-center justify-center !p-0"
        >
          <SendIcon className="h-[18px] w-[18px]" />
        </button>
      </form>
    </div>
  );
}
