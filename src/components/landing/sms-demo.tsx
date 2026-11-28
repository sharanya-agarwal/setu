"use client";

import { useState } from "react";
import { SendIcon, WarningIcon } from "@/components/icons";
import { KIT_SMS, SMS_REPLIES, smsParts, smsQuestion } from "@/lib/sms-kit";
import { parseSmsReply } from "@/lib/sms-parse";
import { StatusChip, usePick } from "./bits";

/**
 * 4.2 live preview: a basic phone. It shows the closure SMS the "start" level group
 * gets, and lets the visitor type the parent's reply. The reply goes through Setu's
 * SMS reply reader (parseSmsReply, meant for the SMS endpoint), in the browser.
 *
 * SIMULATED: no SMS gateway, nothing sent, nothing recorded. The page says so.
 */
const TRY = ["1 B", "1b", "१ B", "1 C", "hello"];

type Outcome =
  | { kind: "right" | "wrong"; question: number; option: string; correct: string; reply: string }
  | { kind: "help" | "unknownQuestion"; reply: string };

function readReply(body: string): Outcome {
  const p = parseSmsReply(body);
  if (!p.ok) return { kind: "help", reply: SMS_REPLIES.help };
  const q = smsQuestion(p.question);
  if (!q) return { kind: "unknownQuestion", reply: SMS_REPLIES.unknownQuestion };
  const right = p.option === q.answer;
  return {
    kind: right ? "right" : "wrong",
    question: p.question,
    option: p.option,
    correct: q.answer,
    reply: right ? SMS_REPLIES.right : SMS_REPLIES.wrong(q.answer),
  };
}

