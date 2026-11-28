import type { Lang } from "./i18n";
import { NOTICE_VERSION } from "./consent-shared";

/**
 * The words of /privacy and /terms, in English and Hindi, each in two versions: one for
 * parents and guardians, one written for children. Plain language on purpose.
 *
 * Setu is a prototype that runs on one computer (a local server and a JSON file). These
 * pages describe exactly that. Never write "compliant" or "certified" here: these pages
 * say what Setu does, not what a regulator has checked.
 */

export type LegalDoc = "privacy" | "terms";
export type Audience = "parent" | "child";

export interface LegalSection {
  id: string;
  title: string;
  paras?: string[];
  bullets?: string[];
  /** Paragraphs after the bullets. */
  after?: string[];
}

export interface LegalText {
  title: string;
  intro: string;
  sections: LegalSection[];
}

const CONTACT_EN = "Setu is a prototype and has no public inbox. Questions about a child's data go to the child's teacher, who runs this copy of Setu.";
const CONTACT_HI = "सेतु एक प्रोटोटाइप है और इसका कोई सार्वजनिक ईमेल पता नहीं है। बच्चे के डेटा के बारे में सवाल बच्चे के शिक्षक से पूछें, जो सेतु की यह कॉपी चलाते हैं।";

const PRIVACY_PARENT_EN: LegalText = {
  title: "Privacy notice for parents and guardians",
  intro: `What Setu keeps about your child and about you, why, and how you stay in control. Version ${NOTICE_VERSION}.`,
  sections: [
    {
      id: "who",
      title: "What Setu is",
      paras: [
        "Setu is a prototype learning app for primary school children and their teachers. This copy runs on one computer: its data is a single file on that computer, not a cloud service.",
      ],
    },
    {
      id: "collect",
      title: "What Setu keeps",
      bullets: [
        "Account: your child's first name, class, the month and year they were born (never the day) and a sign-in email or profile. Passwords are kept only as a one-way hash.",
        "Learning: lessons opened and finished, answers, and whether reading comfort (bigger text, read-aloud) was on while answering.",
        "For parents: your name, email and which child you follow.",
        "Teachers: which children are in their class, and notes they choose to keep.",
      ],
      after: ["Setu shows no advertising, sells no data, and does not track children for marketing."],
    },
    {
      id: "why",
      title: "Why",
      paras: ["So a lesson carries on where your child stopped, so their teacher can see who needs help, and so you can see how your child is doing."],
    },
    {
      id: "signals",
      title: "Reading support, never a label",
      paras: [
        "Setu may notice that a child gets more answers right with read-aloud on. Only the child's teacher (and you, if you follow the child) can see such a note, and only with your consent. It is a suggestion to try something, never a diagnosis, and it is never shown to the child.",
      ],
    },
    {
      id: "helpers",
      title: "Who else sees it",
      bullets: [
        "An AI service (Groq) drafts word explanations and answers tutor questions, only when the person running this copy has added a key. It receives the text needed for that answer, not account details.",
        "Text messages to families are simulated in this prototype: nothing is sent to a phone network.",
      ],
    },
    {
      id: "rights",
      title: "Your choices",
      bullets: [
        "See and download what Setu keeps about your child from the Parent page.",
        "Withdraw your consent at any time. Optional features switch off at once.",
        "Delete your child's account from the Parent page. This is permanent.",
      ],
    },
    { id: "contact", title: "Contact", paras: [CONTACT_EN] },
  ],
};

const PRIVACY_CHILD_EN: LegalText = {
  title: "Privacy: what Setu keeps about you",
  intro: "This is the short version, written for you. Your parent or guardian has a longer one.",
  sections: [
    {
      id: "collect",
      title: "What Setu keeps",
      paras: ["Your first name and class, the month and year you were born (not the day), and your learning: lessons, answers and stars."],
    },
    {
      id: "why",
      title: "Why",
      paras: ["So your lesson carries on where you stopped, and your teacher and your family can help you."],
    },
    {
      id: "why-not",
      title: "What Setu never does",
      bullets: ["Never shows ads.", "Never sells your information.", "Never shows your details to other children."],
    },
    {
      id: "rights",
      title: "Want something changed?",
      paras: ["Ask your parent or your teacher. They can see or delete what Setu keeps about you."],
    },
  ],
};

