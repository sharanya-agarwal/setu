import type { SubjectSyllabus } from "@/lib/syllabus";

/** Individuals & Societies / Social Science scope & sequence per board (research
 *  §4.3). Community & maps in the early years, widening to civilisations, Earth
 *  systems & governance (g6-8), then nationalism, democracy, economic development
 *  & resources (g9-10), then discipline-specific depth (g11-12). IB = PYP inquiry
 *  → MYP Individuals & Societies → DP; IGCSE = Cambridge Global Perspectives →
 *  History 0470 / Geography 0460 → A Level; CBSE = NCERT/NCF; ICSE/ISC = CISCE. */
export const societiesSyllabus: SubjectSyllabus = {
  subject: "societies",
  name: "Individuals & Societies",
  icon: "🌍",
  map: {
    cbse: {
      "g1-2": ["The world around us (EVS)", "My family & neighbourhood", "Festivals & community life", "Homes, school & the market", "Directions & simple maps"],
      "g3-5": ["Environmental Studies (EVS)", "Our local community & self-government", "Maps, globes & directions", "India — states, landforms & rivers", "Travel, transport & communication", "History through sources & timelines"],
      "g6-8": ["History — sources & timeline, early civilisations, the Vedic age, empires (Maurya, Gupta), medieval kingdoms & the Mughals, colonial conquest, 1857 & the national movement", "Geography — the Earth in the solar system, globes & maps, landforms, air, water & natural vegetation, resources, agriculture & industries", "Civics/Political Science — diversity & inequality, government & local self-government, the Constitution, secularism, marginalisation & social justice", "Economics — rural & urban livelihoods, the economic role of government"],
      "g9-10": ["History — the French Revolution, socialism & Nazism, nationalism in Europe & India, the making of a global world", "Geography — physical features, drainage, climate, vegetation & population; resources & development, water, agriculture, minerals & energy, manufacturing, lifelines of the economy", "Political Science — democracy & constitutional design, electoral politics, institutions & rights; power-sharing, federalism, gender-religion-caste, parties, outcomes of democracy", "Economics — the story of Palampur, people as resource, poverty & food security; development, sectors of the economy, money & credit, globalisation, consumer rights"],
      "g11-12": ["History — themes in world history & themes in Indian history", "Political Science — the Indian Constitution at work & political theory; contemporary world politics, politics in India since independence", "Economics — statistics & Indian economic development; introductory micro & macroeconomics", "Geography — fundamentals of physical & human geography; India: people & economy", "Sociology — introducing sociology, understanding society, Indian society & social change", "Psychology — foundations of psychology, self & personality, human behaviour"],
    },
    icse: {
      "g1-2": ["General awareness & EVS", "My family, school & neighbourhood", "Community helpers & festivals", "Our surroundings & directions", "Maps & the globe (basic)"],
      "g3-5": ["History & Civics — early humans, ancient civilisations, local self-government", "Geography — landforms, water bodies, weather & maps", "Our country India — states & neighbours", "Community, transport & communication"],
      "g6-8": ["History & Civics — river-valley & Vedic civilisations, Jainism & Buddhism, empires (Maurya, Gupta), medieval India & the Mughals, local self-government", "Geography — the Earth, latitudes & longitudes, landforms, climate, natural regions & map work", "The modern age — Renaissance, Reformation, colonial expansion & the early Indian freedom struggle"],
      "g9-10": ["Civics — the Indian Constitution, elections, the Union legislature, executive & judiciary, local self-government", "History — ancient & medieval India and the modern age in Europe (Renaissance, Reformation, Industrial Revolution)", "History — the first war of independence 1857, the Indian national movement, the World Wars, rise of dictatorships, the UN & the Non-Aligned Movement", "Geography — physical features, climate, soil, natural vegetation, water & mineral resources, agriculture, industries, transport & map work"],
      "g11-12": ["History (ISC) — India & the modern world from the mid-19th to the mid-20th century", "Geography (ISC) — physical & human geography, India's resources, statistical & map techniques", "Political Science (ISC) — political theory, the Indian Constitution & government, international relations", "Economics (ISC) — micro & macroeconomics, Indian economic development", "Sociology (ISC) — society, social institutions & change in India", "Psychology (ISC) — foundations of psychology, human development & behaviour"],
    },
    ib: {
      "g1-2": ["Identity, families & communities; place, space & simple mapping; roles, rules & responsibilities — through PYP units of inquiry"],
      "g3-5": ["Human systems & economic activity, social organisation & culture, continuity & change through time, human & natural environments — PYP social studies strands within transdisciplinary inquiry"],
      "g6-8": ["Individuals & Societies (integrated humanities) — history, geography, economics & civics framed by key concepts (change, systems, time/place/space, global interactions) — MYP Years 1–3", "Inquiry & investigative skills — sources, data & hypotheses; assessed on criteria A–D (knowing & understanding, investigating, communicating, thinking critically)"],
      "g9-10": ["Individuals & Societies with disciplinary depth — history, geography & economics; source analysis, perspectives & global contexts — MYP Years 4–5", "Investigation, communication & critical thinking — evaluating sources & synthesising evidence; assessed on criteria A–D"],
      "g11-12": ["History, Geography, Economics, Psychology, Global Politics, Business Management, Philosophy, Social & Cultural Anthropology, World Religions, Digital Society — DP, HL/SL", "Internal assessment, TOK links & the extended essay in the humanities (DP)"],
    },
    igcse: {
      "g1-2": ["Cambridge Global Perspectives — myself, my family & the wider world; early research, collaboration & communication skills (Primary Stages 1–2)"],
      "g3-5": ["Cambridge Global Perspectives — local & global issues explored through enquiry, teamwork & reflection (Primary Stages 3–6)"],
      "g6-8": ["Cambridge Global Perspectives — global topics through research, analysis, evaluation, reflection, collaboration & communication (Lower Secondary Stages 7–9)"],
      "g9-10": ["History (0470) — 19th & 20th-century international relations since 1919, with depth studies (e.g. Germany 1918–45)", "Geography (0460) — population & settlement, the natural environment, economic development; fieldwork & case studies", "Global Perspectives (0457) — global issues analysed & evaluated from multiple perspectives"],
      "g11-12": ["History (9489) — modern European, American & international history", "Geography (9696) — physical (hydrology, atmosphere, hazards) & human (population, settlement, economy) geography", "Economics (9708), Global Perspectives & Research (9239), Business & Psychology — Cambridge AS & A Level"],
    },
  },
};
