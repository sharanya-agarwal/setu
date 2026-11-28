import type { SubjectSyllabus } from "@/lib/syllabus";

/** Science scope & sequence per board (research §4.2). Integrated in the early
 *  years, splitting into Physics / Chemistry / Biology strands from Grade 9. */
export const scienceSyllabus: SubjectSyllabus = {
  subject: "science",
  name: "Science",
  icon: "🔬",
  map: {
    cbse: {
      "g1-2": ["The world around us (EVS)", "Living & non-living things", "Plants & animals", "My body & senses", "Food, water & shelter"],
      "g3-5": ["Environmental Studies (EVS)", "Plants & animals", "The human body & health", "Food & nutrition", "Water, air & weather", "Materials around us"],
      "g6-8": ["Physics — motion, force, light, sound, energy, electricity", "Chemistry — matter, elements/compounds/mixtures, changes, acids & bases, metals & non-metals", "Biology — nutrition, cell structure, microorganisms, body systems, crop production", "Natural resources & environment"],
      "g9-10": ["Physics — motion & laws of motion, gravitation, work & energy, sound, light, electricity, magnetism", "Chemistry — matter, atoms & molecules, structure of the atom, chemical reactions, acids-bases-salts, metals & non-metals, carbon compounds, periodic classification", "Biology — cell & tissues, life processes, control & coordination, reproduction, heredity, ecosystems"],
      "g11-12": ["Physics — kinematics, thermodynamics, electromagnetism, optics, modern physics", "Chemistry — physical, organic & inorganic chemistry", "Biology — diversity, plant & animal physiology, genetics, biotechnology, ecology"],
    },
    icse: {
      "g1-2": ["Living & non-living", "Plants & animals", "My body", "Food & health", "Weather & seasons"],
      "g3-5": ["General Science & EVS", "Plants, animals & habitats", "Human body & health", "Matter & materials", "Simple forces, light & sound"],
      "g6-8": ["Physics — matter, force & motion, energy, light, sound", "Chemistry — elements, compounds & mixtures, physical & chemical changes, air & water", "Biology — cells & tissues, plant & animal life, human body systems, health & hygiene"],
      "g9-10": ["Physics — force, work, energy & power, light (refraction, lenses), sound, current electricity, heat", "Chemistry — periodic table, chemical bonding, acids-bases-salts, mole concept, organic chemistry", "Biology — cell division, photosynthesis, transpiration, human anatomy (circulatory, excretory, nervous)"],
      "g11-12": ["Physics (ISC) — mechanics, electromagnetism, optics, modern physics", "Chemistry (ISC) — physical, inorganic & organic", "Biology (ISC) — plant & human physiology, genetics, biotechnology, ecology"],
    },
    ib: {
      "g1-2": ["How the world works — materials, living things, forces & energy (PYP inquiry)"],
      "g3-5": ["Structured inquiry across life, material & physical science; scientific method basics (PYP)"],
      "g6-8": ["Integrated Sciences (biology, chemistry, physics) — MYP Years 1–3, criterion-based inquiry & investigation"],
      "g9-10": ["Sciences with disciplinary depth (biology / chemistry / physics) — MYP Years 4–5; Criterion B & C practical investigation"],
      "g11-12": ["Biology, Chemistry, Physics, Environmental Systems & Societies, Computer Science — DP, HL/SL, with internal assessment & collaborative project"],
    },
    igcse: {
      "g1-2": ["Biology, chemistry, physics & earth-space strands — Cambridge Primary Science (Stages 1–2)"],
      "g3-5": ["Living things, materials, forces & energy, Earth & space — Cambridge Primary Science (Stages 3–6)"],
      "g6-8": ["Biology, chemistry & physics strands — Cambridge Lower Secondary Science (Stages 7–9)"],
      "g9-10": ["Biology (0610), Chemistry (0620), Physics (0625) — or Combined / Co-ordinated Science — IGCSE, each with practical assessment"],
      "g11-12": ["Biology (9700), Chemistry (9701), Physics (9702) — Cambridge AS & A Level"],
    },
  },
};
