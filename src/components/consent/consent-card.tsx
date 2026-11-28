"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage, type Lang } from "@/lib/i18n";
import { CheckIcon, CopyIcon, MailIcon, ShieldIcon } from "@/components/icons";
import { useConsent } from "./use-consent";
import { consentErrorText } from "./error-copy";

/**
 * "Ask a parent to say yes to Setu": the calm card an under-18 student sees while
 * optional features wait for a parent (src/lib/consent-shared.ts). Renders nothing for
 * anyone who needs no consent, or once a parent has said yes.
 *
 * Tone: no loss-framing, no guilt, never another child's name.
 * Lessons and progress work already; the card says what opens, not what is missing.
 */

const COPY: Record<Lang, Record<string, string>> = {
  en: {
    ageTitle: "One quick question",
    ageBody: "When were you born? The month and year are enough. Setu uses this to set up your account the right way, and never shows it to other students.",
    ageFix: "If you pick the wrong one by mistake, a parent can correct it from their parent page.",
    month: "Month",
    year: "Year",
    save: "Save",
    saving: "Saving…",
    pickBoth: "Choose a month and a year.",
    pendingTitle: "Ask a parent to say yes to Setu",
    pendingBody:
      "Your lessons and progress are all set. A few extras, like usage statistics, open once a parent or guardian says yes.",
    withdrawnTitle: "Some extras are paused",
    withdrawnBody:
      "Your parent paused them for now. Your lessons and progress are all here. If they'd like to switch them back on, they can say yes again with a new code.",
    way1: "Show your parent a code",
    getCode: "Get a code",
    making: "Making…",
    codeHelp: "Your parent opens this link (or the Consent page of Setu), signs in to a free parent account and types the code. It works for 7 days.",
    copyLink: "Copy link",
    copied: "Copied",
    whatsapp: "Send on WhatsApp",
    newCode: "Make a new code",
    waText: "Hi! Please say yes to Setu for me:",
    way2: "Or email your parent",
    emailLabel: "Your parent's email",
    send: "Send email",
    sending: "Sending…",
    sent: "Sent. Ask them to check their inbox (and spam folder).",
    linked: "Your parent's account is already connected: they can say yes from their parent page.",
    doubt: "Because of the grade you chose, Setu asks a parent to say yes too. If your birth month and year need correcting, your parent can do that from their parent page too.",
    privacy: "What Setu keeps about you",
    tryAgain: "That didn't work. Try again in a moment.",
  },
  hi: {
    ageTitle: "एक छोटा-सा सवाल",
    ageBody: "तुम्हारा जन्म कब हुआ? महीना और साल काफ़ी हैं। सेतु इससे तुम्हारा खाता सही तरह से सेट करता है, और इसे दूसरे छात्रों को कभी नहीं दिखाता।",
    ageFix: "अगर ग़लती से ग़लत चुन लिया, तो माता-पिता अपने पैरेंट पेज से इसे ठीक कर सकते हैं।",
    month: "महीना",
    year: "साल",
    save: "सेव करें",
    saving: "सेव हो रहा है…",
    pickBoth: "महीना और साल चुनो।",
    pendingTitle: "माता-पिता से सेतु के लिए हाँ कहने को कहो",
    pendingBody:
      "तुम्हारे पाठ और प्रगति तैयार हैं। माता-पिता या अभिभावक के हाँ कहते ही कुछ अतिरिक्त सुविधाएँ, जैसे उपयोग के आँकड़े, खुल जाती हैं।",
    withdrawnTitle: "कुछ अतिरिक्त सुविधाएँ अभी रुकी हैं",
    withdrawnBody:
      "तुम्हारे माता-पिता ने इन्हें अभी के लिए रोका है। तुम्हारे पाठ और प्रगति यहीं हैं। अगर वे इन्हें फिर से चालू करना चाहें, तो नए कोड से फिर हाँ कह सकते हैं।",
    way1: "माता-पिता को एक कोड दिखाओ",
    getCode: "कोड लो",
    making: "बन रहा है…",
    codeHelp: "तुम्हारे माता-पिता यह लिंक (या सेतु का सहमति पेज) खोलें, मुफ़्त पैरेंट खाते में साइन इन करें और कोड लिखें। यह 7 दिन तक चलता है।",
    copyLink: "लिंक कॉपी करो",
    copied: "कॉपी हो गया",
    whatsapp: "WhatsApp पर भेजो",
    newCode: "नया कोड बनाओ",
    waText: "नमस्ते! कृपया सेतु के लिए मेरी ओर से हाँ कहिए:",
    way2: "या माता-पिता को ईमेल भेजो",
    emailLabel: "माता-पिता का ईमेल",
    send: "ईमेल भेजो",
    sending: "भेजा जा रहा है…",
    sent: "भेज दिया। उनसे इनबॉक्स (और स्पैम फ़ोल्डर) देखने को कहो।",
    linked: "तुम्हारे माता-पिता का खाता पहले से जुड़ा है: वे अपने पैरेंट पेज से हाँ कह सकते हैं।",
    doubt: "तुमने जो कक्षा चुनी है, उसकी वजह से सेतु माता-पिता से भी हाँ पूछता है। अगर तुम्हारे जन्म का महीना और साल ठीक करना है, तो माता-पिता वह भी अपने पैरेंट पेज से कर सकते हैं।",
    privacy: "सेतु तुम्हारे बारे में क्या रखता है",
    tryAgain: "यह नहीं हुआ। थोड़ी देर में फिर कोशिश करो।",
  },
};

