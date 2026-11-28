"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useSetu } from "@/lib/store";
import { useLanguage, type Lang } from "@/lib/i18n";
import { PublicFooter, PublicHeader } from "@/components/public-frame";
import { CheckIcon, MailIcon, ShieldIcon } from "@/components/icons";
import { FEATURE_COPY } from "@/components/consent/feature-copy";
import { consentErrorText } from "@/components/consent/error-copy";
import { ALL_ON, CONSENT_RESUME_KEY as RESUME_KEY, NOTICE_VERSION, OPTIONAL_FEATURES, formatCode, normaliseCode, type OptionalFeature } from "@/lib/consent-shared";

/**
 * Where a parent says yes to Setu for their child (src/lib/consent.ts).
 *
 * Reached from: the child's code (/consent?code=K7M2-Q9XD, or typed in here), the email
 * link (/consent?t=<token>), or the parent page for a child already linked
 * (/consent?child=<id>). The parent must be signed in to a PARENT account: that is the
 * account the consent is recorded against and where they manage it afterwards. Signed
 * out, the code is kept in this tab (sessionStorage) and the parent page brings them
 * back here after signing in or creating an account.
 *
 * When email is configured, a yes first sends a link to the parent account's own
 * address (/consent?confirm=<token>); opening it records the yes, signed in or not.
 * A parent whose yes predates the current notice version sees the form again to confirm.
 */

