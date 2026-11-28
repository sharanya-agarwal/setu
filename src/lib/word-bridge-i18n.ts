"use client";

import { useLanguage } from "./i18n";

/**
 * Interface strings for the word bridge, the Both-languages view and low-data mode,
 * in English and Hindi. Kept beside the feature (rather than in i18n.tsx) so it can
 * change without touching the shared dictionary. Usage: const w = useWbT(); w("key", "English").
 */
const HI: Record<string, string> = {
  // tags
  "wb.tag.aiUnchecked": "AI का मसौदा, अभी जाँचा नहीं गया",
  "wb.tag.unchecked": "अभी जाँचा नहीं गया",
  "wb.tag.aiChecked": "AI का मसौदा, शिक्षक ने जाँचा",
  "wb.tag.aiEdited": "AI का मसौदा, शिक्षक ने बदला और जाँचा",
  "wb.tag.teacher": "शिक्षक ने लिखा और जाँचा",
  "wb.tag.lessonChecked": "पाठ के शब्दकोश से, शिक्षक ने जाँचा",
  "wb.tag.lessonEdited": "पाठ के शब्दकोश से, शिक्षक ने बदला और जाँचा",
  "wb.tag.glossary": "पाठ के शब्दकोश से",

  // student card
  "wb.card.meaning": "आसान शब्दों में",
  "wb.card.example": "रोज़ की ज़िंदगी में",
  "wb.card.english": "अंग्रेज़ी में",
  "wb.card.hear": "सुनो",
  "wb.card.stop": "रोको",
  "wb.card.teacherClip": "शिक्षक की आवाज़: {lang}",
  "wb.card.noHindiVoice": "इस फ़ोन में हिन्दी आवाज़ नहीं है। शब्द पढ़कर देखो या शिक्षक से पूछो।",
  "wb.card.noVoice": "इस फ़ोन पर पढ़कर सुनाना काम नहीं करता।",
  "wb.card.clipOffline": "शिक्षक की आवाज़ अभी इस फ़ोन पर सेव नहीं है। इंटरनेट मिलने पर एक बार चलाओ।",
  "wb.card.glossaryNote": "तुम्हारे शिक्षक ने इस शब्द का कार्ड अभी नहीं जाँचा है, इसलिए यह पाठ का अपना अर्थ है।",
  "wb.card.close": "बंद करो",

  // both-languages view
  "wb.both.on": "दोनों भाषाएँ",
  "wb.both.off": "एक भाषा",
  "wb.both.title": "हिन्दी और अंग्रेज़ी साथ-साथ",
  "wb.both.hint": "रेखांकित शब्द पर टैप करो, उसका आसान अर्थ देखने के लिए।",
  "wb.both.loading": "हिन्दी पाठ लोड हो रहा है…",
  "wb.both.missing": "इस पाठ का अभी हिन्दी रूप नहीं है, इसलिए यह केवल अंग्रेज़ी में है। सेतु पाठों का मशीन से अनुवाद नहीं करता।",
  "wb.both.offlineMissing": "हिन्दी पाठ इस फ़ोन पर सेव नहीं है और अभी इंटरनेट नहीं है। इंटरनेट मिलने पर एक बार यह पाठ खोलो।",
  "wb.both.hindi": "हिन्दी",
  "wb.both.english": "English",
  "wb.both.words": "मुख्य शब्द",
  "wb.both.cardsFromDevice": "शब्द-कार्ड इस फ़ोन से दिखाए जा रहे हैं (अभी इंटरनेट नहीं है)।",
  "wb.both.checkedCount": "{n} शब्द-कार्ड शिक्षक ने जाँचे हैं",

  // teacher tools inside the lesson
  "wb.flag.button": "हिन्दी में गलती बताएँ",
  "wb.flag.placeholder": "क्या गलत या कठिन लगा?",
  "wb.flag.send": "भेजें",
  "wb.flag.sent": "नोट सेव हो गया। यह पाठ की सामग्री अपने-आप नहीं बदलता।",
  "wb.teacher.editLink": "इस पाठ के शब्द-कार्ड जाँचें",

  // low data
  "wb.low.label": "कम डेटा",
  "wb.low.on": "कम डेटा चालू: तस्वीरें और आवाज़ें अपने-आप डाउनलोड नहीं होंगी।",

  // editor
  "wb.ed.title": "शब्द-सेतु",
  "wb.ed.intro": "सेतु इस पाठ के मुख्य शब्दों के लिए आसान-हिन्दी कार्ड का मसौदा बनाता है। जब तक आप कोई कार्ड स्वीकार नहीं करते, वह बच्चों तक नहीं पहुँचता।",
  "wb.ed.class": "कक्षा",
  "wb.ed.draft": "AI से मसौदा बनाएँ",
  "wb.ed.redraft": "बिना जाँचे कार्ड दोबारा बनाएँ",
  "wb.ed.drafting": "मसौदा बन रहा है…",
  "wb.ed.aiUnavailable": "AI मसौदा उपलब्ध नहीं है, अपना खुद लिखें।",
  "wb.ed.aiFailed": "AI मसौदा इस बार नहीं बन पाया। कार्ड पाठ के शब्दकोश से शुरू हुए हैं: इन्हें आसान बनाएँ, या फिर कोशिश करें।",
  "wb.ed.aiDone": "{n} कार्ड का मसौदा बना। हर कार्ड को पढ़कर स्वीकार करें, बदलें या हटाएँ।",
  "wb.ed.nothingToDraft": "हर शब्द का कार्ड पहले से है। बिना जाँचे कार्ड बदलने के लिए \"बिना जाँचे कार्ड दोबारा बनाएँ\" दबाएँ।",
  "wb.ed.counts": "{a} स्वीकार · {d} जाँच बाकी · {r} हटाए गए",
  "wb.ed.noCards": "अभी कोई कार्ड नहीं। ऊपर के बटन से मसौदा बनाएँ। AI न हो तो पाठ के शब्दों वाले खाली कार्ड बनेंगे, जिन्हें आप भर सकती हैं।",
  "wb.ed.noVocab": "इस पाठ में शब्द-सूची नहीं है।",
  "wb.ed.noClass": "अभी आपकी कोई कक्षा नहीं है। डेमो के लिए npm run seed:demo चलाएँ।",
  "wb.ed.noHindi": "इस पाठ का हिन्दी रूप नहीं है। कार्ड फिर भी लिखे जा सकते हैं।",
  "wb.ed.hiTerm": "पाठ्यपुस्तक का हिन्दी शब्द",
  "wb.ed.enTerm": "अंग्रेज़ी शब्द",
  "wb.ed.simpleHi": "आसान हिन्दी में अर्थ",
  "wb.ed.exampleHi": "रोज़ का उदाहरण",
  "wb.ed.forms": "पाठ में इसी शब्द के और रूप (कॉमा से अलग)",
  "wb.ed.approve": "स्वीकार करें",
  "wb.ed.save": "सेव करें",
  "wb.ed.reject": "हटाएँ",
  "wb.ed.reopen": "फिर से जाँचें",
  "wb.ed.statusDraft": "जाँच बाकी",
  "wb.ed.statusApproved": "स्वीकार: बच्चे इसे देख सकते हैं",
  "wb.ed.statusRejected": "हटाया गया: बच्चे इसे नहीं देखते",
  "wb.ed.needText": "स्वीकार करने से पहले आसान-हिन्दी अर्थ लिखें।",
  "wb.ed.clip": "घर की भाषा में आवाज़ (10 सेकंड तक)",
  "wb.ed.clipLang": "भाषा का नाम",
  "wb.ed.clipLangPh": "जैसे हल्बी, गोंडी",
  "wb.ed.adult": "मैं वयस्क हूँ और यह मेरी अपनी आवाज़ है। किसी बच्चे की आवाज़ कभी रिकॉर्ड न करें।",
  "wb.ed.record": "रिकॉर्ड करें",
  "wb.ed.stopRec": "रोकें",
  "wb.ed.play": "चलाएँ",
  "wb.ed.deleteClip": "आवाज़ हटाएँ",
  "wb.ed.recording": "रिकॉर्ड हो रहा है… {s} सेकंड बाकी",
  "wb.ed.noMic": "इस ब्राउज़र में माइक नहीं मिला या अनुमति नहीं मिली।",
  "wb.ed.flags": "हिन्दी पाठ पर आपके नोट",
  "wb.ed.resolve": "हो गया",
  "wb.ed.sectionWords": "शब्द-सूची",
  "wb.ed.open": "पाठ खोलें",
  "wb.ed.back": "मेरी कक्षा",
  "wb.ed.privacy": "आवाज़ें केवल इस सर्वर पर आपकी कक्षा के लिए रखी जाती हैं और बच्चे इन्हें तभी सुनते हैं जब कार्ड स्वीकार हो।",

  // teacher home link
  "wb.home.title": "शब्द-सेतु",
  "wb.home.body": "पाठ के कठिन शब्दों के लिए आसान-हिन्दी कार्ड जाँचें और घर की भाषा में आवाज़ जोड़ें।",
  "wb.home.open": "पानी वाला पाठ खोलें",
  "wb.home.pick": "पाठ चुनें",
  "wb.home.pickOrLang": "पाठ चुनें या भाषाएँ तय करें",

  // class languages (any language, anywhere)
  "wb.lang.title": "कक्षा की भाषाएँ",
  "wb.lang.body": "सेतु किसी भी कक्षा के लिए है जहाँ पढ़ाई की भाषा बच्चों के घर की भाषा नहीं है, भारत में या कहीं और।",
  "wb.lang.teaching": "पढ़ाई की भाषा",
  "wb.lang.home": "ज़्यादातर बच्चों के घर की भाषा",
  "wb.lang.homePh": "कोई भी भाषा लिखें",
  "wb.lang.examples": "उदाहरण:",
  "wb.lang.save": "भाषा सेव करें",
  "wb.lang.saved": "सेव हो गया।",
  "wb.lang.aiWarn": "AI छोटी भाषाओं को अक्सर ठीक से नहीं जानता। घर की भाषा वाला शब्द तब तक AI का मसौदा है जब तक आप उसे जाँच न लें; आप उसे खुद लिख या रिकॉर्ड कर सकती हैं।",
  "wb.lang.teachingNote": "इस प्रोटोटाइप में पाठों का दूसरा रूप केवल हिन्दी में है, इसलिए कार्ड हिन्दी और अंग्रेज़ी से शुरू होते हैं।",
  "wb.lang.none": "घर की भाषा अभी नहीं चुनी गई",

  // lesson picker
  "wb.pick.title": "शब्द-सेतु: पाठ चुनें",
  "wb.pick.intro": "वे पाठ जिनकी शब्द-सूची है। हिन्दी रूप वाले पाठ पहले हैं।",
  "wb.pick.search": "पाठ खोजें",
  "wb.pick.hasHindi": "हिन्दी रूप है",
  "wb.pick.noHindi": "केवल अंग्रेज़ी",
  "wb.pick.words": "{n} शब्द",
  "wb.pick.cards": "{a} स्वीकार, {d} जाँच बाकी",
  "wb.pick.none": "कोई पाठ नहीं मिला।",
  "wb.pick.example": "उदाहरण पाठ",

  // editor additions
  "wb.ed.homeTerm": "{lang} में शब्द",
  "wb.ed.homeTermNoLang": "घर की भाषा में शब्द (पहले ऊपर भाषा चुनें)",
  "wb.ed.homeTermPh": "खुद लिखें, या खाली छोड़ें",
  "wb.ed.homeTermAi": "AI का अनुमान: जाँचें, यह गलत हो सकता है",
  "wb.ed.aiOff": "इस सर्वर पर AI कुंजी नहीं है: मसौदा बटन पाठ के शब्दों वाले खाली कार्ड बनाएगा, जिन्हें आप भरें।",
  "wb.ed.saved": "सेव हो गया",
  "wb.card.home": "{lang} में",
  "wb.card.homeFallback": "घर की भाषा",
  "wb.ed.backPick": "सभी पाठ",
  "wb.ed.cardsTitle": "शब्द-कार्ड",
  "wb.ed.glossary": "पाठ का शब्दकोश",
  "wb.ed.saveApproved": "बदलाव सेव करें",
  "wb.ed.unapprove": "बच्चों से छिपाएँ",
  "wb.ed.onlyTitle": "शिक्षकों के लिए",
  "wb.ed.onlyBody": "शब्द-कार्ड कक्षा के शिक्षक जाँचते हैं।",
  "wb.ed.errorTitle": "शब्द-सेतु नहीं खुल पाया",
  "wb.ed.loading": "लोड हो रहा है…",
  "wb.ed.needLang": "लिखें कि आवाज़ किस भाषा में है।",
  "wb.ed.needAdult": "पहले बॉक्स पर टिक करें: केवल किसी वयस्क की अपनी आवाज़।",
  "wb.lang.loadError": "कक्षा की भाषाएँ लोड नहीं हो पाईं।",
  "wb.ed.preview": "बच्चे की तरह देखें",
};

export function useWbT() {
  const { lang } = useLanguage();
  return (key: string, en: string, vars?: Record<string, string | number>) => {
    let s = (lang === "hi" ? HI[key] : undefined) ?? en;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
}
