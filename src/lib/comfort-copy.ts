"use client";

import { useLanguage, type Lang } from "@/lib/i18n";

/**
 * Words for reading comfort, the teacher's private note and the parent tips, in
 * English and Hindi. Kept in one place so they can be checked together.
 *
 * Rule for every string a child can see: no condition words (no "dyslexia",
 * "disorder", "difficulty", "slow", "weak"). The supports are for everyone.
 */
const EN = {
  // Reading comfort (child-facing)
  comfortTitle: "Reading comfort",
  comfortHelp: "Make reading easier on your eyes and ears. Everyone can use these. They are saved for you on this phone and in your profile.",
  comfortButton: "Reading comfort",
  textSize: "Text size",
  sizeNormal: "Normal",
  sizeLarge: "Large",
  sizeLarger: "Larger",
  spacing: "Space between letters and words",
  spacingNormal: "Normal",
  spacingWide: "Wide",
  spacingWider: "Wider",
  lineFocus: "Line focus",
  lineFocusHelp: "A bright band follows your finger and the rest goes dim.",
  autoRead: "Read aloud as I go",
  autoReadHelp: "Each lesson card and question is read out with this phone's own voice. Works without internet.",
  highlight: "Highlight each word as it is read",
  chunks: "Shorter chunks",
  chunksHelp: "Lesson text shows one sentence at a time, with space between.",
  preview: "This is how your lesson text will look. Water comes from rivers, wells and rain.",
  reset: "Back to normal",
  savedHere: "Saved",
  // Read-aloud on a question
  readAloud: "Read aloud",
  stopReading: "Stop",
  noVoice: "This phone has no voice for reading aloud. Your text settings still work.",
  nowReading: "Now reading",
  close: "Close",
} as const;

type Copy = Record<keyof typeof EN, string>;

const HI: Copy = {
  comfortTitle: "पढ़ने में आसानी",
  comfortHelp: "पढ़ना आँखों और कानों के लिए आसान बनाएँ। ये सबके लिए हैं। ये इस फ़ोन पर और आपकी प्रोफ़ाइल में आपके लिए सहेजे जाते हैं।",
  comfortButton: "पढ़ने में आसानी",
  textSize: "अक्षरों का आकार",
  sizeNormal: "सामान्य",
  sizeLarge: "बड़ा",
  sizeLarger: "और बड़ा",
  spacing: "अक्षरों और शब्दों के बीच जगह",
  spacingNormal: "सामान्य",
  spacingWide: "ज़्यादा",
  spacingWider: "और ज़्यादा",
  lineFocus: "एक पंक्ति पर ध्यान",
  lineFocusHelp: "एक चमकीली पट्टी आपकी उँगली के साथ चलती है और बाकी हिस्सा धुंधला हो जाता है।",
  autoRead: "साथ-साथ पढ़कर सुनाएँ",
  autoReadHelp: "हर पाठ कार्ड और सवाल इस फ़ोन की अपनी आवाज़ में पढ़ा जाता है। बिना इंटरनेट के भी चलता है।",
  highlight: "पढ़ा जा रहा हर शब्द चमकाएँ",
  chunks: "छोटे हिस्से",
  chunksHelp: "पाठ का हर वाक्य अलग पंक्ति में, बीच में जगह के साथ दिखता है।",
  preview: "आपके पाठ के अक्षर ऐसे दिखेंगे। पानी नदी, कुएँ और बारिश से आता है।",
  reset: "सामान्य पर लौटें",
  savedHere: "सहेजा गया",
  readAloud: "पढ़कर सुनाएँ",
  stopReading: "रोकें",
  noVoice: "इस फ़ोन में पढ़कर सुनाने की आवाज़ नहीं है। अक्षरों की सेटिंग फिर भी काम करती हैं।",
  nowReading: "अभी पढ़ा जा रहा है",
  close: "बंद करें",
};

const DICTS: Record<Lang, Copy> = { en: EN, hi: HI };

export function comfortCopy(lang: Lang): Copy {
  return DICTS[lang] ?? EN;
}

export function useComfortCopy(): Copy {
  const { lang } = useLanguage();
  return comfortCopy(lang);
}
