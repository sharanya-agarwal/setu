import type { SubjectSyllabus } from "@/lib/syllabus";

/**
 * Language Acquisition / second (foreign or additional) language scope &
 * sequence per board. Maps the listening / reading / speaking / writing +
 * grammar & vocabulary progression by band. IB is organised in PHASES 1–6
 * (not grades) assessed on criteria A–D, so phase ranges are noted within each
 * band; CBSE follows the three-language formula (R1/R2/R3, ≥2 native to India);
 * IGCSE = Cambridge Primary → Lower Secondary → IGCSE → A Level; ICSE = CISCE
 * Second Language (Indian / Modern Foreign).
 */
export const languageSyllabus: SubjectSyllabus = {
  subject: "language",
  name: "Language Acquisition",
  icon: "🗣️",
  map: {
    cbse: {
      "g1-2": ["Oral introduction to a second language", "Listening to rhymes, songs & stories", "Greetings & everyday vocabulary", "Recognising letters, sounds & script", "Multilingual exposure (R1/R2) — NCF Foundational Stage"],
      "g3-5": ["Listening & speaking practice", "Second language (R2) reading & comprehension", "Guided writing: words & sentences", "Grammar basics & sentence formation", "Vocabulary building — three-language formula, NCF Preparatory Stage"],
      "g6-8": ["Reading comprehension (unseen passages)", "Writing: paragraphs, letters & notices", "Grammar: tenses, syntax & usage", "Vocabulary & idiom", "Third language (R3) from Class 6 (2026–27); ≥2 Indian languages mandated — Middle Stage"],
      "g9-10": ["Reading comprehension & literature", "Writing: letters, paragraphs & dialogue", "Grammar & translation", "Vocabulary & composition", "Three languages compulsory from Class 9 (2026) — Hindi Course A/B, Sanskrit or foreign language"],
      "g11-12": ["Advanced reading & comprehension", "Literature: prose, poetry & drama", "Composition & essay writing", "Applied grammar & translation", "Elective languages — Hindi Core/Elective, Sanskrit, French, German, Spanish"],
    },
    icse: {
      "g1-2": ["Listening & speaking in a second language", "Rhymes, songs & greetings", "Recognising letters, sounds & words", "Reading familiar words & sentences", "Copywriting & simple writing"],
      "g3-5": ["Listening & conversational speaking", "Reading comprehension of short passages", "Guided composition & sentences", "Grammar basics & sentence formation", "Vocabulary, idiom & spelling"],
      "g6-8": ["Listening & oral communication", "Comprehension of unseen passages", "Composition: narrative & descriptive", "Grammar: tenses, syntax & usage", "Vocabulary building & idiom"],
      "g9-10": ["Composition (directed & guided writing)", "Letter writing", "Comprehension of unseen passage", "Grammar & sentence formation", "Translation & dialogue — ICSE Second Language (Indian / Modern Foreign)"],
      "g11-12": ["Prescribed literature & set texts", "Composition & essay", "Comprehension & précis", "Grammar & translation", "ISC Indian language / Modern Foreign Language elective"],
    },
    ib: {
      "g1-2": ["Listening & responding to spoken language", "Songs, rhymes & oral imitation", "Single-word & short-phrase vocabulary", "Viewing & responding to visual text", "PYP additional language from age 7 (Phase 1, emergent)"],
      "g3-5": ["Comprehending familiar spoken language", "Reading & labelling familiar written text", "Simple oral exchanges & questions", "Copying & writing short phrases", "Everyday vocabulary in transdisciplinary units — PYP (Phases 1–2)"],
      "g6-8": ["Comprehending spoken & visual text (Criterion A)", "Comprehending written & visual text (Criterion B)", "Communicating in response to text (Criterion C)", "Using language in spoken & written form (Criterion D)", "Everyday vocabulary, present tenses & short text types — MYP Years 1–3 (Phases 1–3)"],
      "g9-10": ["Comprehending longer spoken & visual text", "Comprehending complex written & visual text", "Interactive & sustained spoken communication", "Structured writing for audience & purpose", "Wider tenses, connectives & idiom — MYP Years 4–5 (Phases 3–5)"],
      "g11-12": ["Language ab initio (SL) — beginners", "Language B (SL/HL) — developing proficiency", "Five prescribed themes — identities, experiences, human ingenuity", "Social organisation & sharing the planet", "Receptive, productive & interactive skills; HL literary works — DP"],
    },
    igcse: {
      "g1-2": ["Listening & responding to simple language", "Speaking: greetings, songs & basic phrases", "Reading familiar words & short sentences", "Early writing: letters & words", "Core vocabulary — Cambridge Primary ESL / foreign language (Stages 1–2)"],
      "g3-5": ["Listening for gist & detail", "Reading short texts & comprehension", "Speaking: describing & simple conversation", "Writing sentences & short paragraphs", "Use of English: grammar & vocabulary — Cambridge Primary (Stages 3–6)"],
      "g6-8": ["Listening comprehension", "Reading comprehension & response", "Speaking: discussion & presentation", "Writing: emails, narratives & descriptions", "Use of English: grammar & vocabulary — Lower Secondary ESL, ends with Checkpoint (Stages 7–9)"],
      "g9-10": ["Listening (Paper 1)", "Reading (Paper 2)", "Speaking (Paper 3)", "Writing (Paper 4)", "Topic areas: everyday life, personal & social, world of work & international world — IGCSE foreign language (0520/0530) or ESL (0510/0511)"],
      "g11-12": ["Listening & reading comprehension", "Speaking: discussion & topic conversation", "Writing: essays & translation", "Grammar & advanced vocabulary", "Set texts, topics & literature — Cambridge AS & A Level (9716/9719)"],
    },
  },
};
