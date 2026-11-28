/**
 * The "School closed" kit: one parent SMS and one call script per level group.
 *
 * The questions come from the beginner science lesson "Water: sources, uses and
 * saving water" (gen-science-g12-food-water-and-air-l3), questions q1-q3, shortened
 * to fit an SMS. Kept free of imports so scripts/test-sms.mjs can load it with Node.
 *
 * SENDING IS SIMULATED. No SMS gateway is connected; the kit only shows and logs what
 * would be sent.
 */

export type KitLevel = "new" | "start" | "build" | "ready";

export interface SmsQuestion {
  /** The number a parent types first in the reply ("1 B"). */
  no: number;
  /** Letter of the right option. */
  answer: string;
  options: string[];
  /** For the teacher's screen. */
  en: string;
  lessonQuestionId: string;
  skill: string;
}

export const SMS_QUESTIONS: SmsQuestion[] = [
  { no: 1, answer: "B", options: ["A", "B", "C"], en: "Main natural source of fresh water? A tap  B rain  C bottle", lessonQuestionId: "q1", skill: "Water sources" },
  { no: 2, answer: "B", options: ["A", "B", "C"], en: "Why can't we drink sea water? A cold  B salty  C heavy", lessonQuestionId: "q2", skill: "Water properties" },
  { no: 3, answer: "A", options: ["A", "B", "C"], en: "A tap fills 1 bucket a minute. Left on 4 minutes, how many buckets? A 4  B 1  C 8", lessonQuestionId: "q3", skill: "Saving water" },
];

export function smsQuestion(no: number): SmsQuestion | null {
  return SMS_QUESTIONS.find((q) => q.no === no) ?? null;
}

/** Which question each group gets. Children with no answers yet start at question 1. */
export const QUESTION_FOR_LEVEL: Record<KitLevel, number> = { new: 1, start: 1, build: 2, ready: 3 };

/** Default SMS per group, in Hindi (Devanagari) and in Hindi written in Roman letters. */
export const KIT_SMS: Record<KitLevel, { hi: string; roman: string }> = {
  start: {
    hi: "सेतु: स्कूल बंद है। सवाल 1: मीठे पानी का मुख्य स्रोत? A नल B वर्षा C बोतल। जवाब भेजें: 1 फिर अक्षर",
    roman: "Setu: school band hai. Sawal 1: meethe paani ka mukhya srot? A nal B varsha C botal. Jawab bhejein: 1 phir akshar",
  },
  new: {
    hi: "सेतु: स्कूल बंद है। सवाल 1: मीठे पानी का मुख्य स्रोत? A नल B वर्षा C बोतल। जवाब भेजें: 1 फिर अक्षर",
    roman: "Setu: school band hai. Sawal 1: meethe paani ka mukhya srot? A nal B varsha C botal. Jawab bhejein: 1 phir akshar",
  },
  build: {
    hi: "सेतु: स्कूल बंद है। सवाल 2: हम समुद्र का पानी क्यों नहीं पीते? A ठंडा B खारा C भारी। जवाब भेजें: 2 फिर अक्षर",
    roman: "Setu: school band hai. Sawal 2: hum samudra ka paani kyon nahin peete? A thanda B khaara C bhaari. Jawab: 2 phir akshar",
  },
  ready: {
    hi: "सेतु: स्कूल बंद है। सवाल 3: नल हर मिनट 1 बाल्टी भरे, 4 मिनट खुला रहे तो कितनी बाल्टी? A 4 B 1 C 8। जवाब: 3 फिर अक्षर",
    roman: "Setu: school band hai. Sawal 3: nal har minute 1 baalti bhare, 4 minute khula rahe to kitni baalti? A 4 B 1 C 8. Jawab: 3 phir akshar",
  },
};

/**
 * The same messages in English: the starting point when the parents' language is not
 * Hindi. The teacher (or an AI draft she then checks) writes them in the family's
 * language; the reply format "1 B" stays the same in every language.
 */
export const KIT_SMS_EN: Record<KitLevel, string> = {
  start: "Setu: school is closed. Q1: main natural source of fresh water? A tap B rain C bottle. Reply: 1 then the letter",
  new: "Setu: school is closed. Q1: main natural source of fresh water? A tap B rain C bottle. Reply: 1 then the letter",
  build: "Setu: school is closed. Q2: why can't we drink sea water? A cold B salty C heavy. Reply: 2 then the letter",
  ready: "Setu: school is closed. Q3: a tap fills 1 bucket a minute. Open 4 minutes, how many buckets? A 4 B 1 C 8. Reply: 3 then the letter",
};

/** Hard limit on one closure SMS, in characters. */
export const SMS_MAX_CHARS = 160;

/*
 * SMS parts. Text made only of GSM-7 characters fits 160 characters in one SMS (153
 * per part when split). Anything else, Devanagari included, goes as UCS-2: 70
 * characters in one SMS, 67 per part when split (3GPP TS 23.038 and 23.040).
 */
const GSM7 =
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà";

export function smsEncoding(text: string): "GSM-7" | "UCS-2" {
  for (const ch of text) if (!GSM7.includes(ch)) return "UCS-2";
  return "GSM-7";
}

export function smsParts(text: string): { chars: number; parts: number; encoding: "GSM-7" | "UCS-2" } {
  const encoding = smsEncoding(text);
  const chars = text.length;
  const single = encoding === "GSM-7" ? 160 : 70;
  const multi = encoding === "GSM-7" ? 153 : 67;
  const parts = chars === 0 ? 0 : chars <= single ? 1 : Math.ceil(chars / multi);
  return { chars, parts, encoding };
}

