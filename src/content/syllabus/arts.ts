import type { SubjectSyllabus } from "@/lib/syllabus";

/** Arts scope & sequence per board — visual art, music, dance & drama. Making,
 *  art history / appreciation and evaluation deepen by band. IB = PYP strands →
 *  MYP criteria A–D → DP Group 6; IGCSE = Cambridge Primary → Lower Secondary →
 *  0400 → 9479/9483/9482; CBSE = NCF Art Education (four forms); ICSE = CISCE. */
export const artsSyllabus: SubjectSyllabus = {
  subject: "arts",
  name: "Arts",
  icon: "🎨",
  map: {
    cbse: {
      "g1-2": ["Free creative expression & play", "Drawing & colouring", "Songs, rhymes & rhythm", "Movement & simple dance", "Storytelling & role-play", "Local craft & clay work"],
      "g3-5": ["Elements of art — line, shape & colour", "Drawing & painting", "Paper, clay & collage craft", "Folk songs & rhythm patterns", "Movement, dance & mime", "Dramatisation & role-play", "Appreciation of local art & culture"],
      "g6-8": ["Elements of art & principles of design", "Composition, colour & perspective", "Print-making & craft", "Indian music — raga, tala & instruments", "Classical & folk dance basics", "Theatre — voice, body & expression", "Appreciation of Indian art forms & artists"],
      "g9-10": ["Visual arts — drawing, painting & composition", "Perspective, proportion & colour theory", "History of Indian art (Citrasutra tradition)", "Music — vocal & instrumental, ragas & rhythm", "Theatre — direction, lighting, sound & stagecraft", "Dance & movement — stylised gesture & abhinaya", "Responding to & appreciating art"],
      "g11-12": ["Painting", "Graphics (print-making)", "Sculpture", "Applied / commercial art", "History of Indian art & aesthetics", "Hindustani / Carnatic music — vocal & instrumental", "Classical dance", "Practical portfolio & theory"],
    },
    icse: {
      "g1-2": ["Drawing & colouring", "Shapes, patterns & printing", "Paper craft & collage", "Songs & rhymes", "Movement & rhythm"],
      "g3-5": ["Observational drawing & painting", "Colour, pattern & design", "Craft & clay modelling", "Nature & still-life studies", "Music, movement & appreciation"],
      "g6-8": ["Still-life & nature drawing", "Composition & colour theory", "Perspective & proportion basics", "Craft, design & lettering", "Indian art, culture & appreciation", "Music & movement"],
      "g9-10": ["Drawing & painting from still life", "Drawing & painting from nature", "Original imaginative composition", "Applied art, design & crafts", "History of Indian art & appreciation"],
      "g11-12": ["Drawing & painting from still life", "Drawing & painting from nature", "Original imaginative composition in colour", "Crafts", "History of Indian art"],
    },
    ib: {
      "g1-2": ["Creating & responding to art", "Visual arts — drawing, painting & making", "Music — singing, sound & rhythm", "Dance & drama through movement & play — units of inquiry (PYP)"],
      "g3-5": ["Responding — exploring & interpreting artworks", "Creating — developing & expressing ideas", "Across visual arts, music, dance, drama & media (PYP)"],
      "g6-8": ["Visual Arts, Music, Drama, Dance & Media disciplines", "A — Knowing & understanding", "B — Developing skills", "C — Thinking creatively", "D — Responding — MYP Years 1–3, process journal"],
      "g9-10": ["Deeper discipline study across the art forms", "A — Knowing & understanding (theorists & practitioners)", "B — Developing skills & techniques", "C — Thinking creatively (artist's intention)", "D — Responding & evaluating — MYP Years 4–5, criterion-based"],
      "g11-12": ["Visual Arts — comparative study, process portfolio & exhibition", "Music — exploring, experimenting & presenting", "Theatre — devising, directing & performance", "Dance & Film — HL/SL (DP Group 6: The Arts)"],
    },
    igcse: {
      "g1-2": ["Exploring materials, colour & pattern", "Drawing, painting & making", "Responding to artists & own work — Cambridge Primary (Stages 1–2)"],
      "g3-5": ["Drawing, painting & 3-D making", "Experimenting with media & techniques", "Colour, shape & composition", "Artists, cultures & reflection — Cambridge Primary (Stages 3–6)"],
      "g6-8": ["Developing ideas from observation", "Experimenting with media — painting, print, 3-D & digital", "Studying artists & cultural contexts", "Refining & presenting work — Cambridge Lower Secondary (Stages 7–9)"],
      "g9-10": ["Recording from observation & research (AO1)", "Exploring & experimenting with media (AO2)", "Developing & refining ideas (AO3)", "Personal response & final outcome (AO4)", "Specialisms — painting, graphics, 3-D, photography, textiles", "Coursework portfolio + externally set assignment — IGCSE Art & Design (0400), Music (0410) & Drama (0411)"],
      "g11-12": ["Broad-based & specialist practical study", "Personal investigation & coursework portfolio", "Externally set assignment", "Music — performing, composing & listening", "Drama — devising, performance & set-text study — Cambridge AS & A Level (9479 / 9483 / 9482)"],
    },
  },
};
