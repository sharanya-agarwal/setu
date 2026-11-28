"use client";

import { useCallback } from "react";
import { useLanguage } from "./i18n";

/**
 * Interface strings for "When school stops": offline saving, the teacher's class view
 * and closure kit, the basic-phone simulator and shared-phone profiles. English is
 * passed at the call site; Hindi lives here. Usage: const r = useRT(); r("key", "English", { n: 3 }).
 */
const HI: Record<string, string> = {
  // offline bar
  "off.online": "ऑनलाइन",
  "off.offline": "ऑफ़लाइन",
  "off.queued": "{n} जवाब भेजने बाकी",
  "off.save": "ऑफ़लाइन के लिए सेव करो",
  "off.saving": "सेव हो रहा है…",
  "off.savedRemove": "ऑफ़लाइन सेव है · हटाओ",
  "off.savedMsg": "इस फ़ोन पर सेव हो गया (सिर्फ़ शब्द)। बिना इंटरनेट के खुलेगा।",
  "off.unsupported": "यह ब्राउज़र पाठ ऑफ़लाइन नहीं रख सकता।",
  "off.needOnline": "यह पाठ सेव करने के लिए एक बार इंटरनेट से जुड़ो।",
  "off.failed": "सेव नहीं हुआ। अच्छे नेटवर्क में फिर कोशिश करो।",
  "off.homeTitle": "इस फ़ोन पर सेव किए पाठ",
  "off.homeBody": "ये पाठ बिना इंटरनेट के खुलते हैं। जवाब फ़ोन में रहते हैं और नेटवर्क आने पर अपने-आप भेजे जाते हैं।",

  // class view
  "cls.offline": "इंटरनेट नहीं है। कक्षा की सूची के लिए नेटवर्क चाहिए।",
  "cls.onlyTitle": "शिक्षकों के लिए",
  "cls.onlyBody": "यह पेज शिक्षक खातों के लिए है।",
  "cls.errorTitle": "आपकी कक्षा लोड नहीं हो सकी",
  "cls.loading": "लोड हो रहा है…",
  "cls.noClassTitle": "अभी कोई कक्षा नहीं",
  "cls.noClassBody": "डेमो कक्षा बनाने के लिए npm run seed:demo चलाएँ।",
  "cls.empty": "इस कक्षा में अभी कोई बच्चा नहीं है।",
  "cls.count": "{n} बच्चे",
  "cls.demo": "डेमो कक्षा: यहाँ हर नाम और नंबर बनावटी है।",
  "cls.notReachedTitle": "{n}+ दिन से संपर्क नहीं",
  "cls.notReachedHow": "पिछली बार कब बच्चे ने पढ़ाई की, फ़ोन से जवाब पहुँचे, परिवार ने SMS का जवाब दिया, या आपने कॉल करके बात की, यह सब गिना जाता है।",
  "cls.allReached": "पिछले {n} दिनों में सबसे संपर्क हुआ है।",
  "cls.byLevel": "पूरी कक्षा, स्तर के हिसाब से",
  "cls.levelHow": "स्तर बच्चे के जवाबों से बनता है, कक्षा या उम्र से नहीं। सीमाएँ एक शुरुआती अंदाज़ा हैं; अपने बच्चों को आप सबसे अच्छी तरह जानती हैं।",
  "cls.never": "अभी तक कोई संपर्क नहीं",
  "cls.today": "आज",
  "cls.yesterday": "कल",
  "cls.daysAgo": "{n} दिन पहले",
  "cls.bySt": "पढ़ाई की",
  "cls.bySy": "जवाब पहुँचे",
  "cls.bySms": "SMS जवाब",
  "cls.byCall": "कॉल पर बात हुई",
  "cls.logFailed": "कॉल सेव नहीं हुई। इंटरनेट देखकर फिर कोशिश करें।",
  "cls.noAnswers": "अभी कोई जवाब नहीं",
  "cls.right": "{n} में से {p}% सही",
  "cls.lastCallOk": "पिछली कॉल: बात हुई",
  "cls.lastCallNo": "पिछली कॉल: बात नहीं हुई",
  "cls.sharedPhone": "परिवार का फ़ोन साझा है",
  "cls.noPhone": "फ़ोन नंबर नहीं",
  "cls.logCall": "कॉल लिखें:",
  "cls.reached": "बात हुई",
  "cls.notReachedBtn": "बात नहीं हुई",

  // levels
  "lvl.start": "शुरुआत (45% से कम सही)",
  "lvl.build": "आगे बढ़ रहे (45-69% सही)",
  "lvl.ready": "आगे के लिए तैयार (70%+ सही)",
  "lvl.new": "अभी कम जवाब (4 से कम)",

  // closure kit
  "kit.title": "स्कूल बंद",
  "kit.open": "स्कूल बंद है: किट खोलें",
  "kit.close": "किट छिपाएँ",
  "kit.what": "बाढ़, गर्मी या किसी भी बंदी में: हर स्तर-समूह के परिवारों के लिए एक छोटा SMS, और फ़ोन कॉल की स्क्रिप्ट। आपकी चुनी किसी भी भाषा में।",
  "kit.simBanner": "नकली (सिम्युलेटेड): कोई SMS गेटवे नहीं जुड़ा है। कोई संदेश असली फ़ोन तक नहीं जाता; संदेश लॉग होते हैं और सादे-फ़ोन सिम्युलेटर में दिखते हैं।",
  "kit.langLabel": "माता-पिता की भाषा",
  "kit.langBuiltIn": "इस भाषा के लिए तैयार संदेश हैं। जैसे चाहें बदलें।",
  "kit.langOther": "हर संदेश {lang} में लिखें, या AI का मसौदा माँगें। AI {lang} ठीक से न जानता हो, यह हो सकता है: भेजने से पहले हर मसौदा पढ़ें और सुधारें।",
  "kit.aiOffline": "AI अभी उपलब्ध नहीं है। संदेश खुद लिखें; नीचे अंग्रेज़ी में बताया है कि क्या कहना है।",
  "kit.smsLabel": "इन परिवारों को SMS",
  "kit.parts": "{n} SMS भाग, {enc}",
  "kit.tooLong": "बहुत लंबा: भेजने के लिए छोटा करें",
  "kit.drafting": "मसौदा बन रहा है…",
  "kit.aiDraft": "{lang} में AI मसौदा",
  "kit.aiTag": "AI का मसौदा, अभी जाँचा नहीं गया",
  "kit.aiCheck": "इसे पढ़ें (या भाषा जानने वाले से पढ़वाएँ), फिर मानें या बदलें।",
  "kit.accept": "मैंने जाँच लिया",
  "kit.enRef": "अंग्रेज़ी में अर्थ:",
  "kit.callScript": "इस समूह के लिए कॉल स्क्रिप्ट",
  "kit.scriptLang": "इसे {lang} में, अपने शब्दों में कहें।",
  "kit.send": "परिवारों को भेजें (नकली)",
  "kit.sending": "लॉग हो रहा है…",
  "kit.openPhone": "सादे-फ़ोन का सिम्युलेटर खोलें",
  "kit.blocked": "भेजने से पहले हर समूह का संदेश 1-160 अक्षरों का हो, और हर AI मसौदा जाँचा गया हो।",
  "kit.sentMsg": "नकली: {p} परिवार-फ़ोनों के लिए {m} संदेश लॉग हुए, भेजे नहीं गए।",
  "kit.noPhoneList": "इनका फ़ोन नंबर नहीं है: {names}। कॉल करें या घर जाएँ।",
  "kit.sendFailed": "संदेश लॉग नहीं हो सके: {e}",

  // phone simulator
  "ph.offline": "सेतु से कनेक्शन नहीं है।",
  "ph.noNet": "नेटवर्क नहीं: SMS पोस्ट नहीं हो सका।",
  "ph.onlyTitle": "शिक्षकों के लिए",
  "ph.onlyBody": "सादे-फ़ोन का सिम्युलेटर शिक्षक खाते से SMS किट दिखाने के लिए है।",
  "ph.errorTitle": "लोड नहीं हुआ",
  "ph.title": "सादे-फ़ोन का सिम्युलेटर",
  "ph.simBanner": "नकली (सिम्युलेटेड): कोई SMS गेटवे नहीं जुड़ा है। यह स्क्रीन परिवार का कीपैड फ़ोन बनती है। जवाब /api/sms पर वैसे ही जाते हैं जैसे गेटवे भेजता, और सच में पढ़े और दर्ज किए जाते हैं।",
  "ph.which": "किस परिवार का फ़ोन",
  "ph.unknown": "किसी कक्षा में नहीं (किनारे का मामला)",
  "ph.sharedHint": "इस फ़ोन पर {n} बच्चे हैं, इसलिए जवाब में नाम भी चाहिए, जैसे 1 B {name}।",
  "ph.hint": "सवाल का नंबर और अक्षर भेजें, जैसे 1 B। कुछ गलत लिखकर भी देखें।",
  "ph.back": "मेरी कक्षा पर वापस",
  "ph.device": "नकली कीपैड फ़ोन",
  "ph.empty": "इनबॉक्स खाली है। पहले कक्षा पेज से स्कूल-बंद किट भेजें।",
  "ph.typeLabel": "संदेश",
  "ph.del": "मिटाओ",
  "ph.space": "स्पेस",
  "ph.send": "SMS भेजें (नकली)",
  "ph.recorded": "बच्चे के लिए दर्ज हुआ।",
  "ph.notRecorded": "कुछ दर्ज नहीं हुआ।",

  // teacher home card
  "home.closedTitle": "जब स्कूल बंद हो",
  "home.closedBody": "देखें किससे संपर्क नहीं हुआ, कॉल लिखें, और हर स्तर-समूह को माता-पिता की भाषा में एक SMS और कॉल स्क्रिप्ट भेजें (भेजना नकली है)।",
  "home.notReached": "{d}+ दिन से संपर्क नहीं: {n} ({names})",
  "home.allReached": "पिछले {d} दिनों में सबसे संपर्क हुआ है।",
  "home.openClass": "संपर्क-सूची और स्कूल-बंद किट",
  "home.openPhone": "सादे-फ़ोन का सिम्युलेटर",

  // shared-phone profiles
  "who.title": "कौन पढ़ रहा है?",
  "who.body": "अपना नाम छुओ। पासवर्ड नहीं चाहिए: इस फ़ोन पर ये नाम माता-पिता या शिक्षक ने जोड़े हैं।",
  "who.resume": "जहाँ छोड़ा था वहीं से",
  "who.none": "इस फ़ोन पर अभी कोई नाम नहीं जुड़ा है।",
  "who.setupTitle": "इस फ़ोन को साझा फ़ोन बनाएँ",
  "who.setupBody": "आपके बच्चे इस फ़ोन पर बिना पासवर्ड अपना नाम छूकर पढ़ सकेंगे। सिर्फ़ उसी फ़ोन पर जिस पर आप यह चालू करें।",
  "who.setupBtn": "इस फ़ोन पर मेरे बच्चों को जोड़ें",
  "who.removeBtn": "इस फ़ोन से हटाएँ",
  "who.failed": "नहीं हो सका। फिर कोशिश करें।",
  "who.offline": "प्रोफ़ाइल बदलने के लिए एक बार इंटरनेट चाहिए। सेव किए पाठ बिना इंटरनेट भी खुलते हैं।",
  "who.switching": "खुल रहा है…",
  "who.active": "अभी यही खुला है",
  "who.login": "इसके बजाय पासवर्ड से साइन इन करें",
};

export function useRT() {
  const { lang } = useLanguage();
  return useCallback(
    (key: string, en: string, vars?: Record<string, string | number>) => {
      let s = (lang === "hi" ? HI[key] : undefined) ?? en;
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
      return s;
    },
    [lang]
  );
}
