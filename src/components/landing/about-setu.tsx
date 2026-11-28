"use client";

import Link from "next/link";
import { PublicFooter, PublicHeader } from "@/components/public-frame";
import { LANGS, useLanguage } from "@/lib/i18n";
import { ArrowRightIcon, InfoIcon } from "@/components/icons";
import { HonestyList, SourceLine, usePick, type Bi, type Source, type Status } from "@/components/landing/bits";
import { DemoButtons } from "@/components/landing/demo-login";
import WordDemo from "@/components/landing/word-demo";
import SmsDemo from "@/components/landing/sms-demo";
import ComfortDemo from "@/components/landing/comfort-demo";

/**
 * /about: the detail behind the short home page, for anyone deciding whether Setu is
 * worth their time: who it is for (with sourced numbers), the three challenges of the
 * brief each with a live preview of the real feature and what is real or simulated,
 * one example traced through the logic, the biggest risk, and a way into the demo class.
 *
 * Every number links to the source it came from, with the exact words (see
 * docs/research). Anything simulated or unvalidated says so where it appears.
 */

/**
 * What is built, for the "What is real and what is not" lists. Flip a flag to true
 * only after checking the feature works in the running app; until then the page
 * says "Planned, not built yet" instead of "Real".
 */
const BUILT = {
  /** Lesson saved for offline use, per-child resume on a shared phone, answer queue that
   *  syncs once. Built, but its data-off tests (docs/DECISIONS.md) have not been run, so
   *  its row says "Prototype, not validated" rather than "Real". */
  offline: false,
  /** "School closed": level groups, parent SMS per group, call scripts (/teacher/class). */
  closureKit: true,
  /** The gateway-shaped SMS endpoint that records a parent's reply (src/app/api/sms). */
  smsEndpoint: true,
  /** "Not reached in 7+ days" list on the teacher's screen (/api/teacher/roster). */
  reachList: true,
  /** The teacher-only "might help to try" note (/api/teacher/notes, demo data). */
  teacherNote: true,
};
const built = (flag: boolean, yes: Status): Status => (flag ? yes : "planned");

const STATS: { figure: string; label: Bi; source: Source }[] = [
  {
    figure: "~95%",
    label: {
      en: "of school students in Chhattisgarh have a home language that is not Hindi, the language of the classroom.",
      hi: "छत्तीसगढ़ के स्कूली विद्यार्थियों की घर की भाषा हिन्दी नहीं है, जबकि कक्षा की भाषा हिन्दी है।",
    },
    source: {
      name: "Language Mapping of Schools in Chhattisgarh (Samagra Shiksha / SCERT with LLF and UNICEF, 2022)",
      url: "https://cdnc.heyzine.com/files/uploaded/v2/f54e8b99609b0780b7346da80f7aea65ce130ed4.pdf",
      quote: "close to 95% of students have home languages that are different from Hindi.",
    },
  },
  {
    figure: "23.4%",
    label: {
      en: "of Std III children in rural government schools could read a Std II-level text in 2024. Most could not.",
      hi: "ग्रामीण सरकारी स्कूलों में कक्षा 3 के बच्चे 2024 में कक्षा 2 स्तर का पाठ पढ़ पाए। ज़्यादातर नहीं पढ़ पाए।",
    },
    source: {
      name: "ASER 2024, National findings",
      url: "https://asercentre.org/wp-content/uploads/2022/12/ASER-2024-National-findings.pdf",
      quote: "This figure fell to 16.3% in 2022, and has increased to 23.4% in 2024.",
    },
  },
  {
    figure: "10",
    label: {
      en: "extra days of summer break in Chhattisgarh in 2024, because of heat.",
      hi: "दिन 2024 में छत्तीसगढ़ में गर्मी की वजह से गर्मी की छुट्टियाँ बढ़ाई गईं।",
    },
    source: {
      name: "Mongabay India, 27 Sep 2024",
      url: "https://india.mongabay.com/2024/09/schools-feel-the-heat-as-closures-increase-with-extreme-weather-events/",
      quote: "Uttar Pradesh extended the summer break for 10 days; Chhattisgarh for 10 days",
    },
  },
];

interface Challenge {
  id: string;
  number: string;
  title: Bi;
  figure: { value: Bi; label: Bi; source: Source; checked: Bi };
  does: Bi;
  demo: React.ReactNode;
  honesty: { status: Status; text: Bi }[];
}

