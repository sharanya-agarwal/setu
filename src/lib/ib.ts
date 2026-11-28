/**
 * Reference data modelled on the published IB MYP framework (ibo.org): subject-specific
 * assessment criteria, key concepts, global contexts and command terms. Written in
 * Setu's own words, not IB copyright material, and not endorsed or checked by the IB.
 */

export interface MypCriterion {
  code: "A" | "B" | "C" | "D";
  name: string;
  about: string;
}

/** The four MYP criteria for each subject group, in IB's own wording. */
export const MYP_CRITERIA: Record<string, [MypCriterion, MypCriterion, MypCriterion, MypCriterion]> = {
  math: [
    { code: "A", name: "Knowing and understanding", about: "Recall facts, use terminology, and solve problems in familiar and unfamiliar situations." },
    { code: "B", name: "Investigating patterns", about: "Select and apply techniques to find patterns, describe them as rules, and justify them." },
    { code: "C", name: "Communicating", about: "Use correct mathematical notation, forms of representation, and clear lines of reasoning." },
    { code: "D", name: "Applying mathematics in real-life contexts", about: "Model real situations, interpret results, and judge how sensible they are." },
  ],
  science: [
    { code: "A", name: "Knowing and understanding", about: "Explain scientific knowledge and apply it to solve problems in familiar and unfamiliar situations." },
    { code: "B", name: "Inquiring and designing", about: "Ask testable questions, form hypotheses, and design a safe, fair method." },
    { code: "C", name: "Processing and evaluating", about: "Present and interpret data, draw conclusions, and evaluate the method." },
    { code: "D", name: "Reflecting on the impacts of science", about: "Discuss how science is applied and its effect on people and the environment." },
  ],
  english: [
    { code: "A", name: "Analysing", about: "Interpret a text's content, purpose and effect, and how the writer's choices shape meaning." },
    { code: "B", name: "Organizing", about: "Structure ideas and information coherently using conventions of the text type." },
    { code: "C", name: "Producing text", about: "Create original, purposeful writing that shows imagination and awareness of audience." },
    { code: "D", name: "Using language", about: "Use accurate grammar, varied vocabulary, and appropriate register and style." },
  ],
  societies: [
    { code: "A", name: "Knowing and understanding", about: "Use terminology in context and demonstrate knowledge through descriptions and examples." },
    { code: "B", name: "Investigating", about: "Formulate a research question, follow an action plan, and collect and record information." },
    { code: "C", name: "Communicating", about: "Communicate information clearly, in a suitable style, and document sources." },
    { code: "D", name: "Thinking critically", about: "Analyse concepts and issues, evaluate sources and arguments, and recognise perspectives." },
  ],
  language: [
    { code: "A", name: "Listening", about: "Comprehend spoken and visual text — identify information, ideas and conventions." },
    { code: "B", name: "Reading", about: "Comprehend written and visual text — interpret meaning, tone and purpose." },
    { code: "C", name: "Speaking", about: "Communicate clearly in speech, responding to spoken and written text." },
    { code: "D", name: "Writing", about: "Communicate clearly in writing with accurate language and appropriate register." },
  ],
  arts: [
    { code: "A", name: "Investigating", about: "Research a genre or context and gather ideas and inspiration for your own work." },
    { code: "B", name: "Developing", about: "Develop and refine skills, techniques and ideas toward a final piece." },
    { code: "C", name: "Creating / Performing", about: "Create or perform original artistic work that realises your intention." },
    { code: "D", name: "Evaluating", about: "Reflect on your artistic development, choices and growth." },
  ],
  phe: [
    { code: "A", name: "Knowing and understanding", about: "Explain physical and health concepts and apply them to solve problems." },
    { code: "B", name: "Planning for performance", about: "Design and explain plans to improve personal or group performance and wellbeing." },
    { code: "C", name: "Applying and performing", about: "Demonstrate and apply skills, strategies and techniques effectively." },
    { code: "D", name: "Reflecting and improving performance", about: "Evaluate performance, respond to feedback and set goals for improvement." },
  ],
  design: [
    { code: "A", name: "Inquiring and analysing", about: "Explain a need, research it, and analyse existing solutions." },
    { code: "B", name: "Developing ideas", about: "Develop design specifications and generate, refine and present feasible designs." },
    { code: "C", name: "Creating the solution", about: "Plan and make the solution, documenting the process." },
    { code: "D", name: "Evaluating", about: "Test against the specification, evaluate success, and suggest improvements." },
  ],
};