export function useConsentCopy(): Record<string, string> {
  const { lang } = useLanguage();
  return COPY[lang] ?? COPY.en;
}

/** Month + year selects. Shared by sign-up and the card. */
export function BirthFields({
  month,
  year,
  onMonth,
  onYear,
  idPrefix = "birth",
  className = "",
}: {
  month: string;
  year: string;
  onMonth: (v: string) => void;
  onYear: (v: string) => void;
  idPrefix?: string;
  className?: string;
}) {
  const { lang } = useLanguage();
  const c = COPY[lang] ?? COPY.en;
  const thisYear = new Date().getFullYear();
  const years = Array.from({ length: 77 }, (_, i) => thisYear - 4 - i);
  const locale = lang === "hi" ? "hi-IN" : "en-IN";
  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      <div>
        <label htmlFor={`${idPrefix}-month`} className="t-label block">
          {c.month}
        </label>
        <select id={`${idPrefix}-month`} value={month} onChange={(e) => onMonth(e.target.value)} className="field mt-1.5">
          <option value="">{lang === "hi" ? "चुनें…" : "Choose…"}</option>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={String(i + 1)}>
              {new Date(2000, i, 1).toLocaleString(locale, { month: "long" })}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${idPrefix}-year`} className="t-label block">
          {c.year}
        </label>
        <select id={`${idPrefix}-year`} value={year} onChange={(e) => onYear(e.target.value)} className="field mt-1.5">
          <option value="">{lang === "hi" ? "चुनें…" : "Choose…"}</option>
          {years.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function ConsentCard({ className = "" }: { className?: string }) {
  const { view, refresh } = useConsent();
  const { lang } = useLanguage();
  const c = useConsentCopy();
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [busy, setBusy] = useState<"" | "age" | "code" | "email">("");
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [parentEmail, setParentEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  if (!view || !view.limited) return null;

  async function post(body: Record<string, unknown>): Promise<Record<string, unknown> | null> {
    const res = await fetch("/api/consent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    if (!res) {
      setError(c.tryAgain);
      return null;
    }
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok) {
      setError(consentErrorText(data, lang, c.tryAgain));
      return null;
    }
    return data;
  }

  async function saveAge() {
    if (!month || !year) return setError(c.pickBoth);
    setBusy("age");
    setError(null);
    const d = await post({ action: "age", birthMonth: Number(month), birthYear: Number(year) }).catch(() => null);
    setBusy("");
    if (d) await refresh();
  }

  async function getCode() {
    setBusy("code");
    setError(null);
    const d = await post({ action: "invite" }).catch(() => null);
    setBusy("");
    if (d && typeof d.code === "string") {
      setCode(d.code);
      setCopied(false);
    }
  }

  async function sendEmail() {
    if (!parentEmail.trim()) return;
    setBusy("email");
    setError(null);
    const d = await post({ action: "email", parentEmail: parentEmail.trim() }).catch(() => null);
    setBusy("");
    if (d) setEmailSent(true);
  }

  const link = code && typeof window !== "undefined" ? `${window.location.origin}/consent?code=${encodeURIComponent(code)}` : "";

  if (view.status === "age-needed") {
    return (
      <section className={`glass p-5 ${className}`} aria-labelledby="consent-age-title">
        <div className="flex items-start gap-3">
          <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-royal-300" />
          <div className="min-w-0 flex-1">
            <h2 id="consent-age-title" className="t-h3">
              {c.ageTitle}
            </h2>
            <p className="t-body mt-1">{c.ageBody}</p>
            <BirthFields month={month} year={year} onMonth={setMonth} onYear={setYear} idPrefix="consent-birth" className="mt-3 max-w-sm" />
            <p className="t-meta mt-2">{c.ageFix}</p>
            {error && (
              <p role="alert" className="mt-2 text-sm text-coral-300">
                {error}
              </p>
            )}
            <button type="button" onClick={saveAge} disabled={busy === "age"} className="btn-primary mt-3">
              {busy === "age" ? c.saving : c.save}
            </button>
          </div>
        </div>
      </section>
    );
  }

  const withdrawn = view.status === "withdrawn";
  return (
    <section className={`glass p-5 ${className}`} aria-labelledby="consent-title">
      <div className="flex items-start gap-3">
        <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-royal-300" />
        <div className="min-w-0 flex-1">
          <h2 id="consent-title" className="t-h3">
            {withdrawn ? c.withdrawnTitle : c.pendingTitle}
          </h2>
          <p className="t-body mt-1 max-w-2xl">{withdrawn ? c.withdrawnBody : c.pendingBody}</p>
          {view.ageDoubt && !withdrawn && <p className="t-meta mt-2">{c.doubt}</p>}
          {view.parentLinked && !withdrawn && <p className="t-meta mt-2">{c.linked}</p>}

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <div className="t-label">{c.way1}</div>
              {!code ? (
                <button type="button" onClick={getCode} disabled={busy === "code"} className="btn-primary mt-2">
                  {busy === "code" ? c.making : c.getCode}
                </button>
              ) : (
                <div className="mt-2 rounded-[var(--radius-control)] bg-[var(--c-sunken)] p-3.5">
                  <div className="tabular font-mono text-2xl font-semibold tracking-[0.12em] text-white" aria-live="polite">
                    {code}
                  </div>
                  <p className="t-meta mt-1.5">{c.codeHelp}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() =>
                        navigator.clipboard?.writeText(link).then(() => {
                          setCopied(true);
                          setTimeout(() => setCopied(false), 1500);
                        })
                      }
                    >
                      {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                      {copied ? c.copied : c.copyLink}
                    </button>
                    <a
                      className="btn-secondary btn-sm"
                      href={`https://wa.me/?text=${encodeURIComponent(`${c.waText} ${link}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {c.whatsapp}
                    </a>
                    <button type="button" className="btn-text btn-sm" onClick={getCode} disabled={busy === "code"}>
                      {c.newCode}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {view.emailAvailable && (
              <div>
                <label htmlFor="consent-parent-email" className="t-label block">
                  {c.way2}
                </label>
                {emailSent ? (
                  <p role="status" className="mt-2 flex items-center gap-2 text-sm text-mint-300">
                    <CheckIcon className="h-4 w-4 shrink-0" />
                    {c.sent}
                  </p>
                ) : (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <input
                      id="consent-parent-email"
                      type="email"
                      autoComplete="off"
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      placeholder="parent@example.com"
                      aria-label={c.emailLabel}
                      className="field min-w-0 flex-1"
                    />
                    <button type="button" onClick={sendEmail} disabled={busy === "email" || !parentEmail.trim()} className="btn-secondary">
                      <MailIcon className="h-4 w-4" />
                      {busy === "email" ? c.sending : c.send}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {error && (
            <p role="alert" className="mt-3 text-sm text-coral-300">
              {error}
            </p>
          )}
          <Link href="/privacy?for=child" className="btn-text mt-2 -ml-1 inline-flex">
            {c.privacy}
          </Link>
        </div>
      </div>
    </section>
  );
}