const CHALLENGES: Challenge[] = [
  {
    id: "language",
    number: "4.1",
    title: { en: "Learning in a language you don't speak", hi: "ऐसी भाषा में पढ़ना जो आप नहीं बोलते" },
    figure: {
      value: { en: "up to 40%", hi: "40% तक" },
      label: {
        en: "of people worldwide may not get an education in a language they speak or understand.",
        hi: "दुनिया के लोगों को शायद ऐसी भाषा में शिक्षा नहीं मिलती जिसे वे बोलते या समझते हैं।",
      },
      source: {
        name: "UNESCO GEM Policy Paper 24, 2016",
        url: "https://www.allinschool.org/media/1986/file/Paper-OOSCI-if%20you-dont-understand-how-can-you-learn-2016-en.pdf",
        quote: "By one estimate, as much as 40% of the global population does not have access to an education",
      },
      checked: {
        en: "Checked against the source: the brief says about 40%, the source says \"as much as\" 40%, by one estimate. So we say \"up to\".",
        hi: "स्रोत से जाँचा: ब्रीफ़ लगभग 40% कहता है, स्रोत \"ज़्यादा से ज़्यादा\" 40% कहता है, एक अनुमान के अनुसार। इसलिए हम \"40% तक\" कहते हैं।",
      },
    },
    does: {
      en: "Hard textbook words are where a child who speaks another language at home gets lost (Halbi or Gondi in a Hindi-medium class in India, Quechua in a Spanish-medium class, Swahili at home and English at school), and they are exactly where machine translation is weakest. So Setu does not translate whole lessons. The teacher sets her class's home language, any language. For each key term the AI drafts a word card: the word in the teaching language, a plain explanation, an everyday example, and the home-language word only if it is sure. The teacher checks every card before any child sees it, and can write the home-language word herself or record it in her own voice.",
      hi: "पाठ्यपुस्तक के कठिन शब्दों पर ही वह बच्चा अटकता है जो घर पर कोई और भाषा बोलता है (भारत की हिन्दी माध्यम कक्षा में हल्बी या गोंडी, स्पैनिश माध्यम कक्षा में केचुआ, घर पर स्वाहिली और स्कूल में अंग्रेज़ी), और मशीन अनुवाद भी इन्हीं शब्दों पर सबसे कमज़ोर है। इसलिए सेतु पूरे पाठों का अनुवाद नहीं करता। शिक्षक अपनी कक्षा की घर की भाषा चुनती हैं, कोई भी भाषा। हर मुख्य शब्द के लिए AI एक शब्द कार्ड का मसौदा बनाता है: पढ़ाई की भाषा में शब्द, आसान अर्थ, रोज़ का एक उदाहरण, और घर की भाषा का शब्द केवल तब जब वह पक्का हो। किसी बच्चे के देखने से पहले शिक्षक हर कार्ड जाँचती हैं, और घर की भाषा का शब्द खुद लिख सकती हैं या अपनी आवाज़ में रिकॉर्ड कर सकती हैं।",
    },
    demo: <WordDemo />,
    honesty: [
      { status: "ai", text: { en: "Word-card drafts come from the AI model set on the server. Without an AI key, the teacher writes the card herself.", hi: "शब्द कार्ड के मसौदे सर्वर पर सेट AI मॉडल से आते हैं। AI की चाबी न हो तो शिक्षक कार्ड खुद लिखती हैं।" } },
      { status: "real", text: { en: "Teacher review: only approved cards reach children, enforced by the server, not just hidden on screen.", hi: "शिक्षक की जाँच: केवल मंज़ूर कार्ड ही बच्चों तक पहुँचते हैं, यह सर्वर तय करता है, सिर्फ़ स्क्रीन पर छिपाया नहीं जाता।" } },
      { status: "real", text: { en: "Home-language clip: up to 10 seconds, recorded by an adult. Never a child's voice.", hi: "घर की भाषा की क्लिप: 10 सेकंड तक, किसी बड़े की आवाज़ में। कभी किसी बच्चे की आवाज़ नहीं।" } },
      { status: "ai", text: { en: "A home-language word from the AI is only a suggestion, marked as an AI guess until the teacher approves it. AI models know many small languages poorly, so she can always write or record the word herself.", hi: "AI से आया घर की भाषा का शब्द केवल एक सुझाव है, शिक्षक की मंज़ूरी तक उस पर AI का अनुमान लिखा रहता है। AI मॉडल कई छोटी भाषाएँ कम जानते हैं, इसलिए शिक्षक शब्द हमेशा खुद लिख या रिकॉर्ड कर सकती हैं।" } },
      { status: "out", text: { en: "No machine translation of whole lessons, and no speech generated in home languages.", hi: "पूरे पाठों का कोई मशीन अनुवाद नहीं, और घर की भाषाओं में कोई आवाज़ अपने-आप नहीं बनती।" } },
    ],
  },
  {
    id: "closures",
    number: "4.2",
    title: { en: "When school stops", hi: "जब स्कूल बंद हो जाए" },
    figure: {
      value: { en: "118 million", hi: "11.8 करोड़" },
      label: {
        en: "students had schooling disrupted by heatwaves in April 2024 alone, in Bangladesh, Cambodia, India, the Philippines and Thailand (UNICEF calls this conservative).",
        hi: "विद्यार्थियों की पढ़ाई केवल अप्रैल 2024 में लू से बाधित हुई, बांग्लादेश, कंबोडिया, भारत, फ़िलीपींस और थाईलैंड में (UNICEF इसे कम आँका गया अनुमान कहता है)।",
      },
      source: {
        name: "UNICEF, Learning Interrupted (ERIC copy)",
        url: "https://files.eric.ed.gov/fulltext/ED672677.pdf",
        quote: "heatwaves as the leading hazard affecting at least 118 million children in Bangladesh, Cambodia, India",
      },
      checked: {
        en: "Checked against the source: \"disrupted\" includes shorter school days and early vacations, not only closures, and it counts students of every school age.",
        hi: "स्रोत से जाँचा: \"बाधित\" में छोटे स्कूल दिन और जल्दी छुट्टियाँ भी शामिल हैं, केवल स्कूल बंद होना नहीं, और इसमें हर उम्र के विद्यार्थी गिने गए हैं।",
      },
    },
    does: {
      en: "A lesson saved on the family's shared phone keeps working without internet. Each child taps their own name and picks up where they stopped; answers wait on the phone and sync once when it reconnects. When the teacher marks the school closed, Setu groups the class by level from their last answers, not by class or age, and drafts one SMS per group for the parents in the language she chooses, plus a phone-call script. A family with only a basic phone can answer by SMS. The teacher sees who has not been reached for 7 days or more, at the top of her list.",
      hi: "परिवार के साझा फ़ोन पर सहेजा गया पाठ बिना इंटरनेट भी चलता है। हर बच्चा अपने नाम पर टैप करता है और वहीं से शुरू करता है जहाँ रुका था; जवाब फ़ोन पर रुके रहते हैं और इंटरनेट मिलते ही एक बार भेजे जाते हैं। जब शिक्षक स्कूल को बंद चिह्नित करती हैं, तो सेतु कक्षा को पिछले जवाबों के स्तर के हिसाब से बाँटता है, कक्षा या उम्र के हिसाब से नहीं, और हर समूह के अभिभावकों के लिए उनकी चुनी भाषा में एक SMS और फ़ोन कॉल की बातें तैयार करता है। जिस परिवार के पास सादा फ़ोन है, वह SMS से जवाब दे सकता है। शिक्षक की सूची में सबसे ऊपर वे बच्चे दिखते हैं जिनसे 7 या ज़्यादा दिन से संपर्क नहीं हुआ।",
    },
    demo: <SmsDemo endpointBuilt={BUILT.smsEndpoint} />,
    honesty: [
      { status: BUILT.offline ? "real" : "prototype", text: { en: "Offline lesson on a shared phone, per-child resume, and an answer queue that syncs each answer once. Built; the tests with data switched off are still to run.", hi: "साझा फ़ोन पर बिना इंटरनेट पाठ, हर बच्चे का अपना पड़ाव, और जवाबों की कतार जो हर जवाब एक ही बार भेजती है। बना हुआ है; डेटा बंद करके जाँच अभी बाकी है।" } },
      { status: built(BUILT.closureKit, "real"), text: { en: "Level groups, one parent SMS per group (160 characters at most) in the parents' language the teacher chooses, and the call scripts.", hi: "स्तर के समूह, शिक्षक की चुनी अभिभावकों की भाषा में हर समूह के लिए एक SMS (ज़्यादा से ज़्यादा 160 अक्षर), और कॉल की बातें।" } },
      { status: built(BUILT.smsEndpoint, "simulated"), text: { en: "Sending and receiving SMS. No gateway is connected; Setu's SMS endpoint takes the shape a gateway would call, and every send screen says it is simulated.", hi: "SMS भेजना और पाना। कोई गेटवे जुड़ा नहीं है; सेतु का SMS एंडपॉइंट उसी रूप में है जैसे कोई गेटवे उसे बुलाएगा, और हर भेजने वाली स्क्रीन पर लिखा है कि यह सिम्युलेशन है।" } },
      { status: built(BUILT.reachList, "real"), text: { en: "The \"not reached in 7+ days\" list, from the last sync, SMS reply or logged call.", hi: "\"7+ दिन से संपर्क नहीं\" सूची, आखिरी सिंक, SMS जवाब या दर्ज की गई कॉल से।" } },
      { status: "out", text: { en: "No automatic calls. Setu writes the list and the script; the teacher makes the call.", hi: "कोई अपने-आप कॉल नहीं। सेतु सूची और बातें लिखता है; कॉल शिक्षक करती हैं।" } },
    ],
  },
  {
    id: "reading",
    number: "4.3",
    title: { en: "The struggle nobody sees", hi: "वह मुश्किल जो किसी को नहीं दिखती" },
    figure: {
      value: { en: "~8%", hi: "~8%" },
      label: {
        en: "is one pooled estimate for India of children with a specific learning difficulty, from only six studies. Single studies range much wider.",
        hi: "भारत के लिए एक मिला-जुला अनुमान है कि इतने बच्चों को सीखने में कोई खास कठिनाई होती है, केवल छह अध्ययनों से। अलग-अलग अध्ययनों में यह बहुत ऊपर-नीचे है।",
      },
      source: {
        name: "Scaria et al. 2023, meta-analysis",
        url: "https://europepmc.org/article/PMC/PMC10159575",
        quote: "the overall pooled prevalence of SLD in India was 8% (95% CI = 4-11)",
      },
      checked: {
        en: "Checked against the source: the brief's \"about 1 in 10\" is more exact than the evidence allows. Estimates vary widely, so we give the range, not one number.",
        hi: "स्रोत से जाँचा: ब्रीफ़ का \"लगभग 10 में से 1\" सबूत से ज़्यादा पक्का लगता है। अनुमान बहुत अलग-अलग हैं, इसलिए हम एक संख्या नहीं, दायरा बताते हैं।",
      },
    },
    does: {
      en: "In these classrooms, most children who read slowly are probably still catching up on teaching or on the language: more than 3 in 4 Std III children in government schools cannot yet read a Std II text, far more than any estimate of learning differences. A label would be wrong for most of them and would hurt all of them. So Setu offers reading supports to every child, named as comfort settings, never as a condition. Separately, and only with a parent's consent, the teacher may see a private, gentle suggestion when a child does clearly better with read-aloud on.",
      hi: "इन कक्षाओं में धीरे पढ़ने वाले ज़्यादातर बच्चे शायद अभी पढ़ाई या भाषा में पीछे हैं: सरकारी स्कूलों में कक्षा 3 के 4 में से 3 से ज़्यादा बच्चे अभी कक्षा 2 का पाठ नहीं पढ़ पाते, जो सीखने की किसी भी अलग ज़रूरत के अनुमान से कहीं ज़्यादा है। ज़्यादातर पर कोई ठप्पा लगाना गलत होगा, और सबको चोट पहुँचाएगा। इसलिए सेतु हर बच्चे को पढ़ने में आसानी की सुविधाएँ देता है, कभी किसी स्थिति के नाम से नहीं। अलग से, और केवल अभिभावक की सहमति से, जब कोई बच्चा पढ़कर सुनाने के साथ साफ़ तौर पर बेहतर करता है, तो शिक्षक को एक निजी, नरम सुझाव दिख सकता है।",
    },
    demo: <ComfortDemo noteBuilt={BUILT.teacherNote} />,
    honesty: [
      { status: "real", text: { en: "Reading comfort for every child: text size, spacing, line focus, read-aloud with word highlight, shorter chunks. Saved per child, so it follows the child on a shared phone.", hi: "हर बच्चे के लिए पढ़ने में आसानी: अक्षरों का आकार, बीच की जगह, एक पंक्ति पर ध्यान, शब्द चमकाते हुए पढ़कर सुनाना, छोटे हिस्से। हर बच्चे के लिए अलग सहेजा जाता है।" } },
      { status: built(BUILT.teacherNote, "prototype"), text: { en: "The teacher-only note, shown on fictional demo data. The threshold is a guess still to be tested.", hi: "केवल शिक्षक का नोट, काल्पनिक डेमो डेटा पर। इसकी सीमा एक अनुमान है, जिसे परखना बाकी है।" } },
      { status: "out", text: { en: "No screening, no diagnosis, no risk score and no condition name, anywhere in Setu.", hi: "सेतु में कहीं भी कोई जाँच (स्क्रीनिंग), निदान, जोखिम अंक या स्थिति का नाम नहीं।" } },
    ],
  },
];

