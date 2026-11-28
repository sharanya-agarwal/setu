"use client";

import { Lock } from "lucide-react";
import { useLanguage, type Lang } from "@/lib/i18n";

/**
 * Parent home, first block: three "you might try" tips for reading at home, and a
 * plain note on who can see what. Static text, Hindi and English. It names no
 * condition and asks the parent to judge nothing; the tips are good for any child.
 */

const EN = {
  title: "Reading at home: you might try",
  tips: [
    {
      head: "Read the question out loud together",
      body: "If a question looks hard, read it to your child or tap Read aloud. Some children find it easier when they hear it as well as see it.",
    },
    {
      head: "Make the words bigger",
      body: "In the lesson, tap Reading comfort to make text bigger, add space between words, or show one sentence at a time. It works without internet.",
    },
    {
      head: "Little and often",
      body: "Ten calm minutes a day helps more than one long evening. Let them talk about the lesson in your home language: that is learning too.",
    },
  ],
  privacyTitle: "Who can see what",
  privacy: [
    "Your child sees their own lessons and answers. They never see a score about how they read.",
    "Their teacher sees lessons done, answers, and last day studied. Only if you say yes below, the teacher also sees a private note when read-aloud seems to help.",
    "You can switch that note off at any time in the privacy section; the facts behind it are then deleted.",
  ],
};
type Copy = typeof EN;
const HI: Copy = {
  title: "घर पर पढ़ाई: आप यह आज़मा सकते हैं",
  tips: [
    {
      head: "सवाल साथ में ज़ोर से पढ़ें",
      body: "अगर सवाल मुश्किल लगे, तो उसे बच्चे को पढ़कर सुनाएँ या 'पढ़कर सुनाएँ' दबाएँ। कुछ बच्चों को सुनकर और देखकर समझना आसान लगता है।",
    },
    {
      head: "अक्षर बड़े करें",
      body: "पाठ में 'पढ़ने में आसानी' दबाकर अक्षर बड़े करें, शब्दों के बीच जगह बढ़ाएँ, या एक बार में एक वाक्य दिखाएँ। यह बिना इंटरनेट के भी चलता है।",
    },
    {
      head: "थोड़ा-थोड़ा, रोज़",
      body: "रोज़ दस शांत मिनट एक लंबी शाम से ज़्यादा मदद करते हैं। बच्चे को पाठ के बारे में घर की भाषा में बात करने दें: यह भी पढ़ाई है।",
    },
  ],
  privacyTitle: "कौन क्या देख सकता है",
  privacy: [
    "बच्चा अपने पाठ और जवाब देखता है। उसे यह कभी नहीं दिखता कि वह कैसे पढ़ता है, इस पर कोई अंक।",
    "शिक्षक पूरे हुए पाठ, जवाब और आख़िरी पढ़ाई का दिन देखते हैं। सिर्फ़ अगर आप नीचे हाँ कहें, तो शिक्षक को एक निजी नोट भी दिखता है जब पढ़कर सुनाना मदद करता लगे।",
    "आप वह नोट कभी भी निजता वाले हिस्से में बंद कर सकते हैं; तब उसके पीछे की बातें मिटा दी जाती हैं।",
  ],
};

export function parentTipsCopy(lang: Lang): Copy {
  return lang === "hi" ? HI : EN;
}

export function ParentTips() {
  const { lang } = useLanguage();
  const c = parentTipsCopy(lang);
  return (
    <section aria-labelledby="parent-tips-title" className="glass p-5 sm:p-6">
      <h2 id="parent-tips-title" className="t-h2">
        {c.title}
      </h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {c.tips.map((tip, i) => (
          <li key={i} className="glass-sunken p-4">
            <div className="tabular t-label">{i + 1}</div>
            <div className="t-h3 mt-1">{tip.head}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-300">{tip.body}</p>
          </li>
        ))}
      </ol>
      <h3 className="t-h3 mt-6 flex items-center gap-2">
        <Lock className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
        {c.privacyTitle}
      </h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-300">
        {c.privacy.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