const COPY: Record<Lang, Record<string, string>> = {
  en: {
    title: "Say yes to Setu for your child",
    intro: "Setu is a learning app for school students. For a student under 18, a few extras stay off until a parent or guardian says yes. Lessons and progress already work.",
    codeLabel: "The code from your child",
    codeHelp: "8 letters and numbers, like K7M2-Q9XD. Your child finds it on their Setu dashboard.",
    continue: "Continue",
    badCode: "That doesn't look like a code. It has 8 letters and numbers.",
    signedOutTitle: "Sign in as a parent to continue",
    signedOutBody: "Your yes is recorded on a free parent account. From it you can see the data Setu keeps about your child, download it, switch features off, withdraw your yes or delete the account at any time.",
    signIn: "Sign in to my parent account",
    create: "Create a free parent account",
    notParent: "This page is for a parent or guardian, on their own phone or computer. Send this link to your parent: they open it and sign in to their own parent account.",
    checkTitle: "Check your inbox",
    checkBody: "Setu sent a link to your parent account's email address. Open it within 7 days and your yes counts. Until then nothing changes for {name}.",
    confirming: "Confirming…",
    confirmedBody: "Your yes is recorded. {name}'s extras are open now, as you chose. You can change them, download the data or withdraw your yes at any time.",
    outdated: "Setu updated its Privacy notice since you said yes. Read it, then confirm your yes for version {v} below.",
    awaiting: "A confirmation link is waiting in your parent account's inbox. Saying yes again sends a fresh one.",
    confirmAgain: "Confirm my yes",
    loading: "Loading…",
    forChild: "For",
    already: "You have already said yes. You can change features, download data or withdraw from your parent page.",
    whatTitle: "What Setu keeps, in short",
    what1: "Your child's email, first name, grade, birth month and year, and their learning progress.",
    what2: "What they type to the AI tutor, sent to the AI service (Groq) to answer it.",
    what3: "No ads, no selling data, no tracking for advertising.",
    readFull: "Read the full Privacy notice",
    readTerms: "Terms of use",
    featuresTitle: "Choose what opens",
    featuresHelp: "All on by default. You can change these later on your parent page.",
    confirmParent: "I am {name}'s parent or lawful guardian.",
    confirmAdult: "I am 18 or older, and I have read the Privacy notice and the Terms of use (version {v}).",
    yes: "Say yes",
    saving: "Saving…",
    notNow: "Not now",
    doneTitle: "Thank you",
    doneBody: "{name}'s extras are open now, as you chose. You can change them, download the data or withdraw your yes at any time.",
    toParent: "Go to my parent page",
    tryAgain: "That didn't work. Try again in a moment.",
    tickBoth: "Please tick both boxes.",
  },
  hi: {
    title: "अपने बच्चे के लिए सेतु को हाँ कहें",
    intro: "सेतु स्कूली छात्रों के लिए एक लर्निंग ऐप है। 18 साल से कम उम्र के छात्र के लिए कुछ अतिरिक्त सुविधाएँ तब तक बंद रहती हैं जब तक माता-पिता या अभिभावक हाँ नहीं कहते। पाठ और प्रगति अभी से चलते हैं।",
    codeLabel: "आपके बच्चे का कोड",
    codeHelp: "8 अक्षर और अंक, जैसे K7M2-Q9XD। आपका बच्चा इसे अपने सेतु डैशबोर्ड पर पाता है।",
    continue: "आगे बढ़ें",
    badCode: "यह कोड जैसा नहीं लगता। इसमें 8 अक्षर और अंक होते हैं।",
    signedOutTitle: "आगे बढ़ने के लिए पैरेंट के रूप में साइन इन करें",
    signedOutBody: "आपकी हाँ एक मुफ़्त पैरेंट खाते पर दर्ज होती है। वहाँ से आप सेतु के रखे डेटा को देख और डाउनलोड कर सकते हैं, सुविधाएँ बंद कर सकते हैं, हाँ वापस ले सकते हैं या कभी भी खाता डिलीट कर सकते हैं।",
    signIn: "मेरे पैरेंट खाते में साइन इन करें",
    create: "मुफ़्त पैरेंट खाता बनाएँ",
    notParent: "यह पेज माता-पिता या अभिभावक के लिए है, उनके अपने फ़ोन या कंप्यूटर पर। यह लिंक अपने माता-पिता को भेजो: वे इसे खोलकर अपने पैरेंट खाते में साइन इन करेंगे।",
    checkTitle: "अपना इनबॉक्स देखें",
    checkBody: "सेतु ने आपके पैरेंट खाते के ईमेल पते पर एक लिंक भेजा है। उसे 7 दिन के भीतर खोलें, तब आपकी हाँ गिनी जाएगी। तब तक {name} के लिए कुछ नहीं बदलता।",
    confirming: "पुष्टि हो रही है…",
    confirmedBody: "आपकी हाँ दर्ज हो गई। आपकी पसंद के अनुसार {name} की अतिरिक्त सुविधाएँ अब खुल गई हैं। आप इन्हें बदल सकते हैं, डेटा डाउनलोड कर सकते हैं या कभी भी हाँ वापस ले सकते हैं।",
    outdated: "आपके हाँ कहने के बाद सेतु ने अपनी गोपनीयता सूचना बदली है। उसे पढ़ें, फिर नीचे संस्करण {v} के लिए अपनी हाँ की पुष्टि करें।",
    awaiting: "पुष्टि का एक लिंक आपके पैरेंट खाते के इनबॉक्स में इंतज़ार कर रहा है। फिर से हाँ कहने पर नया लिंक जाएगा।",
    confirmAgain: "मेरी हाँ की पुष्टि करें",
    loading: "लोड हो रहा है…",
    forChild: "किसके लिए",
    already: "आप पहले ही हाँ कह चुके हैं। आप अपने पैरेंट पेज से सुविधाएँ बदल सकते हैं, डेटा डाउनलोड कर सकते हैं या हाँ वापस ले सकते हैं।",
    whatTitle: "सेतु क्या रखता है, संक्षेप में",
    what1: "आपके बच्चे का ईमेल, पहला नाम, कक्षा, जन्म का महीना और साल, और पढ़ाई की प्रगति।",
    what2: "वह AI ट्यूटर को जो लिखता है, जवाब के लिए AI सेवा (Groq) को भेजा जाता है।",
    what3: "कोई विज्ञापन नहीं, डेटा की बिक्री नहीं, विज्ञापन के लिए ट्रैकिंग नहीं।",
    readFull: "पूरी गोपनीयता सूचना पढ़ें",
    readTerms: "उपयोग की शर्तें",
    featuresTitle: "चुनें कि क्या खुले",
    featuresHelp: "शुरू में सब चालू। आप इन्हें बाद में अपने पैरेंट पेज पर बदल सकते हैं।",
    confirmParent: "मैं {name} का/की माता-पिता या कानूनी अभिभावक हूँ।",
    confirmAdult: "मेरी उम्र 18 साल या उससे अधिक है, और मैंने गोपनीयता सूचना और उपयोग की शर्तें (संस्करण {v}) पढ़ ली हैं।",
    yes: "हाँ कहें",
    saving: "सेव हो रहा है…",
    notNow: "अभी नहीं",
    doneTitle: "धन्यवाद",
    doneBody: "आपकी पसंद के अनुसार {name} की अतिरिक्त सुविधाएँ अब खुल गई हैं। आप इन्हें बदल सकते हैं, डेटा डाउनलोड कर सकते हैं या कभी भी हाँ वापस ले सकते हैं।",
    toParent: "मेरे पैरेंट पेज पर जाएँ",
    tryAgain: "यह नहीं हुआ। थोड़ी देर में फिर कोशिश करें।",
    tickBoth: "कृपया दोनों बॉक्स पर टिक करें।",
  },
};