/** A teacher's edited message: trimmed, single-spaced, and refused past the limit. */
export function checkSmsText(text: string): { ok: true; text: string } | { ok: false; error: string } {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (!clean) return { ok: false, error: "empty" };
  if (clean.length > SMS_MAX_CHARS) return { ok: false, error: "too_long" };
  return { ok: true, text: clean };
}

/** Phone-call script per group, Hindi and English. "[name]" is filled in on screen. */
export const CALL_SCRIPTS: Record<KitLevel, { hi: string[]; en: string[] }> = {
  start: {
    hi: [
      "नमस्ते, मैं [name] की टीचर बोल रही हूँ। घर में सब ठीक और सुरक्षित हैं?",
      "क्या [name] दो मिनट फ़ोन पर आ सकता/सकती है?",
      "पूछिए: तुम्हारे घर का पानी कहाँ से आता है? सुनिए, फिर बताइए कि वर्षा से नदी, तालाब और कुएँ भरते हैं।",
      "बताइए: अगला SMS आएगा, उसका जवाब सवाल का नंबर और अक्षर लिखकर भेजें।",
    ],
    en: [
      "Namaste, I am [name]'s teacher. Is everyone at home safe and well?",
      "Can [name] come to the phone for two minutes?",
      "Ask: where does the water in your home come from? Listen, then explain that rain fills rivers, ponds and wells.",
      "Say: another SMS will come. Reply with the question number and the letter.",
    ],
  },
  new: {
    hi: [
      "नमस्ते, मैं [name] की टीचर बोल रही हूँ। घर में सब ठीक और सुरक्षित हैं?",
      "क्या घर में कोई फ़ोन है जिस पर [name] पढ़ सके? स्मार्टफ़ोन या सादा फ़ोन?",
      "पूछिए: तुम्हारे घर का पानी कहाँ से आता है? सुनिए और उसके जवाब से अंदाज़ा लगाइए कि कहाँ से शुरू करें।",
      "बताइए: SMS से सवाल आएँगे, जवाब सवाल का नंबर और अक्षर लिखकर भेजें।",
    ],
    en: [
      "Namaste, I am [name]'s teacher. Is everyone at home safe and well?",
      "Is there a phone at home [name] can learn on? A smartphone or a basic phone?",
      "Ask: where does the water in your home come from? Listen, and use the answer to judge where to start.",
      "Say: questions will come by SMS. Reply with the question number and the letter.",
    ],
  },
  build: {
    hi: [
      "नमस्ते, मैं [name] की टीचर बोल रही हूँ। घर में सब ठीक और सुरक्षित हैं?",
      "क्या [name] दो मिनट फ़ोन पर आ सकता/सकती है?",
      "पूछिए: हम समुद्र का पानी क्यों नहीं पीते? फिर: घर में पानी बचाने के दो तरीके बताओ।",
      "बताइए: अगला SMS आएगा, उसका जवाब सवाल का नंबर और अक्षर लिखकर भेजें।",
    ],
    en: [
      "Namaste, I am [name]'s teacher. Is everyone at home safe and well?",
      "Can [name] come to the phone for two minutes?",
      "Ask: why can't we drink sea water? Then: tell me two ways to save water at home.",
      "Say: another SMS will come. Reply with the question number and the letter.",
    ],
  },
  ready: {
    hi: [
      "नमस्ते, मैं [name] की टीचर बोल रही हूँ। घर में सब ठीक और सुरक्षित हैं?",
      "क्या [name] दो मिनट फ़ोन पर आ सकता/सकती है?",
      "पूछिए: नल हर मिनट 1 बाल्टी भरे, तो 4 मिनट में कितनी? फिर: आज घर में कितनी बाल्टी पानी लगा, गिनकर बताना।",
      "बताइए: अगला SMS आएगा, उसका जवाब सवाल का नंबर और अक्षर लिखकर भेजें।",
    ],
    en: [
      "Namaste, I am [name]'s teacher. Is everyone at home safe and well?",
      "Can [name] come to the phone for two minutes?",
      "Ask: a tap fills 1 bucket a minute, how many in 4 minutes? Then: count how many buckets your home used today.",
      "Say: another SMS will come. Reply with the question number and the letter.",
    ],
  },
};

/** Reply texts sent back to a parent (simulated). Hindi first, then English. */
export const SMS_REPLIES = {
  right: "सेतु: सही जवाब! शाबाश। Setu: right answer, well done.",
  wrong: (correct: string) => `सेतु: जवाब मिल गया। सही जवाब ${correct} है। Setu: answer received. The right answer is ${correct}.`,
  help: "सेतु: जवाब ऐसे भेजें: सवाल का नंबर और अक्षर, जैसे 1 B. Setu: reply with the question number and letter.",
  unknownNumber: "सेतु: यह नंबर किसी कक्षा से जुड़ा नहीं है। टीचर से बात करें। Setu: this number is not linked to a class.",
  unknownQuestion: "सेतु: यह सवाल नंबर नहीं मिला। SMS में दिया नंबर लिखें। Setu: question number not found.",
  whichChild: (names: string[]) =>
    `सेतु: इस फ़ोन पर ${names.length} बच्चे हैं। नाम भी लिखें, जैसे 1 B ${names[0]}. Setu: add the child's name.`,
} as const;