const TRACE: { step: Bi; detail: Bi }[] = [
  {
    step: { en: "Input", hi: "इनपुट" },
    detail: {
      en: "The demo lesson's 8 key terms, from its own word list in Hindi and English, for example जलवाष्प (water vapour): \"water in the form of a gas, made when water is heated\". The Hindi lesson text goes too.",
      hi: "डेमो पाठ के 8 मुख्य शब्द, उसके अपने हिन्दी और अंग्रेज़ी शब्दकोश से, जैसे जलवाष्प (water vapour): \"गैस के रूप में पानी, जो पानी को गरम करने पर बनता है\"। साथ में हिन्दी पाठ भी जाता है।",
    },
  },
  {
    step: { en: "AI drafts", hi: "AI मसौदा बनाता है" },
    detail: {
      en: "The server asks the AI model for a plain-Hindi explanation and an everyday example per term, and the word in the class's home language (Halbi here) only if it is sure. A reply is kept only if it is for a term we asked about and the explanation is in Devanagari; anything else is dropped, and the card starts from the lesson's own glossary line for the teacher to finish.",
      hi: "सर्वर AI मॉडल से हर शब्द का आसान हिन्दी अर्थ, रोज़ का एक उदाहरण, और कक्षा की घर की भाषा (यहाँ हल्बी) में शब्द केवल तब माँगता है जब वह पक्का हो। जवाब तभी रखा जाता है जब वह पूछे गए शब्द का हो और अर्थ देवनागरी में हो; बाकी हटा दिया जाता है, और कार्ड पाठ के अपने शब्दकोश से शुरू होता है, जिसे शिक्षक पूरा करती हैं।",
    },
  },
  {
    step: { en: "Saved as a draft", hi: "मसौदे के रूप में सहेजा" },
    detail: {
      en: "The card is stored with status \"draft\" and the tag \"AI draft, not yet checked\". The student and parent API returns approved cards only.",
      hi: "कार्ड \"मसौदा\" स्थिति और \"AI का मसौदा, अभी जाँचा नहीं गया\" निशान के साथ सहेजा जाता है। विद्यार्थी और अभिभावक को सर्वर केवल मंज़ूर कार्ड देता है।",
    },
  },
  {
    step: { en: "Teacher checks", hi: "शिक्षक जाँचती हैं" },
    detail: {
      en: "She edits the explanation if needed, approves it, and can record the word in Halbi in her own voice.",
      hi: "ज़रूरत हो तो वे अर्थ सुधारती हैं, कार्ड मंज़ूर करती हैं, और हल्बी में शब्द अपनी आवाज़ में रिकॉर्ड कर सकती हैं।",
    },
  },
  {
    step: { en: "Output", hi: "आउटपुट" },
    detail: {
      en: "On the shared phone, the child taps जलवाष्प in the lesson and sees the checked card, tagged as checked by the teacher, and hears the teacher's clip.",
      hi: "साझा फ़ोन पर बच्चा पाठ में जलवाष्प पर टैप करता है, शिक्षक के जाँचे निशान वाला कार्ड देखता है, और शिक्षक की क्लिप सुनता है।",
    },
  },
];