/** MYP criteria for a subject, falling back to the Individuals & Societies-style set. */
export function mypCriteria(subjectId: string): [MypCriterion, MypCriterion, MypCriterion, MypCriterion] {
  return MYP_CRITERIA[subjectId] ?? MYP_CRITERIA.societies;
}

/** The 16 MYP key concepts. */
export const KEY_CONCEPTS = [
  "Aesthetics", "Change", "Communication", "Communities", "Connections", "Creativity",
  "Culture", "Development", "Form", "Global interactions", "Identity", "Logic",
  "Perspective", "Relationships", "Systems", "Time, place and space",
] as const;

/** The 6 MYP global contexts, with the guiding question IB attaches to each. */
export const GLOBAL_CONTEXTS: { name: string; question: string }[] = [
  { name: "Identities and relationships", question: "Who am I? Who are we?" },
  { name: "Orientation in space and time", question: "What is the meaning of 'where' and 'when'?" },
  { name: "Personal and cultural expression", question: "What is the nature and purpose of creative expression?" },
  { name: "Scientific and technical innovation", question: "How do we understand the world through science and technology?" },
  { name: "Fairness and development", question: "What are the consequences of our common humanity?" },
  { name: "Globalization and sustainability", question: "How is everything connected?" },
];

/** MYP command terms grouped by cognitive demand — used across objectives and papers. */
export const COMMAND_TERMS: { level: string; terms: string[] }[] = [
  { level: "Level 1 — remember & understand", terms: ["Define", "Describe", "Identify", "List", "State", "Outline", "Calculate", "Label"] },
  { level: "Level 2 — apply & analyse", terms: ["Apply", "Analyse", "Compare", "Contrast", "Explain", "Interpret", "Solve", "Distinguish", "Summarize"] },
  { level: "Level 3 — evaluate & create", terms: ["Evaluate", "Justify", "Discuss", "Design", "Examine", "Recommend", "To what extent…"] },
];

/** A default MYP framing (key concept + global context + statement of inquiry) per subject. */
export const SUBJECT_FRAMING: Record<string, { keyConcept: string; globalContext: string; statement: string }> = {
  math: {
    keyConcept: "Logic",
    globalContext: "Scientific and technical innovation",
    statement: "Logical relationships and patterns help us model and predict the world.",
  },
  science: {
    keyConcept: "Change",
    globalContext: "Scientific and technical innovation",
    statement: "Systems change in predictable ways that we can investigate and explain.",
  },
  english: {
    keyConcept: "Communication",
    globalContext: "Personal and cultural expression",
    statement: "Writers make deliberate choices to communicate meaning and shape how readers feel.",
  },
  societies: {
    keyConcept: "Time, place and space",
    globalContext: "Fairness and development",
    statement: "Where and when people live shapes how societies develop and treat one another.",
  },
  language: {
    keyConcept: "Culture",
    globalContext: "Identities and relationships",
    statement: "Learning a language opens a window into another culture and new relationships.",
  },
  arts: {
    keyConcept: "Aesthetics",
    globalContext: "Personal and cultural expression",
    statement: "Artists use form and technique to express ideas and provoke a response.",
  },
  phe: {
    keyConcept: "Development",
    globalContext: "Identities and relationships",
    statement: "Understanding how the body works helps us plan for lifelong health and performance.",
  },
  design: {
    keyConcept: "Development",
    globalContext: "Scientific and technical innovation",
    statement: "Designers inquire into needs and iterate solutions that improve people's lives.",
  },
};

export function subjectFraming(subjectId: string) {
  return SUBJECT_FRAMING[subjectId] ?? SUBJECT_FRAMING.societies;
}
