import type { SubjectSyllabus } from "@/lib/syllabus";

/** Design / Technology & Computing scope & sequence per board (research §4.5).
 *  IB = MYP design cycle → DP Design Tech / Computer Science; CBSE = digital
 *  literacy → IT/AI electives → Computer Science / Informatics Practices;
 *  Cambridge = digital literacy → ICT / Computer Science / D&T; ICSE = Computer
 *  Applications (Java) → ISC Computer Science. */
export const designSyllabus: SubjectSyllabus = {
  subject: "design",
  name: "Design",
  icon: "💡",
  map: {
    cbse: {
      "g1-2": ["Introduction to computers & devices", "Using a keyboard & mouse", "Fun with drawing tools"],
      "g3-5": ["Parts of a computer & input/output", "Word processing basics", "Introduction to the internet & safety", "Block-based coding (Scratch)"],
      "g6-8": ["Computer systems & digital literacy", "Word processing & spreadsheets", "Block & early text coding (Scratch → Python intro)", "Artificial Intelligence (417) foundations", "Online safety & digital citizenship"],
      "g9-10": ["Information Technology (402) / Artificial Intelligence (417)", "Computer Applications (165)", "Word processing, spreadsheets & presentations", "Web page basics (HTML)", "Databases & the design process"],
      "g11-12": ["Computer Science — Python programming & data structures", "Informatics Practices — Python, SQL & data handling", "Database concepts & networking", "Society, law & ethics in computing"],
    },
    icse: {
      "g3-5": ["Computer fundamentals", "Word processing & painting tools", "Introduction to logical thinking"],
      "g6-8": ["Computer Studies — hardware, software & applications", "Spreadsheets & presentations", "Introduction to programming (Scratch / basics)"],
      "g9-10": ["Computer Applications — Object-oriented programming in Java (BlueJ)", "Class, objects & methods", "Iteration, arrays & strings", "Boolean logic & the design process"],
      "g11-12": ["ISC Computer Science — Java programming", "Boolean algebra & logic gates", "Data structures (stacks, queues, linked lists)", "Recursion & complexity", "Database concepts (SQL)"],
    },
    ib: {
      "g1-2": ["Technology explored through units of inquiry — using digital tools to create (PYP)"],
      "g3-5": ["Designing & making solutions to problems; digital & media literacy (PYP)"],
      "g6-8": ["Inquiring & analysing (Criterion A)", "Developing ideas & a design specification (Criterion B)", "Creating the solution (Criterion C)", "Evaluating against the specification (Criterion D)", "Digital & product design — MYP Years 1–3"],
      "g9-10": ["The full design cycle applied to authentic problems", "Digital design (apps, media, CAD)", "Product / systems design", "User-centred research & testing — MYP Years 4–5"],
      "g11-12": ["DP Design Technology — design cycle, materials, sustainable design (HL/SL)", "DP Computer Science — programming, abstract data structures, computational thinking (HL/SL)"],
    },
    igcse: {
      "g1-2": ["Digital literacy — using devices & simple software", "Early block coding — Cambridge Primary Computing"],
      "g3-5": ["Computational thinking & block coding", "Creating digital content", "Staying safe online — Cambridge Primary Computing"],
      "g6-8": ["Computational thinking & algorithms", "Programming (Scratch → Python)", "Data & digital creativity", "Online safety — Cambridge Lower Secondary Computing"],
      "g9-10": ["ICT (0417) — applications & document/data handling", "Computer Science (0478) — algorithms, programming, data representation, hardware", "Design & Technology (0445) — design process, materials & making"],
      "g11-12": ["Cambridge AS & A Level Computer Science (9618) — programming, data structures, computer architecture", "A Level Design & Technology (9705) — design, materials & manufacture"],
    },
  },
};