type Ref = { code?: string; t?: string; childId?: string };
type Preview = {
  child: { firstName: string; grade: string };
  status: string;
  choices: Record<OptionalFeature, boolean>;
  /** A yes given to an older version of the notice: the form shows again to confirm it. */
  outdated?: boolean;
  /** A yes is waiting for the click in the parent account's inbox. */
  awaitingEmail?: boolean;
};

function query(ref: Ref): string {
  const p = new URLSearchParams();
  if (ref.code) p.set("code", ref.code);
  if (ref.t) p.set("t", ref.t);
  if (ref.childId) p.set("childId", ref.childId);
  return p.toString();
}

export default function ConsentPage() {
  const { user, ready } = useSetu();
  const { lang } = useLanguage();
  const c = COPY[lang] ?? COPY.en;
  const [ref, setRef] = useState<Ref | null>(null);
  const [typed, setTyped] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  const [features, setFeatures] = useState<Record<OptionalFeature, boolean>>({ ...ALL_ON });
  const [confirmParent, setConfirmParent] = useState(false);
  const [confirmAdult, setConfirmAdult] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  /** The yes is waiting for the parent to open the link sent to their own inbox. */
  const [pendingEmail, setPendingEmail] = useState(false);
  /** The confirmation link from that email (?confirm=): needs no sign-in. */
  const [confirmToken, setConfirmToken] = useState<string | null>(null);
  const [confirmedName, setConfirmedName] = useState<string | null>(null);
  const errText = useCallback((d: unknown) => consentErrorText(d, lang, c.tryAgain), [lang, c.tryAgain]);

  // Read the code, token, confirmation or child from the URL once.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const confirm = (q.get("confirm") ?? "").slice(0, 200);
      if (confirm) {
        setConfirmToken(confirm);
        setRef({});
        return;
      }
      const code = normaliseCode(q.get("code"));
      const t = (q.get("t") ?? "").slice(0, 200);
      const childId = (q.get("child") ?? "").slice(0, 64);
      setRef(code ? { code } : t ? { t } : childId ? { childId } : {});
      if (code) setTyped(formatCode(code));
    } catch {
      setRef({});
    }
  }, []);

  // The confirmation link: record the yes once, then take the token out of the address bar.
  useEffect(() => {
    if (!confirmToken) return;
    let alive = true;
    (async () => {
      const res = await fetch("/api/consent/parent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "confirm", confirm: confirmToken }),
      }).catch(() => null);
      const d = res ? await res.json().catch(() => ({})) : {};
      if (!alive) return;
      try {
        window.history.replaceState(null, "", "/consent");
      } catch {
        /* ignore */
      }
      if (!res || !res.ok) return setError(errText(d));
      setConfirmedName(typeof d?.child?.firstName === "string" ? d.child.firstName : "");
    })();
    return () => {
      alive = false;
    };
  }, [confirmToken, errText]);

  const hasRef = !!(ref && (ref.code || ref.t || ref.childId));
  const isParent = user?.role === "parent";

  const load = useCallback(async (r: Ref) => {
    setError(null);
    const res = await fetch(`/api/consent/parent?${query(r)}`, { cache: "no-store" });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) {
      setPreview(null);
      setError(errText(d));
      return;
    }
    setPreview(d as Preview);
    if (d?.choices) setFeatures({ ...ALL_ON, ...(d.choices as Record<OptionalFeature, boolean>) });
  }, [errText]);

  useEffect(() => {
    if (!ready || !ref || !hasRef || !isParent) return;
    // Back from signing in: nothing left to resume.
    try {
      sessionStorage.removeItem(RESUME_KEY);
    } catch {
      /* ignore */
    }
    load(ref);
  }, [ready, ref, hasRef, isParent, load]);

  function submitCode(e: React.FormEvent) {
    e.preventDefault();
    const code = normaliseCode(typed);
    if (!code) return setError(c.badCode);
    setError(null);
    window.history.replaceState(null, "", `/consent?code=${encodeURIComponent(formatCode(code))}`);
    setRef({ code });
  }

  function remember() {
    try {
      if (ref && hasRef) sessionStorage.setItem(RESUME_KEY, `/consent?${query(ref).replace("childId=", "child=")}`);
    } catch {
      /* ignore */
    }
  }

  async function sayYes() {
    if (!ref) return;
    if (!confirmParent || !confirmAdult) return setError(c.tickBoth);
    setBusy(true);
    setError(null);
    const res = await fetch("/api/consent/parent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "give", ...ref, confirmParent: true, confirmAdult: true, features }),
    }).catch(() => null);
    const d = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res || !res.ok) return setError(errText(d));
    // Email configured: the yes waits for the click in the parent account's own inbox.
    if (d?.pendingEmail) setPendingEmail(true);
    else setDone(true);
  }

  const name = preview?.child.firstName ?? "";
  const fc = FEATURE_COPY[lang] ?? FEATURE_COPY.en;

  return (
    <div className="min-h-screen bg-[var(--c-bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-[680px] px-4 py-8 sm:px-6">
        <div className="flex items-center gap-2.5">
          <ShieldIcon className="h-6 w-6 shrink-0 text-royal-300" />
          <h1 className="t-h1">{c.title}</h1>
        </div>
        <p className="t-body mt-2.5">{c.intro}</p>

        <div className="mt-6">
          {confirmToken ? (
            confirmedName !== null ? (
              <section className="glass max-w-xl p-5" role="status">
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-5 w-5 text-mint-300" />
                  <h2 className="t-h2">{c.doneTitle}</h2>
                </div>
                <p className="t-body mt-2">{c.confirmedBody.replace("{name}", confirmedName)}</p>
                <Link href="/parent" className="btn-primary mt-4">
                  {c.toParent}
                </Link>
              </section>
            ) : error ? (
              <p role="alert" className="glass max-w-xl p-5 text-sm text-coral-300">
                {error}
              </p>
            ) : (
              <p className="t-meta" role="status">
                {c.confirming}
              </p>
            )
          ) : !ready || ref === null ? (
            <p className="t-meta">{c.loading}</p>
          ) : !hasRef ? (
            <form onSubmit={submitCode} className="glass max-w-md space-y-3 p-5">
              <label htmlFor="consent-code" className="t-label block">
                {c.codeLabel}
              </label>
              <input
                id="consent-code"
                value={typed}
                onChange={(e) => {
                  setTyped(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="K7M2-Q9XD"
                autoComplete="off"
                autoCapitalize="characters"
                aria-describedby={error ? "consent-code-help consent-code-error" : "consent-code-help"}
                aria-invalid={!!error}
                className="field font-mono tracking-[0.1em]"
              />
              <p id="consent-code-help" className="t-meta">
                {c.codeHelp}
              </p>
              {error && (
                <p id="consent-code-error" role="alert" className="text-sm text-coral-300">
                  {error}
                </p>
              )}
              <button type="submit" className="btn-primary">
                {c.continue}
              </button>
            </form>
          ) : !user ? (
            <section className="glass max-w-xl p-5">
              <h2 className="t-h2">{c.signedOutTitle}</h2>
              <p className="t-body mt-2">{c.signedOutBody}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/login" onClick={remember} className="btn-primary">
                  {c.signIn}
                </Link>
                <Link href="/signup?role=parent" onClick={remember} className="btn-secondary">
                  {c.create}
                </Link>
              </div>
            </section>
          ) : !isParent ? (
            <p className="glass max-w-xl p-5 t-body">{c.notParent}</p>
          ) : pendingEmail ? (
            <section className="glass max-w-xl p-5" role="status">
              <div className="flex items-center gap-2">
                <MailIcon className="h-5 w-5 text-royal-300" />
                <h2 className="t-h2">{c.checkTitle}</h2>
              </div>
              <p className="t-body mt-2">{c.checkBody.replace("{name}", name)}</p>
              <Link href="/parent" className="btn-secondary mt-4">
                {c.toParent}
              </Link>
            </section>
          ) : done ? (
            <section className="glass max-w-xl p-5" role="status">
              <div className="flex items-center gap-2">
                <CheckIcon className="h-5 w-5 text-mint-300" />
                <h2 className="t-h2">{c.doneTitle}</h2>
              </div>
              <p className="t-body mt-2">{c.doneBody.replace("{name}", name)}</p>
              <Link href="/parent" className="btn-primary mt-4">
                {c.toParent}
              </Link>
            </section>
          ) : !preview ? (
            error ? (
              <div className="glass max-w-md space-y-3 p-5">
                <p role="alert" className="text-sm text-coral-300">
                  {error}
                </p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setRef({});
                    setTyped("");
                    setError(null);
                    window.history.replaceState(null, "", "/consent");
                  }}
                >
                  {c.codeLabel}
                </button>
              </div>
            ) : (
              <p className="t-meta">{c.loading}</p>
            )
          ) : preview.status === "given" && !preview.outdated ? (
            <section className="glass max-w-xl p-5">
              <p className="t-label">
                {c.forChild}: {name}, {preview.child.grade}
              </p>
              <p className="t-body mt-2">{c.already}</p>
              <Link href="/parent" className="btn-primary mt-4">
                {c.toParent}
              </Link>
            </section>
          ) : (
            <div className="space-y-6">
              <p className="t-label">
                {c.forChild}: <span className="text-white">{name}</span>, {preview.child.grade}
              </p>
              {preview.outdated && <p className="t-body">{c.outdated.replace("{v}", NOTICE_VERSION)}</p>}
              {preview.awaitingEmail && !preview.outdated && (
                <p role="status" className="t-meta">
                  {c.awaiting}
                </p>
              )}

              <section aria-labelledby="consent-what">
                <h2 id="consent-what" className="t-h2">
                  {c.whatTitle}
                </h2>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-gray-300">
                  <li>{c.what1}</li>
                  <li>{c.what2}</li>
                  <li>{c.what3}</li>
                </ul>
                <p className="mt-2 flex flex-wrap gap-x-4">
                  <Link href="/privacy" target="_blank" className="btn-text -ml-1">
                    {c.readFull}
                  </Link>
                  <Link href="/terms" target="_blank" className="btn-text">
                    {c.readTerms}
                  </Link>
                </p>
              </section>

              <section aria-labelledby="consent-features">
                <h2 id="consent-features" className="t-h2">
                  {c.featuresTitle}
                </h2>
                <p className="t-meta mt-1">{c.featuresHelp}</p>
                <ul className="row-list mt-3 border-y border-[var(--hairline)]">
                  {OPTIONAL_FEATURES.map((f) => (
                    <li key={f}>
                      <label className="flex min-h-12 cursor-pointer items-start gap-3 py-3">
                        <input
                          type="checkbox"
                          checked={features[f]}
                          onChange={(e) => setFeatures((cur) => ({ ...cur, [f]: e.target.checked }))}
                          className="mt-1 h-4 w-4 shrink-0 accent-[var(--c-royal-500,#6d5dfc)]"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-white">{fc[f].label}</span>
                          <span className="t-meta block">{fc[f].body}</span>
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="glass space-y-3 p-5">
                <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                  <input
                    type="checkbox"
                    checked={confirmParent}
                    onChange={(e) => setConfirmParent(e.target.checked)}
                    aria-invalid={!!error && !confirmParent}
                    className="mt-1 h-4 w-4 shrink-0"
                  />
                  <span className="text-sm text-gray-200">{c.confirmParent.replace("{name}", name)}</span>
                </label>
                <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                  <input
                    type="checkbox"
                    checked={confirmAdult}
                    onChange={(e) => setConfirmAdult(e.target.checked)}
                    aria-invalid={!!error && !confirmAdult}
                    className="mt-1 h-4 w-4 shrink-0"
                  />
                  <span className="text-sm text-gray-200">{c.confirmAdult.replace("{v}", NOTICE_VERSION)}</span>
                </label>
                {error && (
                  <p role="alert" className="text-sm text-coral-300">
                    {error}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button type="button" onClick={sayYes} disabled={busy} className="btn-primary">
                    {busy ? c.saving : preview.outdated ? c.confirmAgain : c.yes}
                  </button>
                  <Link href="/parent" className="btn-secondary">
                    {c.notNow}
                  </Link>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