const TERMS_PARENT_EN: LegalText = {
  title: "Terms of use, for parents and guardians",
  intro: `The rules for using Setu, in plain words. Version ${NOTICE_VERSION}.`,
  sections: [
    {
      id: "what",
      title: "What Setu is",
      paras: [
        "Setu is a prototype. Its lessons and questions are written for practice; they are not official textbook or board material, and Setu is not affiliated with any exam board.",
        "Parts of Setu are simulated and say so where they appear, for example text messages without a real SMS gateway.",
      ],
    },
    {
      id: "ai",
      title: "About the AI",
      paras: ["AI drafts can be wrong. That is why a teacher checks every word card before a child sees it."],
    },
    {
      id: "use",
      title: "Using it kindly",
      bullets: ["Use your own account, or your child's profile on a shared phone.", "Do not try to see other families' information."],
    },
    { id: "contact", title: "Contact", paras: [CONTACT_EN] },
  ],
};

const TERMS_CHILD_EN: LegalText = {
  title: "The rules, for you",
  intro: "Short and simple.",
  sections: [
    { id: "kind", title: "Be kind", paras: ["Use your own profile, and keep your sign-in to yourself."] },
    { id: "help", title: "If something worries you", paras: ["Tell a grown-up you trust, like your teacher or your parent."] },
  ],
};

const PRIVACY_PARENT_HI: LegalText = {
  title: "माता-पिता और अभिभावकों के लिए गोपनीयता सूचना",
  intro: `सेतु आपके बच्चे और आपके बारे में क्या रखता है, क्यों, और आपका नियंत्रण कैसे रहता है। संस्करण ${NOTICE_VERSION}।`,
  sections: [
    {
      id: "who",
      title: "सेतु क्या है",
      paras: [
        "सेतु प्राथमिक स्कूल के बच्चों और उनके शिक्षकों के लिए एक प्रोटोटाइप लर्निंग ऐप है। यह कॉपी एक ही कंप्यूटर पर चलती है: इसका डेटा उसी कंप्यूटर पर एक फ़ाइल में है, किसी क्लाउड सेवा में नहीं।",
      ],
    },
    {
      id: "collect",
      title: "सेतु क्या रखता है",
      bullets: [
        "खाता: आपके बच्चे का पहला नाम, कक्षा, जन्म का महीना और साल (दिन कभी नहीं) और साइन-इन ईमेल या प्रोफ़ाइल। पासवर्ड केवल एक-तरफ़ा हैश के रूप में रखे जाते हैं।",
        "पढ़ाई: कौन-से पाठ खोले और पूरे किए, उत्तर, और उत्तर देते समय पढ़ने की सुविधा (बड़ा अक्षर, पढ़कर सुनाना) चालू थी या नहीं।",
        "माता-पिता के लिए: आपका नाम, ईमेल और आप किस बच्चे को देखते हैं।",
        "शिक्षक: उनकी कक्षा में कौन-से बच्चे हैं, और जो नोट वे रखना चुनें।",
      ],
      after: ["सेतु कोई विज्ञापन नहीं दिखाता, डेटा नहीं बेचता, और मार्केटिंग के लिए बच्चों को ट्रैक नहीं करता।"],
    },
    {
      id: "why",
      title: "क्यों",
      paras: ["ताकि पाठ वहीं से आगे चले जहाँ बच्चा रुका था, शिक्षक देख सकें कि किसे मदद चाहिए, और आप देख सकें कि आपका बच्चा कैसा कर रहा है।"],
    },
    {
      id: "signals",
      title: "पढ़ने में मदद, कभी कोई लेबल नहीं",
      paras: [
        "सेतु देख सकता है कि पढ़कर सुनाना चालू होने पर बच्चे के ज़्यादा उत्तर सही होते हैं। ऐसा नोट केवल बच्चे के शिक्षक (और आप, अगर आप बच्चे को देखते हैं) देख सकते हैं, और केवल आपकी सहमति से। यह कुछ आज़माने का सुझाव है, कभी कोई निदान नहीं, और बच्चे को कभी नहीं दिखाया जाता।",
      ],
    },
    {
      id: "helpers",
      title: "और कौन देखता है",
      bullets: [
        "एक AI सेवा (Groq) शब्दों की व्याख्या का मसौदा बनाती है और ट्यूटर के सवालों के जवाब देती है, केवल तब जब यह कॉपी चलाने वाले ने कुंजी जोड़ी हो। उसे केवल उस जवाब के लिए ज़रूरी टेक्स्ट मिलता है, खाते की जानकारी नहीं।",
        "इस प्रोटोटाइप में परिवारों को भेजे जाने वाले SMS सिम्युलेटेड हैं: किसी फ़ोन नेटवर्क पर कुछ नहीं भेजा जाता।",
      ],
    },
    {
      id: "rights",
      title: "आपके विकल्प",
      bullets: [
        "पैरेंट पेज से देखें और डाउनलोड करें कि सेतु आपके बच्चे के बारे में क्या रखता है।",
        "कभी भी अपनी सहमति वापस लें। वैकल्पिक सुविधाएँ तुरंत बंद हो जाती हैं।",
        "पैरेंट पेज से अपने बच्चे का खाता हटाएँ। यह स्थायी है।",
      ],
    },
    { id: "contact", title: "संपर्क", paras: [CONTACT_HI] },
  ],
};

