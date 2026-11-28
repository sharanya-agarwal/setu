import type { Lang } from "@/lib/i18n";
import type { OptionalFeature } from "@/lib/consent-shared";

/** How each optional feature is named for a parent, in both languages. */
export const FEATURE_COPY: Record<Lang, Record<OptionalFeature, { label: string; body: string }>> = {
  en: {
    analytics: {
      label: "Usage statistics",
      body: "Minutes spent in each part of Setu each day, kept 120 days, to learn which features help.",
    },
    readingNote: {
      label: "A private note for the teacher about read-aloud",
      body: "Whether read-aloud was on when each practice question was answered. Only the class teacher sees a short tip from it (for example, keep read-aloud on). Your child never sees a score or label. Switching this off deletes these records.",
    },
  },
  hi: {
    analytics: {
      label: "उपयोग के आँकड़े",
      body: "हर दिन सेतु के हर हिस्से में बिताए मिनट, 120 दिन तक, यह जानने के लिए कि कौन-सी सुविधाएँ मदद करती हैं।",
    },
    readingNote: {
      label: "पढ़कर सुनाने के बारे में शिक्षक के लिए निजी नोट",
      body: "हर अभ्यास सवाल का जवाब देते समय पढ़कर सुनाना चालू था या नहीं। इससे बना छोटा सुझाव (जैसे, पढ़कर सुनाना चालू रखें) सिर्फ़ कक्षा के शिक्षक देखते हैं। आपके बच्चे को कोई अंक या नाम नहीं दिखता। इसे बंद करने पर ये रिकॉर्ड मिट जाते हैं।",
    },
  },
};
