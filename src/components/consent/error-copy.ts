import type { Lang } from "@/lib/i18n";

/**
 * The consent APIs send a stable `code` next to their English `error`
 * (ConsentErrorCode in src/lib/consent-shared.ts, plus a few route-level ones). Each
 * screen shows the message in the reader's language from here; an unknown code falls
 * back to the server's English text, then to the screen's own "try again".
 */
const ERRORS: Record<Lang, Record<string, string>> = {
  en: {
    "bad-code": "That code isn't working. It may have expired: ask your child for a new one.",
    "not-linked": "That child isn't linked to your account.",
    "other-parent":
      "This student is connected to a different parent account that has already answered. If that isn't you, write to us through the Suggestion box in Settings and we will sort it out.",
    "tick-both": "Please tick both boxes to confirm.",
    "confirm-name": "Type the name exactly as shown to confirm.",
    "no-consent": "There is no yes in force for this child right now.",
    "child-limit": "Your parent account can't add another child right now.",
    gone: "That account is not here any more.",
    adult: "This student is 18 or older and manages their own data from their own account.",
    "birth-earlier": "Your birth month and year are already saved. If they need to be earlier, a parent can change them from their parent page.",
    "birth-saved": "Your birth month and year are already saved.",
    "bad-birth": "Please choose a month and a year.",
    "no-mail": "Setu can't send email yet. Show your parent the code instead.",
    "mail-failed": "The email didn't go. Try again in a moment.",
    "bad-confirm": "That link isn't working. It may have expired or been used already: say yes again from the start.",
    "too-many": "Too many tries. Please wait a little and try again.",
    "signed-out": "Please sign in to a parent account.",
    "not-parent": "Only a parent account can say yes.",
    minor: "For a student under 18, a parent deletes the account from their parent page.",
    "bad-password": "That password isn't right.",
    "own-email": "That's your own email. Ask for your parent's.",
  },
  hi: {
    "bad-code": "यह कोड काम नहीं कर रहा। हो सकता है इसकी समय-सीमा ख़त्म हो गई हो: अपने बच्चे से नया कोड माँगें।",
    "not-linked": "यह बच्चा आपके खाते से जुड़ा नहीं है।",
    "other-parent":
      "यह छात्र किसी दूसरे पैरेंट खाते से जुड़ा है, जो पहले ही जवाब दे चुका है। अगर वह आप नहीं हैं, तो Settings के Suggestion box से हमें लिखें, हम इसे ठीक कर देंगे।",
    "tick-both": "पुष्टि के लिए कृपया दोनों बॉक्स पर टिक करें।",
    "confirm-name": "पुष्टि के लिए नाम ठीक वैसे ही लिखें जैसा दिखाया गया है।",
    "no-consent": "इस बच्चे के लिए अभी कोई हाँ लागू नहीं है।",
    "child-limit": "आपका पैरेंट खाता अभी और बच्चे नहीं जोड़ सकता।",
    gone: "यह खाता अब यहाँ नहीं है।",
    adult: "यह छात्र 18 साल या उससे बड़ा है और अपने डेटा को अपने खाते से ख़ुद संभालता है।",
    "birth-earlier": "तुम्हारे जन्म का महीना और साल पहले से सेव हैं। अगर उन्हें पहले का करना है, तो माता-पिता अपने पैरेंट पेज से बदल सकते हैं।",
    "birth-saved": "तुम्हारे जन्म का महीना और साल पहले से सेव हैं।",
    "bad-birth": "कृपया महीना और साल चुनें।",
    "no-mail": "सेतु अभी ईमेल नहीं भेज सकता। इसकी जगह माता-पिता को कोड दिखाओ।",
    "mail-failed": "ईमेल नहीं गया। थोड़ी देर में फिर कोशिश करें।",
    "bad-confirm": "यह लिंक काम नहीं कर रहा। हो सकता है इसकी समय-सीमा ख़त्म हो गई हो या यह पहले इस्तेमाल हो चुका हो: शुरू से फिर हाँ कहें।",
    "too-many": "बहुत ज़्यादा कोशिशें। थोड़ा रुककर फिर कोशिश करें।",
    "signed-out": "कृपया पैरेंट खाते में साइन इन करें।",
    "not-parent": "केवल पैरेंट खाता ही हाँ कह सकता है।",
    minor: "18 साल से कम उम्र के छात्र का खाता माता-पिता अपने पैरेंट पेज से डिलीट करते हैं।",
    "bad-password": "यह पासवर्ड सही नहीं है।",
    "own-email": "यह तुम्हारा अपना ईमेल है। माता-पिता का ईमेल पूछो।",
  },
};

/** The message to show for a failed consent request, in `lang`. */
export function consentErrorText(data: unknown, lang: Lang, fallback: string): string {
  const d = (data ?? {}) as { code?: unknown; error?: unknown };
  const table = ERRORS[lang] ?? ERRORS.en;
  if (typeof d.code === "string" && table[d.code]) return table[d.code];
  // An unknown code: the server's own (English) words say more than a generic line.
  if (typeof d.error === "string" && d.error) return d.error;
  return fallback;
}