const PRIVACY_CHILD_HI: LegalText = {
  title: "गोपनीयता: सेतु तुम्हारे बारे में क्या रखता है",
  intro: "यह छोटा रूप है, तुम्हारे लिए लिखा गया। तुम्हारे माता-पिता या अभिभावक के पास लंबा रूप है।",
  sections: [
    {
      id: "collect",
      title: "सेतु क्या रखता है",
      paras: ["तुम्हारा पहला नाम और कक्षा, तुम्हारे जन्म का महीना और साल (दिन नहीं), और तुम्हारी पढ़ाई: पाठ, उत्तर और सितारे।"],
    },
    {
      id: "why",
      title: "क्यों",
      paras: ["ताकि तुम्हारा पाठ वहीं से आगे चले जहाँ तुम रुके थे, और तुम्हारे शिक्षक और परिवार तुम्हारी मदद कर सकें।"],
    },
    {
      id: "why-not",
      title: "सेतु क्या कभी नहीं करता",
      bullets: ["कभी विज्ञापन नहीं दिखाता।", "तुम्हारी जानकारी कभी नहीं बेचता।", "तुम्हारी जानकारी दूसरे बच्चों को कभी नहीं दिखाता।"],
    },
    {
      id: "rights",
      title: "कुछ बदलवाना है?",
      paras: ["अपने माता-पिता या शिक्षक से कहो। वे देख सकते हैं या हटा सकते हैं कि सेतु तुम्हारे बारे में क्या रखता है।"],
    },
  ],
};

const TERMS_PARENT_HI: LegalText = {
  title: "माता-पिता और अभिभावकों के लिए उपयोग की शर्तें",
  intro: `सेतु इस्तेमाल करने के नियम, आसान शब्दों में। संस्करण ${NOTICE_VERSION}।`,
  sections: [
    {
      id: "what",
      title: "सेतु क्या है",
      paras: [
        "सेतु एक प्रोटोटाइप है। इसके पाठ और सवाल अभ्यास के लिए लिखे गए हैं; ये आधिकारिक पाठ्यपुस्तक या बोर्ड की सामग्री नहीं हैं, और सेतु किसी परीक्षा बोर्ड से जुड़ा नहीं है।",
        "सेतु के कुछ हिस्से सिम्युलेटेड हैं और जहाँ दिखते हैं वहाँ ऐसा लिखा होता है, जैसे असली SMS गेटवे के बिना संदेश।",
      ],
    },
    {
      id: "ai",
      title: "AI के बारे में",
      paras: ["AI के मसौदे ग़लत हो सकते हैं। इसीलिए हर शब्द-कार्ड बच्चे तक पहुँचने से पहले शिक्षक जाँचते हैं।"],
    },
    {
      id: "use",
      title: "अच्छे से इस्तेमाल करें",
      bullets: ["अपना खाता इस्तेमाल करें, या साझा फ़ोन पर अपने बच्चे की प्रोफ़ाइल।", "दूसरे परिवारों की जानकारी देखने की कोशिश न करें।"],
    },
    { id: "contact", title: "संपर्क", paras: [CONTACT_HI] },
  ],
};

const TERMS_CHILD_HI: LegalText = {
  title: "नियम, तुम्हारे लिए",
  intro: "छोटे और आसान।",
  sections: [
    { id: "kind", title: "अच्छे बनो", paras: ["अपनी ही प्रोफ़ाइल इस्तेमाल करो, और अपना साइन-इन किसी को मत बताओ।"] },
    { id: "help", title: "अगर कोई बात परेशान करे", paras: ["किसी भरोसेमंद बड़े को बताओ, जैसे अपने शिक्षक या माता-पिता को।"] },
  ],
};

export const LEGAL: Record<LegalDoc, Record<Audience, Record<Lang, LegalText>>> = {
  privacy: {
    parent: { en: PRIVACY_PARENT_EN, hi: PRIVACY_PARENT_HI },
    child: { en: PRIVACY_CHILD_EN, hi: PRIVACY_CHILD_HI },
  },
  terms: {
    parent: { en: TERMS_PARENT_EN, hi: TERMS_PARENT_HI },
    child: { en: TERMS_CHILD_EN, hi: TERMS_CHILD_HI },
  },
};
