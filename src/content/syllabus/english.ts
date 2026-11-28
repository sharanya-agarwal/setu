import type { SubjectSyllabus } from "@/lib/syllabus";

/**
 * English (Language & Literature) scope & sequence per board. Ordered as each
 * board sequences the reading, writing, speaking & listening, grammar and
 * literature strands. IB = PYP language strands → MYP criteria A–D → DP
 * Language A; IGCSE = Cambridge Primary → Lower Secondary → 0500/0475 → A Level;
 * CBSE = NCERT/NCF readers; ICSE = CISCE English Language + Literature papers.
 */
export const englishSyllabus: SubjectSyllabus = {
  subject: "english",
  name: "English",
  icon: "📖",
  map: {
    cbse: {
      "g1-2": ["Listening & speaking (oral language)", "Phonics & word recognition", "Early reading & sight words", "Vocabulary building", "Handwriting & early writing", "Rhymes & picture stories"],
      "g3-5": ["Reading comprehension (Marigold readers)", "Grammar — nouns, verbs, tenses, adjectives", "Vocabulary & spelling", "Paragraph & guided writing", "Informal letters & messages", "Poetry recitation & listening skills"],
      "g6-8": ["Reading comprehension (Honeycomb / Honeydew)", "Prose & poetry (main + supplementary reader)", "Grammar — tenses, modals, voice, clauses", "Vocabulary & word formation", "Writing — informal letter, paragraph, story", "Notice & message writing", "Listening & speaking activities"],
      "g9-10": ["Reading — unseen comprehension passages", "Writing — formal/informal letter, article, story", "Grammar — tenses, modals, reported speech, determiners", "Literature prose (Beehive / First Flight)", "Poetry (Beehive / First Flight)", "Supplementary reader (Moments / Footprints)", "Listening & speaking assessment"],
      "g11-12": ["Reading comprehension & note-making", "Creative writing — notice, advertisement, letters", "Article, report & speech writing", "Grammar & error correction", "Literature prose (Hornbill / Flamingo)", "Poetry (Hornbill / Flamingo)", "Supplementary reader (Snapshots / Vistas)"],
    },
    icse: {
      "g1-2": ["Listening & speaking", "Phonics & early reading", "Vocabulary & sight words", "Handwriting & simple sentences", "Rhymes, stories & picture reading"],
      "g3-5": ["Reading comprehension", "Grammar — parts of speech & tenses", "Vocabulary & spelling", "Composition & paragraph writing", "Informal letters & notices", "Poetry & story appreciation"],
      "g6-8": ["Reading & comprehension passages", "Grammar & vocabulary (usage)", "Composition — descriptive & narrative", "Letter & notice writing", "Prose & poetry appreciation", "Listening & speaking skills"],
      "g9-10": ["English Language — composition (essay)", "Letter writing (formal & informal)", "Notice & email writing", "Unseen comprehension passage", "Grammar & sentence transformation", "Literature — drama (Shakespeare)", "Prose — prescribed short stories", "Poetry — prescribed anthology (two papers)"],
      "g11-12": ["English Language — essay & directed writing", "Comprehension & summary/note", "Literature — Shakespearean drama", "Prose — novel & short stories", "Poetry — prescribed anthology", "Prescribed-text analysis & appreciation (ISC)"],
    },
    ib: {
      "g1-2": ["Oral language — listening & speaking", "Written language — early reading", "Written language — writing", "Visual language — viewing & presenting — through units of inquiry (PYP)"],
      "g3-5": ["Oral language — discussion & presentation", "Reading comprehension & response", "Writing — narrative & expository", "Viewing & presenting (visual literacy)", "Language through units of inquiry (PYP)"],
      "g6-8": ["Analysing texts (Criterion A)", "Organizing ideas & conventions (Criterion B)", "Producing creative & analytical text (Criterion C)", "Using language accurately (Criterion D)", "Literary & non-literary texts — MYP Years 1–3"],
      "g9-10": ["Analysing language, structure & context (Criterion A)", "Organizing for form & purpose (Criterion B)", "Producing text for audience (Criterion C)", "Using language (Criterion D)", "Comparative study of literary & media texts — MYP Years 4–5"],
      "g11-12": ["Readers, writers & texts (area of exploration)", "Time & space (area of exploration)", "Intertextuality — connecting texts", "Literary & non-literary textual analysis", "Paper 1 guided analysis & Paper 2 comparative essay", "Individual oral & HL essay — Language A (DP), HL/SL"],
    },
    igcse: {
      "g1-2": ["Phonics, spelling & vocabulary", "Reading — word & comprehension", "Writing — sentences & composition", "Speaking & listening — Cambridge Primary (Stages 1–2)"],
      "g3-5": ["Reading — fiction & non-fiction comprehension", "Writing — composition, grammar & punctuation", "Phonics, spelling & vocabulary", "Speaking & listening — Cambridge Primary (Stages 3–6)"],
      "g6-8": ["Reading — analysis of fiction & non-fiction", "Writing — purpose, audience & structure", "Grammar, punctuation & vocabulary", "Speaking & listening — Cambridge Lower Secondary (Stages 7–9), ends with Checkpoint"],
      "g9-10": ["Reading — explicit & implicit meaning, analysis (R1–R3)", "Directed writing & summary", "Composition — descriptive & narrative (W1–W4)", "Speaking & listening (oral endorsement)", "Literature — poetry, prose & drama", "Unseen text analysis — IGCSE First Language (0500) & Literature (0475)"],
      "g11-12": ["Text analysis & directed writing", "Child language acquisition", "Language change & varieties", "Spoken language analysis", "Literature — poetry, prose & drama (incl. Shakespeare)", "Unseen critical appreciation — Cambridge AS & A Level (9093 / 9695)"],
    },
  },
};
