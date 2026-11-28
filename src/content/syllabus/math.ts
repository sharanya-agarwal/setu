import type { SubjectSyllabus } from "@/lib/syllabus";

/**
 * Mathematics scope & sequence per board (research §4.1). Ordered roughly as each
 * board sequences them. IB = MYP/DP framing; IGCSE = Cambridge Primary → 0580 →
 * 9709; CBSE = NCERT/NCF; ICSE = CISCE.
 */
export const mathSyllabus: SubjectSyllabus = {
  subject: "math",
  name: "Mathematics",
  icon: "📐",
  map: {
    cbse: {
      "g1-2": ["Number sense & counting", "Addition & subtraction", "Shapes & space", "Patterns", "Measurement (length, weight, time)", "Money"],
      "g3-5": ["Numbers to larger place values", "Multiplication & division", "Fractions", "Decimals", "Measurement & data handling", "Basic geometry (angles, symmetry)"],
      "g6-8": ["Whole numbers & integers", "Fractions & decimals", "Ratio & proportion", "Introduction to algebra & simple equations", "Lines, angles & triangles", "Mensuration (perimeter, area, volume)", "Exponents & powers", "Algebraic expressions & factorisation", "Data handling"],
      "g9-10": ["Real numbers", "Polynomials", "Linear equations in two variables", "Quadratic equations", "Arithmetic progressions", "Coordinate geometry", "Triangles & circles", "Trigonometry & its applications", "Surface areas & volumes", "Statistics", "Probability"],
      "g11-12": ["Sets, relations & functions", "Trigonometry", "Algebra (complex numbers, matrices, determinants)", "Calculus — limits, derivatives & integrals", "Vectors & 3-D geometry", "Probability", "Linear programming", "Applied Mathematics (elective)"],
    },
    icse: {
      "g1-2": ["Numbers & number names", "Addition & subtraction", "Shapes", "Patterns", "Measurement", "Money & time"],
      "g3-5": ["Place value & operations", "Fractions & decimals", "Measurement", "Geometry basics", "Data handling", "Introduction to percentages"],
      "g6-8": ["Number system & integers", "Fractions, decimals & rational numbers", "Ratio, proportion & percentage", "Algebraic expressions & equations", "Geometry (lines, angles, triangles, quadrilaterals)", "Mensuration", "Data handling"],
      "g9-10": ["Commercial arithmetic (GST, banking, shares)", "Algebra (equations, indices, factorisation)", "Coordinate geometry", "Geometry & similarity", "Mensuration", "Trigonometry", "Statistics & probability"],
      "g11-12": ["Sets & functions", "Algebra & complex numbers", "Trigonometry", "Calculus — differentiation & integration", "Vectors & 3-D geometry", "Probability", "Statistics & correlation"],
    },
    ib: {
      "g1-2": ["Number (counting, place value)", "Pattern & function", "Measurement", "Shape & space", "Data handling — through units of inquiry (PYP)"],
      "g3-5": ["Number & operations", "Fractions & decimals", "Pattern & algebra (early)", "Measurement", "Geometry (shape, space, transformation)", "Data handling & chance (PYP)"],
      "g6-8": ["Number", "Algebra", "Geometry & trigonometry", "Statistics & probability — MYP Years 1–3, Standard & Extended pathways, framed by key concepts & global contexts"],
      "g9-10": ["Number & algebra", "Functions & graphs", "Geometry & trigonometry", "Statistics & probability — MYP Years 4–5, Standard vs Extended; assessed on criteria A–D"],
      "g11-12": ["Analysis & Approaches (AA) — HL/SL", "Applications & Interpretation (AI) — HL/SL", "Number & algebra, functions, geometry & trig, calculus, statistics & probability (DP)"],
    },
    igcse: {
      "g1-2": ["Number", "Calculation", "Geometry", "Measure", "Statistics — Cambridge Primary (Stages 1–2)"],
      "g3-5": ["Number", "Fractions, decimals & percentages", "Geometry & measure", "Statistics & basic probability — Cambridge Primary (Stages 3–6)"],
      "g6-8": ["Number", "Algebra", "Geometry & measure", "Statistics & probability — Cambridge Lower Secondary (Stages 7–9), ends with Checkpoint"],
      "g9-10": ["Number", "Algebra & graphs", "Coordinate geometry", "Geometry", "Mensuration", "Trigonometry", "Transformations & vectors", "Probability", "Statistics — IGCSE 0580, Core (C–G) or Extended (A*–C)"],
      "g11-12": ["Pure Mathematics", "Mechanics", "Probability & Statistics — Cambridge AS & A Level (9709)"],
    },
  },
};