export default function SmsDemo({ endpointBuilt = false }: { endpointBuilt?: boolean }) {
  const pick = usePick();
  const [script, setScript] = useState<"hi" | "roman">("hi");
  const [text, setText] = useState("1 B");
  const [sent, setSent] = useState<{ body: string; out: Outcome } | null>(null);
  const message = KIT_SMS.start[script];
  const parts = smsParts(message);

  function send(body: string) {
    setText(body);
    setSent({ body, out: readReply(body) });
  }

  return (
    <div className="glass p-4 sm:p-5">
      <div className="flex items-start gap-2 rounded-[var(--radius-control)] bg-electric-500/10 p-3 text-electric-400" role="note">
        <WarningIcon className="mt-0.5 h-4 w-4 shrink-0" />
        <p className="text-[0.8125rem] leading-snug">
          {pick({
            en: "Simulated: no SMS gateway is connected. Nothing is sent or recorded from this page. The reply is read by Setu's own SMS reply reader, running in your browser.",
            hi: "सिम्युलेशन: कोई SMS गेटवे जुड़ा नहीं है। इस पेज से न कुछ भेजा जाता है, न सहेजा जाता है। जवाब सेतु के अपने SMS-जवाब पढ़ने वाले कोड से, आपके ब्राउज़र में, पढ़ा जाता है।",
          })}
        </p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        {/* The phone */}
        <div className="mx-auto w-full max-w-[15rem] rounded-[1.25rem] border-2 border-[var(--hairline-strong)] bg-[var(--c-sunken)] p-3">
          <div className="rounded-[0.5rem] border border-[var(--hairline-strong)] bg-[var(--c-surface)] p-2.5 font-mono text-[0.75rem] leading-[1.5] text-white">
            <p className="t-meta mb-1">{pick({ en: "From: Setu (school)", hi: "भेजने वाला: सेतु (स्कूल)" })}</p>
            <p lang={script === "hi" ? "hi" : "en"} className={script === "hi" ? "font-sans text-[0.875rem]" : ""}>
              {message}
            </p>
            {sent && (
              <>
                <p className="mt-2 border-t border-[var(--hairline)] pt-2 text-right">
                  <span className="t-meta block">{pick({ en: "Parent replies", hi: "अभिभावक का जवाब" })}</span>
                  {sent.body}
                </p>
                <p lang="hi" className="mt-2 border-t border-[var(--hairline)] pt-2 font-sans text-[0.8125rem]">
                  {sent.out.reply}
                </p>
              </>
            )}
          </div>
          <p className="t-meta mt-2 text-center">
            {pick({ en: `${parts.chars} characters, ${parts.parts} SMS part${parts.parts === 1 ? "" : "s"} (${parts.encoding})`, hi: `${parts.chars} अक्षर, ${parts.parts} SMS भाग (${parts.encoding})` })}
          </p>
        </div>

        {/* Controls and what happened */}
        <div className="min-w-0">
          <div role="group" aria-label={pick({ en: "Message script", hi: "संदेश की लिपि" })} className="flex flex-wrap gap-2">
            <button type="button" className="pick" aria-pressed={script === "hi"} onClick={() => setScript("hi")}>
              {pick({ en: "Hindi (Devanagari)", hi: "हिन्दी (देवनागरी)" })}
            </button>
            <button type="button" className="pick" aria-pressed={script === "roman"} onClick={() => setScript("roman")}>
              {pick({ en: "Hindi in Roman letters", hi: "रोमन अक्षरों में हिन्दी" })}
            </button>
          </div>
          <p className="t-meta mt-2">
            {pick({
              en: "Devanagari needs Unicode SMS (70 characters per part), so the same message in Roman letters costs fewer parts. Both stay under the 160-character limit Setu sets.",
              hi: "देवनागरी के लिए यूनिकोड SMS चाहिए (एक भाग में 70 अक्षर), इसलिए रोमन अक्षरों में वही संदेश कम भागों में जाता है। दोनों सेतु की 160 अक्षरों की सीमा के अंदर हैं।",
            })}
          </p>

          <form
            className="mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <label htmlFor="sms-reply" className="t-label">
              {pick({ en: "Type the parent's reply", hi: "अभिभावक का जवाब लिखें" })}
            </label>
            <div className="mt-1.5 flex gap-2">
              <input id="sms-reply" className="field" value={text} maxLength={40} onChange={(e) => setText(e.target.value)} autoComplete="off" />
              <button type="submit" className="btn-primary shrink-0 px-4">
                <SendIcon className="h-4 w-4" />
                {pick({ en: "Reply", hi: "भेजें" })}
              </button>
            </div>
          </form>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="t-meta self-center">{pick({ en: "Try:", hi: "आज़माएँ:" })}</span>
            {TRY.map((t) => (
              <button key={t} type="button" className="chip" onClick={() => send(t)}>
                {t}
              </button>
            ))}
          </div>

          {sent && (
            <div className="glass-sunken mt-4 p-3" aria-live="polite">
              <p className="t-label">{pick({ en: "What Setu read", hi: "सेतु ने क्या पढ़ा" })}</p>
              {sent.out.kind === "right" || sent.out.kind === "wrong" ? (
                <p className="t-body mt-1">
                  {pick({
                    en: `Question ${sent.out.question}, answer ${sent.out.option}. The right answer is ${sent.out.correct}, so this is ${sent.out.kind === "right" ? "right" : "not right yet"}. ${endpointBuilt ? "In the app it is saved against the child linked to this phone number, and the teacher's \"not reached\" list updates." : "Planned: the app's SMS endpoint will save it against the child linked to this phone number."}`,
                    hi: `सवाल ${sent.out.question}, जवाब ${sent.out.option}। सही जवाब ${sent.out.correct} है, इसलिए यह ${sent.out.kind === "right" ? "सही है" : "अभी सही नहीं है"}। ${endpointBuilt ? "ऐप में यह उस बच्चे के नाम सहेजा जाता है जो इस फ़ोन नंबर से जुड़ा है, और शिक्षक की \"संपर्क नहीं हुआ\" सूची बदल जाती है।" : "योजना: ऐप का SMS एंडपॉइंट इसे उस बच्चे के नाम सहेजेगा जो इस फ़ोन नंबर से जुड़ा है।"}`,
                  })}
                </p>
              ) : (
                <p className="t-body mt-1">
                  {pick({
                    en: "Not an answer Setu can read. The parent gets a short help text, and nothing is recorded.",
                    hi: "सेतु इसे जवाब के रूप में नहीं पढ़ सका। अभिभावक को मदद का छोटा संदेश जाता है, और कुछ भी सहेजा नहीं जाता।",
                  })}
                </p>
              )}
              <div className="mt-2">
                <StatusChip status="simulated">{pick({ en: "Simulated: no SMS was sent", hi: "सिम्युलेशन: कोई SMS नहीं भेजा गया" })}</StatusChip>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