const WHY: { text: Bi; source?: Source }[] = [
  {
    text: {
      en: "The AI drafts mostly in the teaching language, which the teacher can check in minutes. A home-language word stays a marked guess until she approves it, because nobody can check a machine translation into a language they don't read.",
      hi: "AI ज़्यादातर पढ़ाई की भाषा में मसौदा बनाता है, जिसे शिक्षक कुछ मिनटों में जाँच सकती हैं। घर की भाषा का शब्द उनकी मंज़ूरी तक चिह्नित अनुमान रहता है, क्योंकि उस भाषा का मशीन अनुवाद कोई नहीं जाँच सकता जिसे वह पढ़ता ही नहीं।",
    },
  },
  {
    text: {
      en: "An SMS goes to the parent, together with the teacher's call list, because text messages alone have mixed results in studies, while phone tutoring has worked across settings.",
      hi: "SMS अभिभावक को जाता है, शिक्षक की कॉल सूची के साथ, क्योंकि अध्ययनों में केवल SMS के नतीजे मिले-जुले रहे हैं, जबकि फ़ोन पर पढ़ाने ने कई जगह काम किया है।",
    },
    source: {
      name: "Angrist et al., Nature 2026",
      url: "https://poverty-action.org/sites/default/files/2026-10/s41586-026-10990-x.pdf",
      quote: "Whereas text messages have mixed results, tutorials conducted via phone call show effectiveness across diverse settings.",
    },
  },
  {
    text: {
      en: "Read-aloud uses the phone's own voice: it costs nothing per use and works offline when the phone has a Hindi voice. Whether cheap phones do is something we still have to test.",
      hi: "पढ़कर सुनाना फ़ोन की अपनी आवाज़ से होता है: इसका कोई खर्च नहीं, और फ़ोन में हिन्दी आवाज़ हो तो बिना इंटरनेट चलता है। सस्ते फ़ोन में यह होती है या नहीं, यह हमें अभी परखना है।",
    },
  },
];

export default function AboutSetu() {
  const pick = usePick();
  const { lang, setLang } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--c-bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-[1120px] px-4 pb-8 pt-8 md:px-6 md:pt-12 lg:px-8">
        {/* Hero */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="t-label">{pick({ en: "Setu (सेतु) means bridge", hi: "सेतु का मतलब है पुल" })}</p>
          <div role="group" aria-label={pick({ en: "Language", hi: "भाषा" })} className="flex gap-2">
            {LANGS.map((l) => (
              <button key={l.id} type="button" className="pick" aria-pressed={lang === l.id} onClick={() => setLang(l.id)} lang={l.id}>
                {l.native}
              </button>
            ))}
          </div>
        </div>
        <Link href="/" className="btn-text mt-2 px-0">
          {pick({ en: "Back to the short version", hi: "छोटे संस्करण पर वापस" })}
        </Link>
        <h1 className="t-display mt-2 max-w-[20ch]">{pick({ en: "Setu in detail", hi: "सेतु, विस्तार से" })}</h1>
        <p className="t-body mt-4 max-w-[62ch] text-[1.0625rem] leading-relaxed">
          {pick({
            en: "Setu helps a primary teacher keep children learning when the classroom language is not their home language, when heat, floods or conflict close the school, and when a child quietly struggles to read. It is meant for any classroom where the teaching language is not the home language; Hindi-medium schools in Chhattisgarh, India are our worked example, not the limit.",
            hi: "सेतु प्राथमिक शिक्षक की मदद करता है, ताकि बच्चे तब भी सीखते रहें जब कक्षा की भाषा उनके घर की भाषा न हो, जब गर्मी, बाढ़ या संघर्ष से स्कूल बंद हो जाए, और जब कोई बच्चा चुपचाप पढ़ने में संघर्ष करे। यह हर उस कक्षा के लिए है जहाँ पढ़ाई की भाषा घर की भाषा नहीं है; भारत के छत्तीसगढ़ के हिन्दी माध्यम स्कूल हमारा उदाहरण हैं, सीमा नहीं।",
          })}
        </p>
        <div className="mt-6">
          <DemoButtons />
        </div>
        <nav aria-label={pick({ en: "On this page", hi: "इस पेज पर" })} className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
          {CHALLENGES.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="btn-text inline-flex items-center gap-1 px-0">
              {c.number} {pick(c.title)}
            </a>
          ))}
          <a href="#how" className="btn-text px-0">
            {pick({ en: "How it works", hi: "यह कैसे काम करता है" })}
          </a>
        </nav>

        {/* User and problem */}
        <section aria-labelledby="who" className="mt-14">
          <h2 id="who" className="t-h1">
            {pick({ en: "Who it is for: the worked example", hi: "यह किसके लिए है: हमारा उदाहरण" })}
          </h2>
          <div className="mt-4 grid gap-4">
            <div className="glass p-5 [&>p]:max-w-[75ch]">
              <span className="chip">{pick({ en: "Illustrative persona, not a real person", hi: "उदाहरण के लिए गढ़ा गया किरदार, असली व्यक्ति नहीं" })}</span>
              <p className="t-body mt-3">
                {pick({
                  en: "A Hindi-medium government primary teacher in a tribal district of Chhattisgarh, such as Bastar. Many of her children speak Halbi or Gondi at home, and she speaks little of either. A child usually learns on a parent's phone, shared with the family.",
                  hi: "छत्तीसगढ़ के किसी आदिवासी ज़िले, जैसे बस्तर, की हिन्दी माध्यम सरकारी प्राथमिक शिक्षिका। उनके कई बच्चे घर पर हल्बी या गोंडी बोलते हैं, और वे इनमें से कोई भी भाषा कम ही बोलती हैं। बच्चा आम तौर पर माता-पिता के फ़ोन पर पढ़ता है, जो पूरे परिवार का होता है।",
                })}
              </p>
              <p className="t-body mt-2">
                {pick({
                  en: "She teaches Classes 3 to 5 in one room. That this is typical is a guess we have not checked.",
                  hi: "वे एक ही कमरे में कक्षा 3 से 5 पढ़ाती हैं। यह आम है, यह एक अनुमान है जिसे हमने जाँचा नहीं है।",
                })}
              </p>
              <p className="t-meta mt-3">
                {pick({
                  en: "Why the teacher is the user, not the child: the child rarely owns the phone, and the teacher is the only one who can check a word before children see it, and who notices who has gone quiet. No teacher has been interviewed yet.",
                  hi: "उपयोगकर्ता शिक्षक क्यों, बच्चा क्यों नहीं: फ़ोन शायद ही बच्चे का अपना होता है, और शिक्षक ही बच्चों के देखने से पहले शब्द जाँच सकती हैं और देख सकती हैं कि कौन चुप हो गया है। अभी तक किसी शिक्षक से बातचीत नहीं हुई है।",
                })}
              </p>
            </div>
            <ul className="grid gap-4 md:grid-cols-3">
              {STATS.map((s) => (
                <li key={s.figure} className="glass flex flex-col p-5">
                  <span className="t-stat">{s.figure}</span>
                  <p className="t-body mt-2">{pick(s.label)}</p>
                  <div className="mt-auto pt-2">
                    <SourceLine source={s.source} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="t-meta mt-3 flex max-w-[80ch] items-start gap-2">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {pick({
                en: "Weak points in this evidence: the Chhattisgarh survey asked each teacher for one rating for her whole class, and ASER covers rural children. Applying these figures to other states is a guess.",
                hi: "इन सबूतों की कमज़ोरियाँ: छत्तीसगढ़ सर्वे में हर शिक्षक ने पूरी कक्षा के लिए एक ही आकलन दिया, और ASER केवल ग्रामीण बच्चों का है। इन आँकड़ों को दूसरे राज्यों पर लागू करना एक अनुमान है।",
              })}
            </span>
          </p>
        </section>

        {/* The three challenges */}
        {CHALLENGES.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="mt-16 scroll-mt-20">
            <p className="t-label">
              {pick({ en: `Brief challenge ${c.number}`, hi: `ब्रीफ़ की चुनौती ${c.number}` })}
            </p>
            <h2 id={`${c.id}-title`} className="t-h1 mt-1">
              {pick(c.title)}
            </h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <p className="t-body text-[0.9375rem] leading-relaxed">{pick(c.does)}</p>
              <div className="glass-sunken p-4">
                <span className="t-stat">{pick(c.figure.value)}</span>
                <p className="t-body mt-1.5">{pick(c.figure.label)}</p>
                <SourceLine source={c.figure.source} />
                <p className="t-meta mt-2">{pick(c.figure.checked)}</p>
              </div>
            </div>
            <div className="mt-5">{c.demo}</div>
            <h3 className="t-h3 mt-5">{pick({ en: "What is real and what is not", hi: "क्या असली है और क्या नहीं" })}</h3>
            <HonestyList rows={c.honesty} />
          </section>
        ))}

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="mt-16 scroll-mt-20">
          <h2 id="how-title" className="t-h1">
            {pick({ en: "How it works: one word, traced", hi: "यह कैसे काम करता है: एक शब्द, शुरू से आखिर तक" })}
          </h2>
          <p className="t-body mt-2 max-w-[70ch]">
            {pick({
              en: "The main task: a lesson's key terms go in, and a teacher-checked word card in two languages, with a home-language clip, comes out on a shared phone.",
              hi: "मुख्य काम: पाठ के मुख्य शब्द अंदर जाते हैं, और शिक्षक का जाँचा, दो भाषाओं वाला शब्द कार्ड, घर की भाषा की क्लिप के साथ, साझा फ़ोन पर बाहर आता है।",
            })}
          </p>
          <ol className="mt-4 grid gap-3 md:grid-cols-5">
            {TRACE.map((t, i) => (
              <li key={t.step.en} className="glass relative p-4">
                <span className="t-label">
                  {i + 1}. {pick(t.step)}
                </span>
                <p className="t-meta mt-1.5">{pick(t.detail)}</p>
                {i < TRACE.length - 1 && (
                  <ArrowRightIcon className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[var(--c-muted-3)] md:block" />
                )}
              </li>
            ))}
          </ol>

          <h3 className="t-h2 mt-8">{pick({ en: "Why these tools", hi: "ये तरीके क्यों" })}</h3>
          <ul className="row-list mt-2">
            {WHY.map((w) => (
              <li key={w.text.en} className="py-3">
                <p className="t-body">{pick(w.text)}</p>
                {w.source && <SourceLine source={w.source} />}
              </li>
            ))}
          </ul>
        </section>

        {/* Risk and assumption */}
        <section aria-labelledby="risk-title" className="mt-16">
          <h2 id="risk-title" className="t-h1">
            {pick({ en: "What could go wrong", hi: "क्या गलत हो सकता है" })}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="glass p-5">
              <h3 className="t-h3">{pick({ en: "Biggest risk", hi: "सबसे बड़ा जोखिम" })}</h3>
              <p className="t-body mt-1.5">
                {pick({
                  en: "A wrong or misleading AI explanation of a science word in front of the class. One bad word costs the teacher's trust, and her trust is the whole product. That is why nothing the AI writes reaches a child until she approves it. Next test, not yet run: draft cards for about 20 terms from one chapter and ask one or two Hindi-medium teachers to mark each correct, misleading or wrong.",
                  hi: "कक्षा के सामने किसी विज्ञान शब्द का गलत या भ्रामक AI अर्थ। एक गलत शब्द से शिक्षक का भरोसा टूटता है, और उनका भरोसा ही पूरा उत्पाद है। इसीलिए AI का लिखा कुछ भी उनकी मंज़ूरी से पहले बच्चे तक नहीं पहुँचता। अगली जाँच, अभी हुई नहीं: एक अध्याय के लगभग 20 शब्दों के कार्ड बनाकर एक-दो हिन्दी माध्यम शिक्षकों से हर कार्ड को सही, भ्रामक या गलत चिह्नित करवाना।",
                })}
              </p>
            </div>
            <div className="glass p-5">
              <h3 className="t-h3">{pick({ en: "Most unresolved assumption", hi: "सबसे अनसुलझी मान्यता" })}</h3>
              <p className="t-body mt-1.5">
                {pick({
                  en: "That a busy government teacher will spend a few minutes per lesson checking word cards, and some time each week on calls during a closure. The few minutes is a guess. Timing one real teacher is the first thing to do.",
                  hi: "कि एक व्यस्त सरकारी शिक्षक हर पाठ पर कुछ मिनट शब्द कार्ड जाँचने में, और स्कूल बंद होने पर हर हफ़्ते कुछ समय कॉल करने में लगाएँगी। \"कुछ मिनट\" एक अनुमान है। सबसे पहले एक असली शिक्षक का समय नापना है।",
                })}
              </p>
            </div>
          </div>
        </section>

        {/* Try the demo: the one River panel on the page */}
        <section aria-labelledby="demo-title" className="panel-night night mt-16 p-6 md:p-8">
          <h2 id="demo-title" className="t-h1">
            {pick({ en: "Try the demo", hi: "डेमो आज़माएँ" })}
          </h2>
          <p className="t-body mt-2 max-w-[66ch]">
            {pick({
              en: (BUILT.closureKit
                ? "One fictional class of 12 children, Classes 3 to 5 in one room. Every name ends in \"(Demo)\" and every phone number is visibly fake. As the teacher: word cards, the school-closed kit, and who has not been reached. As the student: the water lesson on a shared phone, with word cards and reading comfort."
                : "One fictional class of 12 children, Classes 3 to 5 in one room. Every name ends in \"(Demo)\" and every phone number is visibly fake. As the teacher: the class list and the word cards. As the student: the water lesson, with word cards and reading comfort."),
              hi: (BUILT.closureKit
                ? "12 काल्पनिक बच्चों की एक कक्षा, एक कमरे में कक्षा 3 से 5। हर नाम के अंत में \"(Demo)\" है और हर फ़ोन नंबर साफ़ तौर पर नकली है। शिक्षक बनकर: शब्द कार्ड, स्कूल-बंद किट, और किनसे संपर्क नहीं हुआ। विद्यार्थी बनकर: साझा फ़ोन पर पानी वाला पाठ, शब्द कार्ड और पढ़ने में आसानी के साथ।"
                : "12 काल्पनिक बच्चों की एक कक्षा, एक कमरे में कक्षा 3 से 5। हर नाम के अंत में \"(Demo)\" है और हर फ़ोन नंबर साफ़ तौर पर नकली है। शिक्षक बनकर: कक्षा की सूची और शब्द कार्ड। विद्यार्थी बनकर: पानी वाला पाठ, शब्द कार्ड और पढ़ने में आसानी के साथ।"),
            })}
          </p>
          <div className="mt-5">
            <DemoButtons onNight />
          </div>
          <p className="t-meta mt-4">
            {pick({
              en: "One-click demo sign-in works only on a local development copy, after npm run seed:demo. It never shows or uses a password.",
              hi: "एक क्लिक वाला डेमो साइन-इन केवल लोकल डेवलपमेंट कॉपी पर, npm run seed:demo के बाद, काम करता है। यह कभी कोई पासवर्ड न दिखाता है, न इस्तेमाल करता है।",
            })}
          </p>
        </section>

        <p className="t-meta mt-8 max-w-[80ch]">
          {pick({
            en: "The numbers 4.1, 4.2 and 4.3 are the brief's own labels, not official SDG 4 target numbers. Setu is a prototype: lessons are written for practice and are not matched to any board's syllabus.",
            hi: "4.1, 4.2 और 4.3 ब्रीफ़ के अपने नंबर हैं, SDG 4 के आधिकारिक लक्ष्य नंबर नहीं। सेतु एक प्रोटोटाइप है: पाठ अभ्यास के लिए लिखे गए हैं और किसी बोर्ड के पाठ्यक्रम से मिलाए नहीं गए हैं।",
          })}
        </p>
      </main>
      <PublicFooter />
    </div>
  );
}
