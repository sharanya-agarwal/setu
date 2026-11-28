import type { Subject } from "@/lib/types";

// IB MYP Physical & Health Education. Criteria: A Knowing and understanding,
// B Planning for performance, C Applying and performing, D Reflecting and
// improving performance. Four units: the science of a healthy body, the body
// systems that power movement, how skills are learned and trained, and the
// wellbeing that keeps an athlete going.
export const phe: Subject = {
  id: "phe",
  name: "Physical & Health Education",
  tagline: "Train the body. Understand the science.",
  icon: "⚽",
  accent: "#22c55e",
  units: [
    // ------------------------------------------------------------------
    // UNIT 1 — FITNESS & HEALTH
    // ------------------------------------------------------------------
    {
      id: "fitness-health",
      title: "Fitness & Health",
      description: "The science of a healthy body — fitness components, warming up, and fuelling for performance.",
      color: "#22c55e",
      band: "g6-8",
      lessons: [
        {
          id: "components-of-fitness",
          title: "Components of Fitness",
          minutes: 22,
          objectives: [
            "Name the main health-related components of fitness",
            "Distinguish health-related from skill-related fitness",
            "Match a sport to the fitness components it needs most",
            "Describe the phases of a good warm-up",
            "Explain why a warm-up matters",
          ],
          sections: [
            {
              kind: "concept",
              title: "Health-Related Fitness",
              body:
                "Five **health-related** components of fitness: **cardiovascular endurance** (the heart and lungs supplying oxygen), **muscular strength**, **muscular endurance**, **flexibility**, and **body composition**. Different activities demand different mixes.",
            },
            {
              kind: "concept",
              title: "Skill-Related Fitness",
              body:
                "Beyond staying healthy, many sports need **skill-related** fitness: **agility** (changing direction quickly), **balance**, **coordination**, **power** (strength used fast), **reaction time**, and **speed**.\n\nA netball player dodging a defender leans on agility and reaction time far more than a marathon runner does. Naming which components a sport demands is the first step to *planning for performance*.",
            },
            {
              kind: "example",
              title: "Matching Fitness to Sport",
              body:
                "A **marathon runner** relies on cardiovascular and muscular *endurance*. A **weightlifter** needs muscular *strength*. A **gymnast** needs *flexibility* and strength. Analysing a sport's demands is the first step to training for it.",
            },
            {
              kind: "tip",
              title: "Always Warm Up",
              body:
                "A **warm-up** raises your heart rate gradually, increases blood flow to muscles, and reduces injury risk. It usually moves from gentle cardio (jogging) to dynamic stretches to sport-specific movements.",
            },
            {
              kind: "realworld",
              title: "Testing Fitness",
              body:
                "Coaches measure fitness with simple tests: the **multi-stage fitness test** (the 'bleep test') for cardiovascular endurance, the **sit-and-reach** for flexibility, and a **grip dynamometer** for strength.\n\nRunning the same test before and after a block of training shows whether the training actually worked. Collecting and comparing that evidence is exactly what *reflecting on performance* means.",
            },
          ],
          vocabulary: [
            { term: "cardiovascular endurance", definition: "The ability of the heart and lungs to supply oxygen during sustained exercise." },
            { term: "muscular strength", definition: "The maximum force a muscle can produce in a single effort." },
            { term: "muscular endurance", definition: "The ability of a muscle to keep contracting for a long time without tiring." },
            { term: "flexibility", definition: "The range of movement available at a joint." },
            { term: "body composition", definition: "The proportions of fat, muscle and bone that make up the body." },
            { term: "warm-up", definition: "Gentle activity before exercise that prepares the body and lowers injury risk." },
          ],
          questions: [
            {
              id: "phe-fit-1",
              type: "mcq",
              prompt: "Which component of fitness matters most to a marathon runner?",
              choices: ["Muscular strength", "Cardiovascular endurance", "Flexibility", "Reaction time"],
              answer: "Cardiovascular endurance",
              hints: ["A marathon lasts hours.", "Which system keeps supplying oxygen?", "Heart + lungs = …"],
              explanation: "Long-distance running depends on **cardiovascular endurance** — sustained oxygen delivery by the heart and lungs.",
              skill: "Components of fitness",
              difficulty: 1,
            },
            {
              id: "phe-fit-2",
              type: "mcq",
              prompt: "What is the main purpose of a warm-up?",
              choices: [
                "To build muscle quickly",
                "To reduce injury risk and prepare the body",
                "To replace training",
                "To cool the body down",
              ],
              answer: "To reduce injury risk and prepare the body",
              hints: ["It happens before the main activity.", "Think blood flow and muscle temperature.", "Cooling down is the opposite."],
              explanation: "A **warm-up** gradually prepares the heart, muscles and joints, lowering the chance of injury.",
              skill: "Training principles",
              difficulty: 1,
            },
            {
              id: "phe-fit-3",
              type: "text",
              prompt: "Which fitness component does a gymnast need for the splits? (one word)",
              answer: "flexibility",
              acceptable: ["flexibility", "Flexibility"],
              hints: ["It's about range of movement at a joint.", "Stretching improves it.", "Flex…"],
              explanation: "The splits require **flexibility** — a large range of movement at the hip joints.",
              skill: "Components of fitness",
              difficulty: 2,
            },
            {
              id: "phe-fit-4",
              type: "mcq",
              prompt: "Which of these is a **skill-related** component of fitness?",
              choices: ["Cardiovascular endurance", "Agility", "Flexibility", "Body composition"],
              answer: "Agility",
              hints: [
                "The other three all appear on the health-related list.",
                "Skill-related components help you perform sporting movements well.",
                "Which one is about changing direction quickly?",
              ],
              explanation:
                "**Agility** — the ability to change direction quickly and under control — is a **skill-related** component. Cardiovascular endurance, flexibility and body composition are all *health-related*.",
              skill: "Components of fitness",
              difficulty: 1,
              misconception: "Mixing up the health-related list with the skill-related list.",
            },
            {
              id: "phe-fit-5",
              type: "mcq",
              prompt: "A weightlifter lifting the heaviest possible barbell just once relies most on…",
              choices: ["Muscular endurance", "Cardiovascular endurance", "Muscular strength", "Flexibility"],
              answer: "Muscular strength",
              hints: [
                "It is a single, maximum effort — not a repeated one.",
                "Endurance is about repeating or lasting; strength is about one big force.",
                "The most force a muscle can make in one go is muscular ___.",
              ],
              explanation:
                "One maximum lift needs **muscular strength** — the greatest force a muscle can produce in a single effort. Muscular *endurance* would matter more for many repeated lifts.",
              skill: "Components of fitness",
              difficulty: 2,
              misconception: "Confusing muscular strength (one maximal effort) with muscular endurance (many repeated efforts).",
            },
            {
              id: "phe-fit-6",
              type: "numeric",
              prompt:
                "A student lists cardiovascular endurance, muscular strength, muscular endurance and flexibility. How many health-related components have they still left out?",
              answer: "1",
              hints: [
                "There are five health-related components in total.",
                "Count how many they named, then subtract from five.",
                "The one they forgot describes the proportions of fat, muscle and bone.",
              ],
              explanation:
                "There are **five** health-related components, and the student named four. The one missing is **body composition**, so **1** is left out.",
              skill: "Components of fitness",
              difficulty: 2,
            },
            {
              id: "phe-fit-7",
              type: "mcq",
              prompt:
                "A basketball player sprints, jumps, dodges defenders and keeps going for 40 minutes. Evaluate which mix of fitness components they need most.",
              choices: [
                "Cardiovascular endurance, power and agility",
                "Only flexibility",
                "Only muscular strength",
                "Body composition alone",
              ],
              answer: "Cardiovascular endurance, power and agility",
              hints: [
                "A games player has to do several different things well.",
                "Break the description down: lasting 40 minutes, jumping, and dodging each point to a component.",
                "No single component covers endurance, jumping and quick changes of direction.",
              ],
              explanation:
                "Games players need a **blend**: **cardiovascular endurance** to last the match, **power** to jump and sprint, and **agility** to change direction. Choosing a single component ignores how varied the sport is.",
              skill: "Components of fitness",
              difficulty: 3,
              misconception: "Picking one component when team games actually demand several at once.",
            },
            {
              id: "phe-fit-8",
              type: "mcq",
              prompt: "Evaluate which warm-up order best prepares a player and lowers injury risk.",
              choices: [
                "Gentle jog, then dynamic stretches, then sport-specific drills",
                "A maximal sprint, then sitting down, then playing",
                "Deep static stretches on cold muscles, then playing",
                "Straight into the match with no preparation",
              ],
              answer: "Gentle jog, then dynamic stretches, then sport-specific drills",
              hints: [
                "A good warm-up builds up gradually.",
                "Cold muscles do not like being forced into deep stretches or sudden maximal effort.",
                "Think: raise the heart rate, then mobilise, then rehearse the sport's movements.",
              ],
              explanation:
                "A safe warm-up **builds up gradually** — a gentle jog raises heart rate and muscle temperature, dynamic stretches mobilise the joints, and sport-specific drills rehearse the movements to come. Deep static stretching on *cold* muscles or a sudden maximal sprint both raise injury risk.",
              skill: "Training principles",
              difficulty: 3,
              misconception: "Believing static stretching cold muscles is a safe way to warm up.",
            },
          ],
        },
        {
          id: "nutrition-basics",
          title: "Nutrition for Performance",
          minutes: 22,
          objectives: [
            "Name the main food groups and what they do",
            "Explain why athletes need carbohydrates and water",
            "Describe the role of fats and micronutrients",
            "Describe a balanced plate",
            "Plan simple eating around exercise",
          ],
          sections: [
            {
              kind: "concept",
              title: "Macronutrients",
              body:
                "**Carbohydrates** are the body's main energy fuel; **proteins** build and repair muscle; **fats** store energy and protect organs. Athletes eat more carbohydrate before endurance events because it powers working muscles.",
            },
            {
              kind: "concept",
              title: "Micronutrients & Fibre",
              body:
                "Beyond the big three, the body needs tiny amounts of **vitamins and minerals**, together called **micronutrients**. **Iron** helps red blood cells carry oxygen, and **calcium** builds strong bones and teeth.\n\n**Fibre** — from wholegrains, fruit and vegetables — cannot be absorbed for energy, but it keeps digestion healthy and helps you feel full. A varied, colourful diet usually supplies all of these without any need for supplements.",
            },
            {
              kind: "concept",
              title: "Hydration",
              body:
                "Water regulates temperature and carries nutrients. Even mild **dehydration** reduces performance and concentration, so athletes drink before, during and after exercise.",
            },
            {
              kind: "tip",
              title: "Eating Around Exercise",
              body:
                "*When* you eat matters as much as *what*. A carbohydrate-rich meal a few hours **before** endurance exercise tops up your energy stores, while a mix of **carbohydrate and protein after** training refuels the muscles and helps them repair.\n\nEating a large, heavy meal moments before running, though, often leads to cramps and sluggishness — the body cannot digest and sprint at the same time.",
            },
            {
              kind: "realworld",
              title: "The Balanced Plate",
              body:
                "A balanced meal fills roughly half the plate with vegetables and fruit, a quarter with carbohydrate (rice, pasta, bread), and a quarter with protein (beans, fish, chicken), plus a little healthy fat.",
            },
          ],
          vocabulary: [
            { term: "carbohydrate", definition: "The body's main source of energy, found in bread, rice, pasta and fruit." },
            { term: "protein", definition: "A nutrient that builds and repairs muscle tissue." },
            { term: "fat", definition: "A nutrient that stores energy and protects organs; some dietary fat is essential." },
            { term: "micronutrient", definition: "A vitamin or mineral the body needs in small amounts, such as iron or calcium." },
            { term: "fibre", definition: "Plant material the body cannot digest for energy but which keeps digestion healthy." },
            { term: "dehydration", definition: "A harmful loss of body water that lowers performance." },
          ],
          questions: [
            {
              id: "phe-nut-1",
              type: "mcq",
              prompt: "Which nutrient is the body's main energy source for exercise?",
              choices: ["Protein", "Carbohydrate", "Fat", "Vitamins"],
              answer: "Carbohydrate",
              hints: ["Runners 'carb-load' before races.", "Found in pasta and rice.", "Carbo…"],
              explanation: "**Carbohydrates** are the body's preferred, fast-access energy fuel for exercise.",
              skill: "Nutrition",
              difficulty: 1,
            },
            {
              id: "phe-nut-2",
              type: "mcq",
              prompt: "Which nutrient mainly builds and repairs muscle?",
              choices: ["Carbohydrate", "Protein", "Fat", "Water"],
              answer: "Protein",
              hints: ["Athletes eat it after training to recover.", "Found in chicken, beans, fish.", "Prot…"],
              explanation: "**Protein** provides the amino acids used to build and repair muscle tissue.",
              skill: "Nutrition",
              difficulty: 1,
            },
            {
              id: "phe-nut-3",
              type: "text",
              prompt: "What do we call the harmful loss of body water during exercise? (one word)",
              answer: "dehydration",
              acceptable: ["dehydration", "Dehydration"],
              hints: ["The opposite of being well-hydrated.", "Drinking water prevents it.", "De…"],
              explanation: "**Dehydration** is excessive water loss; it reduces performance and focus, so athletes drink regularly.",
              skill: "Health",
              difficulty: 2,
            },
            {
              id: "phe-nut-4",
              type: "mcq",
              prompt: "Which nutrient stores energy and helps protect the body's organs?",
              choices: ["Protein", "Carbohydrate", "Fat", "Water"],
              answer: "Fat",
              hints: [
                "It is the third macronutrient, alongside carbohydrate and protein.",
                "A layer of it cushions organs and keeps you warm.",
                "In small amounts it is essential — it starts with F.",
              ],
              explanation:
                "**Fat** stores energy densely and cushions and protects the organs. Some dietary fat is essential — the aim is the *right amount*, not none at all.",
              skill: "Nutrition",
              difficulty: 1,
            },
            {
              id: "phe-nut-5",
              type: "mcq",
              prompt: "Why do endurance athletes eat extra carbohydrate the day before a long race?",
              choices: [
                "To build muscle overnight",
                "To top up their energy (glycogen) stores",
                "To replace water lost in sweat",
                "To lower their heart rate",
              ],
              answer: "To top up their energy (glycogen) stores",
              hints: [
                "Carbohydrate is stored in the muscles ready to be used as fuel.",
                "The race will burn a lot of energy — where does that energy come from?",
                "'Carb-loading' fills up the body's energy stores before the effort.",
              ],
              explanation:
                "Carbohydrate is stored in muscles as **glycogen**, the fuel burned during long exercise. 'Carb-loading' tops up those stores so the athlete does not run out of energy mid-race.",
              skill: "Nutrition",
              difficulty: 2,
              misconception: "Thinking carbohydrate builds muscle — that is protein's job; carbohydrate provides energy.",
            },
            {
              id: "phe-nut-6",
              type: "text",
              prompt: "Which mineral in the diet helps red blood cells carry oxygen? (one word)",
              answer: "iron",
              acceptable: ["iron", "Iron"],
              hints: [
                "It is a micronutrient, needed only in small amounts.",
                "Found in red meat, spinach and beans.",
                "A shortage causes tiredness and is called anaemia — the mineral starts with I.",
              ],
              explanation:
                "**Iron** is part of the haemoglobin in red blood cells that carries oxygen. Too little iron means less oxygen reaches the muscles, which causes tiredness.",
              skill: "Health",
              difficulty: 2,
            },
            {
              id: "phe-nut-7",
              type: "mcq",
              prompt: "A footballer has a match at 3 pm. Evaluate the best pre-match eating plan.",
              choices: [
                "A carbohydrate-based meal about three hours before, then water up to kick-off",
                "A large fatty meal ten minutes before kick-off",
                "Nothing all day, to feel light",
                "Only a protein shake and no water",
              ],
              answer: "A carbohydrate-based meal about three hours before, then water up to kick-off",
              hints: [
                "The body needs fuel and fluid ready for kick-off, but not a full stomach.",
                "Carbohydrate is the main energy fuel; when should it be eaten to be digested in time?",
                "A big meal right before playing causes cramps; eating nothing leaves no fuel.",
              ],
              explanation:
                "A **carbohydrate meal a few hours before** gives time to digest and fills the energy stores, and sipping **water** up to kick-off keeps hydration topped up. A heavy meal moments before causes cramps, and eating nothing leaves no fuel for the muscles.",
              skill: "Nutrition",
              difficulty: 3,
              misconception: "Assuming eating right before, or not eating at all, is better than timing a meal sensibly.",
            },
            {
              id: "phe-nut-8",
              type: "mcq",
              prompt: "During a long training session on a hot day, which hydration plan is safest?",
              choices: [
                "Drink small amounts of water regularly before, during and after",
                "Only drink once you feel very thirsty",
                "Avoid drinking so you don't get cramps",
                "Drink two litres all in one go at the very end",
              ],
              answer: "Drink small amounts of water regularly before, during and after",
              hints: [
                "Thirst is a late warning — you are already dehydrating by the time you feel it.",
                "The body copes best with fluid little and often, not all at once.",
                "Match your drinking to the whole session, not just the end.",
              ],
              explanation:
                "Drinking **small amounts regularly** keeps you ahead of dehydration, because **thirst is a late signal**. Waiting until you are thirsty, or gulping a huge amount at the end, both leave you dehydrated during the effort.",
              skill: "Health",
              difficulty: 3,
              misconception: "Treating thirst as the right moment to start drinking, rather than a sign you are already behind.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 2 — BODY SYSTEMS IN ACTION
    // ------------------------------------------------------------------
    {
      id: "body-systems",
      title: "Body Systems in Action",
      description:
        "From the muscles that move you to the heart and lungs that fuel you — the biology of the body while it works.",
      color: "#06b6d4",
      band: "g6-8",
      lessons: [
        {
          id: "muscles-movement",
          title: "Muscles & movement",
          minutes: 24,
          objectives: [
            "Name the major muscle groups of the body",
            "Explain how antagonistic muscle pairs produce movement",
            "Identify the agonist and antagonist in a movement",
            "Describe the main types of synovial joint and the movements they allow",
            "Explain how bones, joints and muscles work as levers",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Major Muscle Groups",
              body:
                "Movement comes from **skeletal muscles** pulling on bones. The ones you will name most often are the **biceps** and **triceps** (upper arm), the **deltoids** (shoulders), the **pectorals** (chest), the **abdominals** (front of the trunk), the **quadriceps** and **hamstrings** (front and back of the thigh), the **gluteals** (hip), and the **gastrocnemius** (calf).\n\nMuscles attach to bone by tough cords called **tendons**. When a muscle contracts it shortens and *pulls* the bone it is attached to — a muscle can never push.",
            },
            {
              kind: "concept",
              title: "Antagonistic Pairs",
              body:
                "Because muscles can only pull, they are arranged in **antagonistic pairs** that pull in opposite directions. In any movement, the muscle doing the work is the **agonist** (or prime mover) and the one relaxing is the **antagonist**.\n\nWhen you bend your elbow, the **biceps** is the agonist and the **triceps** is the antagonist. To straighten the arm again the roles swap: the triceps pulls while the biceps relaxes.",
            },
            {
              kind: "example",
              title: "The Elbow in Action",
              body:
                "Picture lifting a schoolbag towards your shoulder. The **biceps contracts** (shortens) to bend the elbow, while the **triceps relaxes** to allow it. Lower the bag and it reverses — the triceps contracts, the biceps relaxes.\n\nThis is why you cannot train just one side of a joint and expect smooth movement: healthy joints need *both* muscles of the pair working well.",
            },
            {
              kind: "concept",
              title: "Joints: Where Movement Happens",
              body:
                "A **joint** is where two bones meet. The freely-moving ones are **synovial joints**. A **hinge joint** (elbow, knee) bends and straightens in one direction, like a door hinge. A **ball-and-socket joint** (shoulder, hip) lets the limb move in almost every direction and rotate.\n\nThe joint type sets the *range of movement* available — which is why you can circle your arm at the shoulder but only bend your knee back and forth.",
            },
            {
              kind: "realworld",
              title: "The Body as a System of Levers",
              body:
                "Every time you move, your body works as a **lever**: the **bones** are the rigid bars, the **joint** is the pivot (called the **fulcrum**), and the **muscle** provides the effort (the force).\n\nRising onto your toes for a calf raise is a clear example — the ball of the foot acts as the pivot while the calf muscle supplies the effort. Understanding levers helps coaches see *why* one technique is more powerful or efficient than another.",
            },
          ],
          vocabulary: [
            { term: "tendon", definition: "A tough cord that attaches a muscle to a bone." },
            { term: "antagonistic pair", definition: "Two muscles that pull in opposite directions, e.g. the biceps and triceps." },
            { term: "agonist", definition: "The muscle doing the main work in a movement; also called the prime mover." },
            { term: "antagonist", definition: "The muscle that relaxes to allow a movement while the agonist contracts." },
            { term: "hinge joint", definition: "A joint that bends and straightens in one direction, such as the elbow or knee." },
            { term: "ball-and-socket joint", definition: "A joint that allows movement in many directions and rotation, such as the shoulder or hip." },
          ],
          questions: [
            {
              id: "phe-mus-1",
              type: "mcq",
              prompt: "Which muscle contracts to straighten (extend) the arm at the elbow?",
              choices: ["Biceps", "Triceps", "Quadriceps", "Deltoid"],
              answer: "Triceps",
              hints: [
                "It is the partner of the biceps.",
                "The biceps bends the arm, so the opposite muscle straightens it.",
                "It sits on the back of the upper arm.",
              ],
              explanation:
                "The **triceps** contracts to straighten the arm, while the biceps relaxes. They are an antagonistic pair working in opposite directions.",
              skill: "Muscles & movement",
              difficulty: 1,
            },
            {
              id: "phe-mus-2",
              type: "mcq",
              prompt: "The biceps and triceps work as a pair, one pulling while the other relaxes. What is this kind of pair called?",
              choices: ["A synergist pair", "An antagonistic pair", "A fixed pair", "A reflex pair"],
              answer: "An antagonistic pair",
              hints: [
                "The two muscles pull in opposite directions.",
                "The word is related to 'antagonist' — an opponent.",
                "Antagon…",
              ],
              explanation:
                "Muscles that pull in opposite directions across a joint form an **antagonistic pair**. One (the agonist) contracts as the other (the antagonist) relaxes.",
              skill: "Muscles & movement",
              difficulty: 1,
            },
            {
              id: "phe-mus-3",
              type: "text",
              prompt: "Name the large muscle group at the front of the thigh. (one word)",
              answer: "quadriceps",
              acceptable: ["quadriceps", "Quadriceps", "quads", "quadricep"],
              hints: [
                "Its name comes from 'quad', meaning four.",
                "It straightens the knee when you kick a ball.",
                "It is the opposite muscle group to the hamstrings — the quad…",
              ],
              explanation:
                "The **quadriceps** ('quads') run down the front of the thigh and straighten the knee. The **hamstrings** at the back are their antagonistic partner.",
              skill: "Muscles & movement",
              difficulty: 1,
            },
            {
              id: "phe-mus-4",
              type: "mcq",
              prompt: "During the lifting (upward) phase of a biceps curl, which muscle is the agonist — the one doing the main work?",
              choices: ["Triceps", "Biceps", "Hamstrings", "Deltoid"],
              answer: "Biceps",
              hints: [
                "The agonist is the muscle that contracts to create the movement.",
                "Lifting the weight bends the elbow — which muscle bends it?",
                "Its partner, the triceps, is relaxing here.",
              ],
              explanation:
                "Curling the weight up bends the elbow, so the **biceps** contracts as the **agonist** (prime mover), while the triceps relaxes as the antagonist.",
              skill: "Muscles & movement",
              difficulty: 2,
              misconception: "Swapping the agonist and antagonist — the agonist is the muscle actually contracting to move the joint.",
            },
            {
              id: "phe-mus-5",
              type: "mcq",
              prompt: "Which type of joint is found at both the shoulder and the hip?",
              choices: ["Hinge joint", "Ball-and-socket joint", "Fixed joint", "Pivot joint"],
              answer: "Ball-and-socket joint",
              hints: [
                "These joints let the limb move in many directions and rotate.",
                "You can circle your whole arm at this joint.",
                "A rounded bone end sits inside a cup — a ball in a ___.",
              ],
              explanation:
                "The shoulder and hip are **ball-and-socket joints**: a rounded bone end sits in a cup-shaped socket, allowing movement in almost every direction plus rotation.",
              skill: "Joints & levers",
              difficulty: 2,
            },
            {
              id: "phe-mus-6",
              type: "text",
              prompt: "Which type of joint at the elbow and knee lets the limb bend in just one direction? (one word — the ___ joint)",
              answer: "hinge",
              acceptable: ["hinge", "Hinge", "hinge joint"],
              hints: [
                "It works like part of a door.",
                "It bends and straightens but cannot rotate.",
                "A door swings on a ___.",
              ],
              explanation:
                "The elbow and knee are **hinge joints** — they bend and straighten in one plane, like a door hinge, but cannot rotate.",
              skill: "Joints & levers",
              difficulty: 2,
            },
            {
              id: "phe-mus-7",
              type: "mcq",
              prompt: "Muscles can only pull, never push. So after your biceps has bent your arm, how does the arm straighten again?",
              choices: [
                "The triceps contracts and pulls the arm straight",
                "The biceps pushes the arm back out",
                "Gravity alone, with no muscle involved",
                "The bone straightens itself",
              ],
              answer: "The triceps contracts and pulls the arm straight",
              hints: [
                "Remember a muscle can only shorten and pull.",
                "If the biceps cannot push, another muscle must pull the other way.",
                "The biceps' antagonistic partner takes over.",
              ],
              explanation:
                "Because a muscle can only **pull**, the arm needs a second muscle pulling the other way. The **triceps contracts** to straighten the arm as the biceps relaxes — the whole reason muscles come in antagonistic pairs.",
              skill: "Muscles & movement",
              difficulty: 3,
              misconception: "Believing a single muscle can both bend and straighten a joint by pushing.",
            },
            {
              id: "phe-mus-8",
              type: "mcq",
              prompt: "A gymnast swings their arm in a full circle at the shoulder. Which joint type makes this huge range of movement possible, and why?",
              choices: [
                "A ball-and-socket joint, because the rounded bone end can rotate in many directions",
                "A hinge joint, because it bends in one direction only",
                "A fixed joint, because it does not move",
                "A pivot joint, because it only lets the head nod",
              ],
              answer: "A ball-and-socket joint, because the rounded bone end can rotate in many directions",
              hints: [
                "A full arm circle needs movement in every direction, not just back and forth.",
                "Match the joint to the range it allows: which joint rotates freely?",
                "The shoulder's rounded bone end sits in a socket.",
              ],
              explanation:
                "Only a **ball-and-socket joint** allows a full circle: the rounded head of the arm bone rotates inside its socket in every direction. A hinge joint could only bend and straighten in one plane, so it could never make that movement.",
              skill: "Joints & levers",
              difficulty: 3,
              misconception: "Assuming all joints allow the same movements, rather than matching joint type to its range.",
            },
          ],
        },
        {
          id: "heart-lungs-oxygen",
          title: "Heart, lungs & oxygen",
          minutes: 24,
          objectives: [
            "Describe how the heart and lungs deliver oxygen to the muscles",
            "Explain how heart rate and breathing change during exercise",
            "Estimate maximum heart rate and a training zone",
            "Explain what recovery rate reveals about fitness",
          ],
          sections: [
            {
              kind: "concept",
              title: "Delivering Oxygen",
              body:
                "Working muscles need **oxygen** to release energy from food. The **lungs** take oxygen from the air into the blood, and the **heart** pumps that oxygen-rich blood out through **arteries** to the muscles. **Veins** carry the used blood back.\n\nThe oxygen itself is carried by **red blood cells**. At the same time, the blood collects the waste gas **carbon dioxide** and returns it to the lungs to be breathed out.",
            },
            {
              kind: "concept",
              title: "What Changes During Exercise",
              body:
                "As soon as you start exercising, your muscles demand more oxygen and produce more carbon dioxide. Your body responds fast: **heart rate rises** so blood is pumped more often, and **breathing becomes deeper and faster** to take in more oxygen and remove more carbon dioxide.\n\nThe amount of blood pumped each minute — the **cardiac output** — goes up sharply, delivering fuel exactly where it is needed.",
            },
            {
              kind: "example",
              title: "Heart Rate Zones",
              body:
                "You can estimate your **maximum heart rate** with a simple rule: **220 minus your age**. So a 14-year-old has a maximum of about 206 beats per minute (bpm).\n\nTraining 'zones' are set as a percentage of that maximum. Steady **aerobic** exercise sits roughly at 60–80% of maximum — hard enough to improve fitness, but sustainable. Knowing your zones lets you *plan for performance* rather than just guessing how hard to push.",
            },
            {
              kind: "tip",
              title: "Recovery Rate: A Window into Fitness",
              body:
                "Your **recovery rate** is how quickly your heart rate drops back towards its resting level after exercise. A **fitter** person's heart is stronger and more efficient, so it recovers *faster*.\n\nFit people also tend to have a lower **resting heart rate**, because each beat pumps more blood. Tracking how fast you recover from the same exercise, week to week, is a simple way to measure improving fitness.",
            },
            {
              kind: "realworld",
              title: "Take Your Own Pulse",
              body:
                "You can feel your pulse at the wrist or the neck. Count the beats for 15 seconds and multiply by four to get beats per minute.\n\nMeasure it at rest, straight after exercise, and one minute later. Comparing those three numbers over a training block is exactly the kind of evidence you need when *reflecting on and improving performance*.",
            },
          ],
          vocabulary: [
            { term: "heart rate", definition: "The number of times the heart beats each minute (bpm)." },
            { term: "resting heart rate", definition: "Heart rate when completely at rest; lower values usually mean better fitness." },
            { term: "maximum heart rate", definition: "The fastest your heart can safely beat, estimated as 220 minus your age." },
            { term: "cardiac output", definition: "The volume of blood the heart pumps each minute." },
            { term: "aerobic exercise", definition: "Steady exercise that uses oxygen to release energy, such as jogging or cycling." },
            { term: "recovery rate", definition: "How quickly heart rate returns towards resting level after exercise." },
          ],
          questions: [
            {
              id: "phe-hlo-1",
              type: "mcq",
              prompt: "What happens to your heart rate when you start to exercise?",
              choices: ["It increases", "It decreases", "It stops", "It stays exactly the same"],
              answer: "It increases",
              hints: [
                "Working muscles suddenly need more oxygen.",
                "The heart must pump blood more often to keep up.",
                "You can feel it beating faster during a sprint.",
              ],
              explanation:
                "Heart rate **increases** during exercise so the heart pumps oxygen-rich blood to the muscles more often, matching their higher demand.",
              skill: "Cardiovascular system",
              difficulty: 1,
            },
            {
              id: "phe-hlo-2",
              type: "mcq",
              prompt: "Which part of the blood carries oxygen to the muscles?",
              choices: ["White blood cells", "Red blood cells", "Platelets", "Plasma only"],
              answer: "Red blood cells",
              hints: [
                "White blood cells fight infection instead.",
                "This part gives blood its red colour.",
                "Red cells + oxygen = …",
              ],
              explanation:
                "**Red blood cells** contain haemoglobin, which binds oxygen and carries it from the lungs to the muscles.",
              skill: "Cardiovascular system",
              difficulty: 1,
            },
            {
              id: "phe-hlo-3",
              type: "text",
              prompt: "Which waste gas do your lungs breathe out, faster during exercise? (two words)",
              answer: "carbon dioxide",
              acceptable: ["carbon dioxide", "Carbon dioxide", "CO2", "co2", "carbon-dioxide"],
              hints: [
                "It is the gas produced when muscles release energy.",
                "Plants take it in; we breathe it out.",
                "Its chemical symbol is CO₂ — carbon d…",
              ],
              explanation:
                "Muscles produce **carbon dioxide** as a waste gas. The blood carries it back to the lungs, where it is breathed out — faster during exercise because more is produced.",
              skill: "Cardiovascular system",
              difficulty: 1,
            },
            {
              id: "phe-hlo-4",
              type: "numeric",
              prompt: "Estimate the maximum heart rate of a 15-year-old using the rule '220 minus age'. Give your answer in beats per minute.",
              answer: "205",
              hints: [
                "Start with the number 220.",
                "Subtract the person's age from it.",
                "220 − 15 = ?",
              ],
              explanation:
                "Using **220 − age**: 220 − 15 = **205 bpm**. This is only an estimate, but it is a handy way to set training zones.",
              skill: "Heart rate & recovery",
              difficulty: 2,
            },
            {
              id: "phe-hlo-5",
              type: "mcq",
              prompt: "Two people stop running at the same time. Whose heart rate returns to its resting level faster?",
              choices: ["The fitter person", "The less fit person", "They are always identical", "The taller person"],
              answer: "The fitter person",
              hints: [
                "This is about recovery rate.",
                "A fitter heart is stronger and more efficient.",
                "A stronger heart settles back down more quickly.",
              ],
              explanation:
                "The **fitter person** recovers faster. Their stronger, more efficient heart returns to its resting rate more quickly — a fast recovery rate is a sign of good fitness.",
              skill: "Heart rate & recovery",
              difficulty: 2,
              misconception: "Assuming a fitter person has a higher heart rate; in fact they recover faster and rest lower.",
            },
            {
              id: "phe-hlo-6",
              type: "mcq",
              prompt: "Why does your breathing become deeper and faster during hard exercise?",
              choices: [
                "To take in more oxygen and remove more carbon dioxide",
                "To cool the blood down",
                "To digest food more quickly",
                "To lower the heart rate",
              ],
              answer: "To take in more oxygen and remove more carbon dioxide",
              hints: [
                "Muscles need more of one gas and produce more of another.",
                "Breathing controls the exchange of oxygen and carbon dioxide.",
                "More oxygen in, more waste gas out.",
              ],
              explanation:
                "Deeper, faster breathing lets the lungs **take in more oxygen** for the muscles and **remove more carbon dioxide** waste, keeping up with the body's raised demand.",
              skill: "Cardiovascular system",
              difficulty: 2,
            },
            {
              id: "phe-hlo-7",
              type: "numeric",
              prompt: "A runner's maximum heart rate is 200 bpm. The bottom of their aerobic training zone is 70% of maximum. What heart rate (bpm) is that?",
              answer: "140",
              hints: [
                "You need 70% of 200.",
                "70% means 0.70 — multiply it by the maximum.",
                "0.70 × 200 = ?",
              ],
              explanation:
                "70% of the maximum is 0.70 × 200 = **140 bpm**. Training at or above this keeps the runner in the aerobic zone that builds cardiovascular fitness.",
              skill: "Heart rate & recovery",
              difficulty: 3,
            },
            {
              id: "phe-hlo-8",
              type: "mcq",
              prompt: "After the same sprint, Ravi's heart rate returns to resting in 1 minute and Sam's takes 4 minutes. Evaluate what this suggests.",
              choices: [
                "Ravi is likely fitter, because a faster recovery rate shows a stronger, more efficient heart",
                "Sam is fitter, because a slower recovery is better",
                "It tells us nothing about their fitness",
                "Ravi must simply be older than Sam",
              ],
              answer: "Ravi is likely fitter, because a faster recovery rate shows a stronger, more efficient heart",
              hints: [
                "Think about what recovery rate measures.",
                "A quicker return to resting is the sign of a stronger heart.",
                "Faster recovery = fitter, not slower.",
              ],
              explanation:
                "A **faster recovery rate** points to better fitness, so **Ravi is likely fitter**: his heart returns to rest quickly because it is strong and efficient. A slow recovery like Sam's suggests the heart is working harder to cope.",
              skill: "Heart rate & recovery",
              difficulty: 3,
              misconception: "Reading a slower recovery as a good sign; the opposite is true.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 3 — SKILLS & STRATEGY
    // ------------------------------------------------------------------
    {
      id: "skills-strategy",
      title: "Skills & Strategy",
      description:
        "How the brain learns movement, and how smart, structured training turns effort into real improvement.",
      color: "#f59e0b",
      band: "g6-8",
      lessons: [
        {
          id: "learning-a-skill",
          title: "Learning a skill",
          minutes: 24,
          objectives: [
            "Classify skills as open or closed",
            "Distinguish between different types of practice",
            "Explain the role of feedback in learning a skill",
            "Distinguish intrinsic from extrinsic feedback",
            "Choose suitable practice and feedback for a beginner",
          ],
          sections: [
            {
              kind: "concept",
              title: "Open and Closed Skills",
              body:
                "Skills sit on a scale from **closed** to **open**. A **closed skill** is performed in a stable, predictable environment and is usually self-paced — a basketball free throw, a gymnastics vault, a tennis serve. The performer can repeat exactly the same movement each time.\n\nAn **open skill** happens in a changing, unpredictable environment, so the performer must constantly adapt — passing to a moving team-mate, dribbling past defenders, returning a serve. The situation, not the performer, controls the timing.",
            },
            {
              kind: "concept",
              title: "Types of Practice",
              body:
                "**Massed practice** means repeating a skill continuously with little or no rest — good for simple, closed skills and for fit, experienced performers. **Distributed practice** spreads attempts out with rest breaks in between, which suits beginners and complex or tiring skills.\n\nPerformers also choose **whole practice** (rehearsing the whole movement together) or **part practice** (breaking a tricky skill into sections, mastering each, then joining them up).",
            },
            {
              kind: "concept",
              title: "Feedback",
              body:
                "**Feedback** is information about how a performance went. **Intrinsic feedback** comes from inside — the feel of your own muscles, balance and movement telling you whether it 'felt right'. **Extrinsic feedback** comes from outside — a coach's words, a team-mate, or watching a video.\n\nBeginners rely heavily on **extrinsic** feedback because their internal 'feel' for the skill has not developed yet. Experts can trust their intrinsic feedback far more.",
            },
            {
              kind: "tip",
              title: "Teaching a Beginner",
              body:
                "Beginners learn best with **clear demonstrations**, plenty of **positive, specific feedback**, and skills broken into manageable parts. Too much information at once overwhelms them.\n\nKeep early feedback encouraging — 'great, your elbow was high that time' works far better than a long list of faults. Confidence is part of learning.",
            },
            {
              kind: "example",
              title: "Learning the Tennis Serve",
              body:
                "The tennis serve is a **closed** skill, so it can be grooved by repetition. A coach might teach it with **part practice** — first the ball toss, then the racket swing, then joining them — and give **extrinsic** feedback after each attempt.\n\nAs the player improves, they start to *feel* a good serve (intrinsic feedback) and need the coach less. That shift is a sign real learning has happened.",
            },
          ],
          vocabulary: [
            { term: "closed skill", definition: "A skill done in a stable, predictable environment and usually self-paced, e.g. a free throw." },
            { term: "open skill", definition: "A skill done in a changing, unpredictable environment that forces the performer to adapt." },
            { term: "massed practice", definition: "Practising a skill continuously with little or no rest." },
            { term: "distributed practice", definition: "Practising with rest breaks between attempts; better for beginners and complex skills." },
            { term: "intrinsic feedback", definition: "Information from your own senses about how a movement felt." },
            { term: "extrinsic feedback", definition: "Information from outside, such as a coach's comments or a video." },
          ],
          questions: [
            {
              id: "phe-skl-1",
              type: "mcq",
              prompt: "A basketball free throw is always taken from the same spot in a quiet, unchanging setting. What type of skill is it?",
              choices: ["An open skill", "A closed skill", "A reflex skill", "A power skill"],
              answer: "A closed skill",
              hints: [
                "The environment does not change between attempts.",
                "The performer, not the situation, controls the timing.",
                "A stable, self-paced skill is a ___ skill.",
              ],
              explanation:
                "A free throw is a **closed skill**: the environment is stable and predictable and the shooter sets their own pace, so the same movement can be repeated each time.",
              skill: "Skill classification",
              difficulty: 1,
            },
            {
              id: "phe-skl-2",
              type: "mcq",
              prompt: "Feeling from your own muscles and balance that a movement 'felt right' is which kind of feedback?",
              choices: ["Extrinsic feedback", "Intrinsic feedback", "Negative feedback", "Delayed feedback"],
              answer: "Intrinsic feedback",
              hints: [
                "It comes from inside your own body, not from another person.",
                "'Intrinsic' means coming from within.",
                "Intr…",
              ],
              explanation:
                "Information from your own senses — the feel of the movement — is **intrinsic feedback**. Feedback from a coach or video would be *extrinsic*.",
              skill: "Practice & feedback",
              difficulty: 1,
            },
            {
              id: "phe-skl-3",
              type: "text",
              prompt: "A skill performed in a changing, unpredictable environment — like passing in a game — is called a(n) ___ skill. (one word)",
              answer: "open",
              acceptable: ["open", "Open", "open skill", "open skills"],
              hints: [
                "It is the opposite of a closed skill.",
                "The environment is not fixed, so the performer must adapt.",
                "Think 'out in the open', reacting to what happens.",
              ],
              explanation:
                "It is an **open** skill — the changing environment means the performer must constantly read the situation and adapt.",
              skill: "Skill classification",
              difficulty: 1,
            },
            {
              id: "phe-skl-4",
              type: "mcq",
              prompt: "A nervous beginner is learning a difficult new routine. Which type of practice usually helps most?",
              choices: [
                "Distributed practice, with rest breaks between attempts",
                "Massed practice with no breaks at all",
                "No practice, just watching others",
                "Only competing in matches",
              ],
              answer: "Distributed practice, with rest breaks between attempts",
              hints: [
                "Beginners tire quickly, physically and mentally.",
                "Rest breaks let them absorb feedback and stay focused.",
                "Spread-out practice is called ___ practice.",
              ],
              explanation:
                "**Distributed practice** — attempts with rest breaks — suits beginners and complex skills, giving time to recover and take in feedback. Non-stop massed practice would tire and overwhelm a beginner.",
              skill: "Practice & feedback",
              difficulty: 2,
              misconception: "Assuming more continuous practice is always better; beginners benefit from spacing it out.",
            },
            {
              id: "phe-skl-5",
              type: "mcq",
              prompt: "Which of these is an **open** skill?",
              choices: ["A gymnastics vault", "A dart throw", "Dribbling past moving defenders", "A tennis serve"],
              answer: "Dribbling past moving defenders",
              hints: [
                "Look for the one where the environment keeps changing.",
                "Three of these are stable and self-paced.",
                "Moving defenders make the situation unpredictable.",
              ],
              explanation:
                "**Dribbling past moving defenders** is an open skill — the defenders' movements are unpredictable, so the player must adapt. The vault, dart throw and serve are all closed, self-paced skills.",
              skill: "Skill classification",
              difficulty: 2,
            },
            {
              id: "phe-skl-6",
              type: "mcq",
              prompt: "A coach tells a swimmer to lift their elbow higher on each stroke. This is an example of…",
              choices: ["Intrinsic feedback", "Extrinsic feedback", "Massed practice", "A closed skill"],
              answer: "Extrinsic feedback",
              hints: [
                "The information comes from another person, not the swimmer's own senses.",
                "'Extrinsic' means from outside.",
                "A coach's comment is ___ feedback.",
              ],
              explanation:
                "A coach's comment is **extrinsic feedback** — information from an outside source. It is especially useful for beginners who cannot yet feel the fault themselves.",
              skill: "Practice & feedback",
              difficulty: 2,
            },
            {
              id: "phe-skl-7",
              type: "mcq",
              prompt: "A coach is teaching a scared beginner a forward roll. Evaluate the best approach.",
              choices: [
                "Break it into parts, give clear demonstrations, and lots of positive, specific feedback",
                "Make them perform the whole roll at full speed straight away",
                "Give no feedback and let them work it out alone",
                "Only point out everything they do wrong",
              ],
              answer: "Break it into parts, give clear demonstrations, and lots of positive, specific feedback",
              hints: [
                "Think about what a nervous beginner needs to feel safe and improve.",
                "Beginners rely on extrinsic feedback and cannot absorb too much at once.",
                "Combine part practice, demonstration and encouragement.",
              ],
              explanation:
                "A beginner learns best with the skill **broken into parts**, **clear demonstrations**, and **positive, specific extrinsic feedback**. Full-speed attempts, no feedback, or only criticism would raise fear and slow learning.",
              skill: "Practice & feedback",
              difficulty: 3,
              misconception: "Thinking beginners improve fastest by attempting everything at once with no support.",
            },
            {
              id: "phe-skl-8",
              type: "mcq",
              prompt: "During a match a rugby player makes a tackle while the situation around them changes constantly. Classify this skill and justify your choice.",
              choices: [
                "An open skill, because the environment is unpredictable and the player must adapt",
                "A closed skill, because tackling always looks the same",
                "A closed skill, because it happens outdoors",
                "Neither open nor closed",
              ],
              answer: "An open skill, because the environment is unpredictable and the player must adapt",
              hints: [
                "Ask whether the environment is stable or changing.",
                "The ball carrier and other players move unpredictably.",
                "Adapting to a changing situation points to one type.",
              ],
              explanation:
                "A match tackle is an **open skill**: the ball carrier's movements and the play around them are unpredictable, so the tackler must constantly read and adapt. Where it happens does not decide the classification — the *predictability of the environment* does.",
              skill: "Skill classification",
              difficulty: 3,
              misconception: "Judging open vs closed by the setting (indoors/outdoors) rather than by how predictable the environment is.",
            },
          ],
        },
        {
          id: "training-principles",
          title: "Training principles",
          minutes: 24,
          objectives: [
            "State what each letter of FITT stands for",
            "Explain progressive overload and why it is needed",
            "Apply the principle of specificity to a sport",
            "Explain why rest and recovery are part of training",
            "Describe reversibility",
          ],
          sections: [
            {
              kind: "concept",
              title: "The FITT Principle",
              body:
                "**FITT** is a checklist for building or adjusting any training programme. **F**requency — how *often* you train. **I**ntensity — how *hard*. **T**ime — how *long* each session lasts. **T**ype — what *kind* of exercise you do.\n\nChange any one of the four to make training easier or harder. A coach who wants a runner to improve might raise the frequency (train more days) or the intensity (run faster).",
            },
            {
              kind: "concept",
              title: "Progressive Overload",
              body:
                "The body only improves when it is asked to do a little **more** than it is used to — this is **overload**. But the increase must be *gradual*, which is why we call it **progressive overload**.\n\nPush too hard too soon and you risk injury and exhaustion; never push at all and the body has no reason to adapt. Small, steady increases each week are the safe, effective path.",
            },
            {
              kind: "concept",
              title: "Specificity",
              body:
                "**Specificity** means training should match the demands of your sport or goal. A swimmer improves most by swimming; a sprinter trains explosive speed rather than long slow runs.\n\nThe body adapts to *exactly* what you ask of it, so choosing exercises that mirror your activity is the fastest route to relevant improvement.",
            },
            {
              kind: "tip",
              title: "Rest and Recovery Are Training",
              body:
                "It feels backwards, but the body actually gets **fitter during rest**, not during the workout. Exercise creates the stimulus; the repair and adaptation happen afterwards while you recover and sleep.\n\nToo little rest leads to **overtraining** — tiredness, poorer performance and a higher injury risk. Rest days are not laziness; they are when the improvement is built.",
            },
            {
              kind: "realworld",
              title: "Use It or Lose It",
              body:
                "**Reversibility** is the flip side of overload: stop training and fitness gradually fades. After a few weeks off — through illness or injury — muscles weaken and endurance drops.\n\nThe good news is that fitness returns with training, though it takes time. This is why athletes keep ticking over even in the off-season rather than stopping completely.",
            },
          ],
          vocabulary: [
            { term: "FITT principle", definition: "A framework for planning training: Frequency, Intensity, Time and Type." },
            { term: "frequency", definition: "How often you train in the FITT principle." },
            { term: "intensity", definition: "How hard you train in the FITT principle." },
            { term: "progressive overload", definition: "Gradually increasing training demands so the body keeps adapting." },
            { term: "specificity", definition: "Matching training to the demands of your sport or goal." },
            { term: "reversibility", definition: "The loss of fitness that happens when training stops — 'use it or lose it'." },
          ],
          questions: [
            {
              id: "phe-fitt-1",
              type: "mcq",
              prompt: "In the FITT principle, what does the letter **I** stand for?",
              choices: ["Interval", "Intensity", "Injury", "Improvement"],
              answer: "Intensity",
              hints: [
                "It describes how hard you train.",
                "Running faster or lifting heavier changes this.",
                "Intens…",
              ],
              explanation:
                "The **I** in FITT is **Intensity** — how hard the training is. The others are Frequency, Time and Type.",
              skill: "FITT principle",
              difficulty: 1,
            },
            {
              id: "phe-fitt-2",
              type: "mcq",
              prompt: "Gradually making training a little harder over time so the body keeps adapting is called…",
              choices: ["Reversibility", "Progressive overload", "Specificity", "Recovery"],
              answer: "Progressive overload",
              hints: [
                "'Overload' means doing a bit more than you are used to.",
                "'Progressive' means it happens gradually.",
                "Progressive ___.",
              ],
              explanation:
                "Steadily increasing the demand on the body is **progressive overload**, the driver of nearly all fitness improvement.",
              skill: "Training principles",
              difficulty: 1,
            },
            {
              id: "phe-fitt-3",
              type: "text",
              prompt: "In FITT, the first T stands for the amount of ___ you train for — how long each session lasts. (one word)",
              answer: "time",
              acceptable: ["time", "Time"],
              hints: [
                "It is measured in minutes or hours.",
                "How long each session lasts.",
                "The word starts with T and means duration.",
              ],
              explanation:
                "The first **T** in FITT is **Time** — how long each training session lasts. The second T is Type.",
              skill: "FITT principle",
              difficulty: 1,
            },
            {
              id: "phe-fitt-4",
              type: "mcq",
              prompt: "A competitive swimmer wants to improve their racing. Which training best follows the principle of **specificity**?",
              choices: [
                "Mostly swimming sets in the pool",
                "Only long-distance cycling",
                "Only weightlifting in the gym",
                "Only stretching sessions",
              ],
              answer: "Mostly swimming sets in the pool",
              hints: [
                "Specificity means matching training to the actual sport.",
                "Which activity most closely resembles racing in a pool?",
                "The body adapts to exactly what you practise.",
              ],
              explanation:
                "Specificity means training should **match the sport**, so a swimmer improves most by **swimming**. Cycling, weights and stretching can support fitness, but they do not train the specific demands of racing in water.",
              skill: "Training principles",
              difficulty: 2,
              misconception: "Believing any hard exercise transfers equally to every sport.",
            },
            {
              id: "phe-fitt-5",
              type: "mcq",
              prompt: "Which change would **increase the intensity** of a run?",
              choices: [
                "Running at a faster pace",
                "Running on a different day of the week",
                "Wearing a different-coloured shirt",
                "Running the same route more slowly",
              ],
              answer: "Running at a faster pace",
              hints: [
                "Intensity is about how hard the exercise is.",
                "Which option makes the body work harder?",
                "Faster pace = more effort.",
              ],
              explanation:
                "**Running faster** raises the **intensity** — the body has to work harder. Changing the day alters frequency, and running slower actually lowers intensity.",
              skill: "FITT principle",
              difficulty: 2,
            },
            {
              id: "phe-fitt-6",
              type: "mcq",
              prompt: "Why do good training programmes include rest days?",
              choices: [
                "Because the body repairs and adapts during rest",
                "Because rest makes you unfit",
                "To waste time between sessions",
                "Because muscles only grow while you exercise",
              ],
              answer: "Because the body repairs and adapts during rest",
              hints: [
                "Improvement does not happen during the workout itself.",
                "Exercise is the stimulus; the adaptation comes later.",
                "Repair and growth happen while you recover.",
              ],
              explanation:
                "The body gets fitter **during rest**, when it repairs and adapts to the training stimulus. Skipping rest leads to overtraining and raises injury risk.",
              skill: "Training principles",
              difficulty: 2,
              misconception: "Believing adaptation happens during the exercise itself rather than during recovery.",
            },
            {
              id: "phe-fitt-7",
              type: "mcq",
              prompt: "A runner has stopped improving. Evaluate the best way to apply progressive overload.",
              choices: [
                "Increase distance or pace by a small amount each week",
                "Double the training load overnight",
                "Stop training completely for a month",
                "Keep everything exactly the same forever",
              ],
              answer: "Increase distance or pace by a small amount each week",
              hints: [
                "Overload must be applied gradually to be safe.",
                "Too big a jump risks injury; no change means no progress.",
                "Small, steady increases are the key.",
              ],
              explanation:
                "Progressive overload works through **small, steady increases** — a little more distance or pace each week. Doubling the load overnight invites injury, while keeping everything the same removes the stimulus to adapt.",
              skill: "Training principles",
              difficulty: 3,
              misconception: "Thinking overload means large, sudden increases rather than gradual ones.",
            },
            {
              id: "phe-fitt-8",
              type: "mcq",
              prompt: "An athlete is injured and cannot train for six weeks, and finds their fitness has clearly dropped. Which training principle explains this?",
              choices: ["Reversibility", "Specificity", "The FITT principle", "Progressive overload"],
              answer: "Reversibility",
              hints: [
                "This principle is the opposite of overload.",
                "It is sometimes summed up as 'use it or lose it'.",
                "Fitness reverses when training stops — the word starts with R.",
              ],
              explanation:
                "**Reversibility** explains the loss: when training stops, the body loses the fitness it had gained — 'use it or lose it'. The good news is that it returns once training resumes.",
              skill: "Training principles",
              difficulty: 3,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 4 — WELLBEING
    // ------------------------------------------------------------------
    {
      id: "wellbeing",
      title: "Wellbeing",
      description:
        "Looking after the whole athlete — a calm, focused mind, good sleep, and the habits that keep you injury-free.",
      color: "#8b5cf6",
      band: "g6-8",
      lessons: [
        {
          id: "mind-stress",
          title: "Mind & stress",
          minutes: 22,
          objectives: [
            "Describe the body's stress ('fight-or-flight') response",
            "Explain how exercise affects mood and stress",
            "Explain how arousal can help or harm performance",
            "Use simple mental strategies to manage performance nerves",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Stress Response",
              body:
                "When you face a challenge — a big match, a test, a threat — your body launches the **fight-or-flight response**. The hormone **adrenaline** floods the system, heart rate and breathing speed up, and the muscles ready themselves for action.\n\nThis response is useful in short bursts: it sharpens focus and prepares the body to perform. It only becomes a problem when it is triggered too strongly or for too long.",
            },
            {
              kind: "concept",
              title: "Exercise and Mood",
              body:
                "Exercise is one of the most reliable ways to feel better. Physical activity releases **endorphins**, the body's natural feel-good chemicals, which lift mood and reduce feelings of stress.\n\nRegular activity also improves **sleep** and self-confidence, and gives the mind a break from worries. This is why 'go for a walk or a run' is genuine advice for a stressful day, not just a cliché.",
            },
            {
              kind: "concept",
              title: "Arousal and Performance",
              body:
                "**Arousal** is how psyched-up or alert you feel. A *little* arousal is helpful — it raises alertness and gets the body ready. But **too much** arousal tips into anxiety, and performance usually drops: muscles tense, attention narrows, and simple skills go wrong.\n\nThe skill is finding your best level: alert and ready, but not overwhelmed. Different tasks need different amounts — a powerlifter wants high arousal, a golfer putting wants calm.",
            },
            {
              kind: "tip",
              title: "Mental Strategies",
              body:
                "You can steady your nerves with simple techniques. **Slow, deep breathing** lowers heart rate and calms the body. **Positive self-talk** ('I've trained for this') replaces unhelpful thoughts. **Visualisation** — picturing yourself performing well — rehearses success in the mind.\n\nMany athletes also use a **pre-performance routine**, the same familiar steps every time, to feel in control before they start.",
            },
            {
              kind: "realworld",
              title: "The Penalty Taker",
              body:
                "Watch a footballer before a penalty. The nerves are real — adrenaline is pumping — but the best takers use a fixed **routine**: place the ball, step back, breathe, picture the shot, then strike.\n\nThat routine is not superstition. It channels the arousal into focus and keeps the mind from spiralling, turning pressure into performance.",
            },
          ],
          vocabulary: [
            { term: "stress", definition: "The body and mind's reaction to a demand or challenge." },
            { term: "fight-or-flight response", definition: "The body's automatic reaction to a threat, preparing it for action." },
            { term: "adrenaline", definition: "A hormone released during stress that speeds up heart rate and breathing." },
            { term: "endorphins", definition: "Natural feel-good chemicals released during exercise that lift mood." },
            { term: "arousal", definition: "How alert or psyched-up a performer feels; some helps, too much harms." },
            { term: "visualisation", definition: "A mental strategy of picturing yourself performing a skill successfully." },
          ],
          questions: [
            {
              id: "phe-mnd-1",
              type: "mcq",
              prompt: "Which hormone floods the body during the stress ('fight-or-flight') response?",
              choices: ["Insulin", "Adrenaline", "Iron", "Calcium"],
              answer: "Adrenaline",
              hints: [
                "It makes your heart pound before a big moment.",
                "It prepares the body for sudden action.",
                "Adren…",
              ],
              explanation:
                "**Adrenaline** is the stress hormone. It speeds up heart rate and breathing and readies the muscles for action.",
              skill: "Stress & the body",
              difficulty: 1,
            },
            {
              id: "phe-mnd-2",
              type: "mcq",
              prompt: "Exercise can lift your mood partly because it releases feel-good chemicals called…",
              choices: ["Endorphins", "Toxins", "Minerals", "Antibodies"],
              answer: "Endorphins",
              hints: [
                "They are the body's natural mood-boosters.",
                "People talk about a 'runner's high' from these.",
                "Endor…",
              ],
              explanation:
                "Exercise releases **endorphins**, natural chemicals that lift mood and reduce stress — a key reason activity helps mental wellbeing.",
              skill: "Stress & the body",
              difficulty: 1,
            },
            {
              id: "phe-mnd-3",
              type: "text",
              prompt: "The body's automatic stress reaction is called the '___-or-flight' response. (one word)",
              answer: "fight",
              acceptable: ["fight", "Fight"],
              hints: [
                "It is paired with 'flight' (running away).",
                "The other option is to stand and battle the threat.",
                "___ or flight.",
              ],
              explanation:
                "It is the **fight**-or-flight response: the body prepares either to confront a threat or to flee from it.",
              skill: "Stress & the body",
              difficulty: 1,
            },
            {
              id: "phe-mnd-4",
              type: "mcq",
              prompt: "Which is a helpful mental strategy for calming nerves before a big performance?",
              choices: [
                "Slow, deep breathing",
                "Holding your breath as long as possible",
                "Staying up all night worrying",
                "Skipping your usual warm-up",
              ],
              answer: "Slow, deep breathing",
              hints: [
                "Think about what physically calms the body down.",
                "It lowers heart rate and eases tension.",
                "Slow, deep ___.",
              ],
              explanation:
                "**Slow, deep breathing** lowers heart rate and relaxes the body, steadying nerves. The other options raise stress or leave you unprepared.",
              skill: "Mental strategies",
              difficulty: 2,
              misconception: "Assuming nerves can only be endured, rather than managed with a technique.",
            },
            {
              id: "phe-mnd-5",
              type: "mcq",
              prompt: "How does too much anxiety usually affect performance?",
              choices: [
                "It usually harms performance",
                "It always improves performance",
                "It has no effect at all",
                "It makes muscles permanently stronger",
              ],
              answer: "It usually harms performance",
              hints: [
                "A little arousal helps, but there is a tipping point.",
                "Think about tense muscles and a racing mind.",
                "Beyond the right level, performance drops.",
              ],
              explanation:
                "Beyond the right level, **too much arousal harms performance** — muscles tense, focus narrows and skills break down. A *little* arousal, though, is helpful.",
              skill: "Mental strategies",
              difficulty: 2,
            },
            {
              id: "phe-mnd-6",
              type: "mcq",
              prompt: "An athlete pictures themselves making the perfect shot before they take it. This mental strategy is called…",
              choices: ["Visualisation (imagery)", "Massed practice", "Dehydration", "Cooling down"],
              answer: "Visualisation (imagery)",
              hints: [
                "It happens entirely in the mind.",
                "You imagine, or 'see', a successful performance.",
                "Visual…",
              ],
              explanation:
                "Mentally rehearsing a successful performance is **visualisation** (or imagery). It builds confidence and prepares the mind before the body moves.",
              skill: "Mental strategies",
              difficulty: 2,
            },
            {
              id: "phe-mnd-7",
              type: "mcq",
              prompt: "A student feels very nervous before a performance assessment. Evaluate the best combination of strategies.",
              choices: [
                "Deep breathing, positive self-talk and a familiar pre-performance routine",
                "Panicking and telling themselves they will fail",
                "Drinking lots of caffeine and skipping sleep the night before",
                "Doing nothing and hoping the nerves simply vanish",
              ],
              answer: "Deep breathing, positive self-talk and a familiar pre-performance routine",
              hints: [
                "Combine techniques that calm the body and steady the mind.",
                "Which options actually reduce arousal and build confidence?",
                "Caffeine and negative thoughts raise arousal, not lower it.",
              ],
              explanation:
                "The strongest plan combines **deep breathing** (calms the body), **positive self-talk** (steadies the mind) and a **familiar routine** (restores a sense of control). Panicking, caffeine and skipped sleep all push arousal *higher*.",
              skill: "Mental strategies",
              difficulty: 3,
            },
            {
              id: "phe-mnd-8",
              type: "mcq",
              prompt: "Explain why a small amount of nerves before a race can actually help.",
              choices: [
                "A little arousal raises alertness and gets the body ready to perform",
                "Nerves always ruin every performance",
                "Nerves stop the heart from beating",
                "Nerves have no physical effect on the body",
              ],
              answer: "A little arousal raises alertness and gets the body ready to perform",
              hints: [
                "Remember that some arousal is useful.",
                "Adrenaline sharpens focus and readies the muscles.",
                "The problem is only *too much* arousal.",
              ],
              explanation:
                "A **small amount of arousal is helpful**: adrenaline sharpens alertness and primes the muscles, so the athlete is ready to react. Only *excessive* nerves harm performance.",
              skill: "Stress & the body",
              difficulty: 3,
              misconception: "Believing all nerves are bad, rather than recognising that a moderate level aids performance.",
            },
          ],
        },
        {
          id: "sleep-recovery-injury",
          title: "Sleep, recovery & injury prevention",
          minutes: 22,
          objectives: [
            "Explain why sleep is essential for athletes",
            "Apply the RICE procedure to a minor injury",
            "Distinguish safe stretching from risky practice",
            "Distinguish acute from overuse injuries",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why Sleep Matters",
              body:
                "Sleep is when the body does most of its **repair and growth**. During deep sleep the body releases growth hormone that rebuilds muscle, and the brain consolidates the skills practised that day.\n\nToo little sleep slows recovery, worsens mood, and dulls **reaction time** and concentration — dangerous in fast sports. Teenagers need roughly **8–10 hours** a night, more than adults, because they are still growing.",
            },
            {
              kind: "concept",
              title: "RICE for Minor Injuries",
              body:
                "For a minor soft-tissue injury such as a sprained ankle, the first-aid routine is **RICE**: **R**est (stop and protect it), **I**ce (a cold pack wrapped in cloth to reduce swelling and pain), **C**ompression (a gentle bandage to limit swelling), and **E**levation (raise the injured part above heart level).\n\nRICE reduces swelling and speeds early recovery. A serious or very painful injury always needs proper medical help.",
            },
            {
              kind: "concept",
              title: "Acute and Overuse Injuries",
              body:
                "An **acute injury** happens suddenly — a twisted ankle, a pulled muscle, a fracture from a fall. You usually know the exact moment it occurred.\n\nAn **overuse injury** builds up gradually from repeating the same movement too much without enough rest — shin splints in a runner, or a sore tennis elbow. These are often caused by ignoring rest or increasing training too quickly.",
            },
            {
              kind: "tip",
              title: "Stretch Safely",
              body:
                "Stretching helps flexibility, but only when done well. **Warm up first** — never force a deep stretch into cold muscles, which strain easily. Hold a **static stretch** gently and steadily; avoid **bouncing** into a stretch, which can tear muscle.\n\nAnd never stretch into sharp pain. A stretch should feel like mild tension, not agony — pain is the body's signal to stop.",
            },
            {
              kind: "realworld",
              title: "First Response to a Twisted Ankle",
              body:
                "A player rolls their ankle in training. The old idea of 'run it off' is wrong and can make things worse. Instead: stop, sit them down, apply **RICE**, and watch how the injury responds.\n\nIf it is very swollen, misshapen or too painful to bear weight, it needs medical assessment. Acting calmly and correctly in the first minutes protects the athlete's recovery.",
            },
          ],
          vocabulary: [
            { term: "RICE", definition: "First aid for minor injuries: Rest, Ice, Compression, Elevation." },
            { term: "sprain", definition: "An injury where a ligament (joining bone to bone) is overstretched or torn." },
            { term: "strain", definition: "An injury where a muscle or tendon is overstretched or torn." },
            { term: "static stretching", definition: "Holding a stretch still and steadily, rather than bouncing into it." },
            { term: "acute injury", definition: "An injury that happens suddenly, such as a twisted ankle or fracture." },
            { term: "overuse injury", definition: "An injury that builds up gradually from repeated movement without enough rest." },
          ],
          questions: [
            {
              id: "phe-slp-1",
              type: "mcq",
              prompt: "In the RICE first-aid procedure, what does the **R** stand for?",
              choices: ["Run", "Rest", "Repeat", "Rotate"],
              answer: "Rest",
              hints: [
                "It is the opposite of carrying on playing.",
                "Stop and protect the injured part.",
                "R = R___.",
              ],
              explanation:
                "The **R** in RICE is **Rest** — stop and protect the injury so it is not made worse.",
              skill: "Injury prevention",
              difficulty: 1,
            },
            {
              id: "phe-slp-2",
              type: "mcq",
              prompt: "When does most muscle repair and growth take place?",
              choices: ["During sleep", "During the warm-up", "During the match itself", "While sitting exams"],
              answer: "During sleep",
              hints: [
                "It is not during the exercise itself.",
                "The body releases growth hormone at this time.",
                "You do it for 8–10 hours a night.",
              ],
              explanation:
                "Most repair and growth happens **during sleep**, when the body releases growth hormone and rebuilds tissue worked during the day.",
              skill: "Sleep & recovery",
              difficulty: 1,
            },
            {
              id: "phe-slp-3",
              type: "text",
              prompt: "In RICE, the **C** stands for gently wrapping the injury with a bandage. What word is it? (one word)",
              answer: "compression",
              acceptable: ["compression", "Compression", "compress"],
              hints: [
                "A snug (not tight) bandage limits swelling.",
                "The word means 'pressing or squeezing'.",
                "Compre…",
              ],
              explanation:
                "The **C** is **Compression** — a gentle bandage that helps limit swelling around the injury.",
              skill: "Injury prevention",
              difficulty: 1,
            },
            {
              id: "phe-slp-4",
              type: "mcq",
              prompt: "A player twists their ankle in training. What is the best immediate treatment?",
              choices: [
                "Rest, ice, compression and elevation (RICE)",
                "Run it off at full speed",
                "Apply heat and keep playing",
                "Ignore it and hope it settles",
              ],
              answer: "Rest, ice, compression and elevation (RICE)",
              hints: [
                "There is a well-known four-step routine for this.",
                "'Running it off' usually makes a sprain worse.",
                "Think R-I-C-E.",
              ],
              explanation:
                "The correct first response is **RICE** — rest, ice, compression and elevation — which reduces swelling and pain. 'Running it off' or applying heat can worsen a fresh sprain.",
              skill: "Injury prevention",
              difficulty: 2,
              misconception: "Believing you should 'run off' or apply heat to a fresh sprain.",
            },
            {
              id: "phe-slp-5",
              type: "mcq",
              prompt: "Why should you avoid deep static stretches on cold muscles?",
              choices: [
                "Cold muscles are more easily strained, so injury risk is higher",
                "Cold muscles are far too strong to stretch",
                "It makes you permanently faster",
                "It uses up the warm-up too quickly",
              ],
              answer: "Cold muscles are more easily strained, so injury risk is higher",
              hints: [
                "Think about what a warm-up does to muscles.",
                "Cold muscles are stiffer and less elastic.",
                "Stiffer muscles are easier to injure.",
              ],
              explanation:
                "Cold muscles are stiff and less elastic, so forcing a deep stretch can **strain or tear** them. Warming up first makes muscles pliable and stretching much safer.",
              skill: "Injury prevention",
              difficulty: 2,
              misconception: "Thinking cold muscles stretch just as safely as warm ones.",
            },
            {
              id: "phe-slp-6",
              type: "mcq",
              prompt: "A runner quickly increases their weekly distance and develops gradual shin pain over several weeks. This is an example of a(n)…",
              choices: ["Overuse injury", "Sudden fracture", "Warm-up", "Growth spurt"],
              answer: "Overuse injury",
              hints: [
                "Did it happen in one moment or build up over time?",
                "It came from repeating the same movement too much.",
                "The opposite of an acute (sudden) injury.",
              ],
              explanation:
                "Pain that **builds up gradually** from repeating a movement is an **overuse injury** (here, shin splints). Increasing training too fast without enough rest is a common cause.",
              skill: "Injury prevention",
              difficulty: 2,
            },
            {
              id: "phe-slp-7",
              type: "mcq",
              prompt: "A teenage athlete trains hard but sleeps only five hours a night. Evaluate the likely effect and the best advice.",
              choices: [
                "Recovery, mood and reaction time will suffer; they should aim for 8–10 hours",
                "Sleep does not affect athletes, so nothing needs to change",
                "Less sleep makes muscles grow faster",
                "They should train even harder to make up for the lost sleep",
              ],
              answer: "Recovery, mood and reaction time will suffer; they should aim for 8–10 hours",
              hints: [
                "Recall what the body does during sleep.",
                "Teenagers need more sleep than adults, not less.",
                "Training harder on too little sleep raises injury risk.",
              ],
              explanation:
                "Five hours is far too little: without enough sleep, **recovery, mood and reaction time all suffer**, and injury risk rises. A teenage athlete should aim for **8–10 hours**. Training harder would only deepen the problem.",
              skill: "Sleep & recovery",
              difficulty: 3,
            },
            {
              id: "phe-slp-8",
              type: "mcq",
              prompt: "A friend sprains their wrist. Evaluate the best sequence of first-aid actions.",
              choices: [
                "Rest it, apply ice wrapped in cloth, add gentle compression, and raise it above heart level",
                "Massage it hard and carry on the activity",
                "Put it straight into hot water",
                "Bend it repeatedly to test how much it hurts",
              ],
              answer: "Rest it, apply ice wrapped in cloth, add gentle compression, and raise it above heart level",
              hints: [
                "There is a four-step routine designed for exactly this.",
                "Cold, not heat, is right for a fresh injury.",
                "Think R-I-C-E and never force the joint.",
              ],
              explanation:
                "The correct response is the full **RICE** sequence: **rest**, **ice** (wrapped, never directly on skin), gentle **compression**, and **elevation** above heart level. Massaging, heat, or repeatedly bending the joint would all worsen a fresh sprain.",
              skill: "Injury prevention",
              difficulty: 3,
              misconception: "Applying heat or movement to a fresh injury instead of the cold, protective RICE routine.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — MOVE & STAY HEALTHY · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "move-stay-healthy-primary",
      title: "Move & Stay Healthy",
      description:
        "Look after your body! Find out how exercise makes you strong, and learn the healthy habits that keep you feeling your best every day.",
      color: "#fb7185",
      band: "g3-5",
      lessons: [
        {
          id: "exercise-and-your-body",
          title: "Exercise & Your Body",
          minutes: 15,
          objectives: [
            "Explain why exercise is good for you",
            "Name ways to be active",
            "Notice how your body changes when you exercise",
            "Know to warm up before playing sport",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why We Exercise",
              body:
                "**Exercise** means moving your body and being active. It is great for you! Exercise makes your **muscles** and **heart** stronger, helps you sleep well, and puts you in a good mood.\n\nYou don't need a gym — running, skipping, dancing, swimming, cycling and playing tag are all exercise. The important thing is to move your body and have fun doing it.",
            },
            {
              kind: "concept",
              title: "What Happens When You Move",
              body:
                "When you exercise, your body works harder, and you can **feel** it! Your **heart beats faster** to pump blood to your muscles. You **breathe faster** to get more air, and you might feel warm and start to **sweat**.\n\nThese are all healthy signs that your body is working. After a rest, your breathing and heartbeat slow back down. Your body is amazing at looking after itself.",
            },
            {
              kind: "example",
              title: "Warming Up",
              body:
                "Before you play sport or exercise hard, it is smart to **warm up** first. A warm-up is gentle movement — like jogging on the spot, stretching, or star jumps — that gets your body ready.\n\nWarming up wakes up your muscles and helps stop you from getting hurt. Think of it like slowly starting a car before driving fast. Cooling down gently at the end helps too.",
            },
            {
              kind: "tip",
              title: "Move Every Day",
              body:
                "Try to be active **every day** — even just an hour of playing outside counts. You can walk instead of ride, take the stairs, or dance to your favourite song.\n\nSitting still for a very long time is not great for your body, so it is good to get up and move often. Little bits of activity through the day add up to a lot!",
            },
            {
              kind: "realworld",
              title: "Active for Life",
              body:
                "People who stay active tend to feel healthier and happier, both as children and grown-ups. Sport also teaches teamwork, fair play and never giving up.\n\nYou don't have to be the fastest or the best — the goal is to enjoy moving your body. Finding an activity you love means you'll want to keep doing it your whole life.",
            },
          ],
          vocabulary: [
            { term: "exercise", definition: "Moving your body to stay healthy and strong." },
            { term: "muscles", definition: "The parts of your body that help you move; exercise makes them stronger." },
            { term: "heart", definition: "The organ that pumps blood; it beats faster when you exercise." },
            { term: "warm-up", definition: "Gentle movement to get your body ready before exercise." },
          ],
          questions: [
            {
              id: "ph-p35-ex-q1",
              type: "mcq",
              prompt: "Why is exercise good for you?",
              choices: [
                "It makes your heart and muscles stronger",
                "It makes you weaker",
                "It is bad for sleep",
                "It does nothing at all",
              ],
              answer: "It makes your heart and muscles stronger",
              hints: ["Think what happens to your body when you play.", "It is good for your heart.", "Strong is the opposite of weak."],
              explanation: "**Exercise makes your heart and muscles stronger**, helps you sleep, and lifts your mood. Being active is great for your whole body.",
              skill: "Benefits of exercise",
              difficulty: 1,
              misconception: "Thinking exercise is tiring in a bad way, rather than making you stronger.",
            },
            {
              id: "ph-p35-ex-q2",
              type: "mcq",
              prompt: "What happens to your heart when you exercise?",
              choices: ["It beats faster", "It stops", "It beats slower", "Nothing changes"],
              answer: "It beats faster",
              hints: ["Put your hand on your chest after running.", "Your body needs more blood to your muscles.", "Faster or slower?"],
              explanation: "Your **heart beats faster** during exercise to pump blood to your working muscles. That is a healthy sign your body is working hard.",
              skill: "The body and exercise",
              difficulty: 2,
              misconception: "Thinking the heartbeat stays the same during hard activity.",
            },
            {
              id: "ph-p35-ex-q3",
              type: "text",
              prompt: "What should you do to get your body ready BEFORE playing hard sport? (two words: w___ up)",
              answer: "warm up",
              acceptable: ["warm up", "warm-up", "warmup", "warming up"],
              hints: ["It is gentle movement first.", "Like jogging on the spot or stretching.", "It stops you getting hurt."],
              explanation: "You should **warm up** before hard exercise — gentle movement that wakes up your muscles and helps prevent injuries.",
              skill: "Staying safe",
              difficulty: 2,
              misconception: "Jumping straight into hard sport without warming up.",
            },
            {
              id: "ph-p35-ex-q4",
              type: "mcq",
              prompt: "Which of these is a way to be active?",
              choices: ["Skipping and dancing", "Sitting all day", "Watching TV for hours", "Sleeping in the afternoon"],
              answer: "Skipping and dancing",
              hints: ["Being active means moving your body.", "Which choice makes you move?", "It should get your heart going."],
              explanation: "**Skipping and dancing** are great ways to be active. You don't need a gym — any fun movement counts as exercise.",
              skill: "Ways to be active",
              difficulty: 1,
              misconception: "Thinking exercise only means special sports, not everyday play.",
            },
            {
              id: "ph-p35-ex-q5",
              type: "numeric",
              prompt: "About how many hours of activity a day is a good goal for children? (a small number)",
              answer: "1",
              hints: ["It is a small number of hours.", "Even an hour of play counts.", "One hour a day is the common advice."],
              explanation: "About **1** hour of activity a day is a great goal for children — and it can be split into little bits of play through the day.",
              skill: "Healthy habits",
              difficulty: 2,
              misconception: "Thinking you need many hours, when about one hour a day is a good target.",
            },
          ],
        },
        {
          id: "healthy-habits",
          title: "Healthy Habits",
          minutes: 15,
          objectives: [
            "Choose healthy foods and drinks",
            "Understand why we need water and sleep",
            "Know good hygiene habits",
            "Build habits that keep you well",
          ],
          sections: [
            {
              kind: "concept",
              title: "Healthy Food",
              body:
                "The food you eat is like **fuel** for your body. **Fruits** and **vegetables**, **whole grains**, and foods like milk, eggs and beans help you grow strong and give you energy.\n\nSome foods, like sweets, crisps and fizzy drinks, are 'sometimes' foods — nice as a treat, but not every day. Eating a rainbow of different healthy foods keeps your body happy.",
            },
            {
              kind: "concept",
              title: "Water and Sleep",
              body:
                "Your body needs **water** to work well. You should drink water through the day, especially when it is hot or after exercise, so you don't get thirsty and tired.\n\nYou also need plenty of **sleep**. Children need about **9 to 11 hours** of sleep each night. Sleep helps your body grow, your brain remember what you learned, and your mood stay good.",
            },
            {
              kind: "example",
              title: "Keeping Clean",
              body:
                "Good **hygiene** keeps germs away and stops you getting ill. **Wash your hands** with soap before eating and after using the toilet. **Brush your teeth** twice a day to keep them healthy.\n\nCovering your mouth when you cough or sneeze stops germs spreading to others. These small habits protect you and everyone around you.",
            },
            {
              kind: "tip",
              title: "Habits Add Up",
              body:
                "A **habit** is something you do so often it becomes automatic. Good habits — like drinking water, brushing teeth, and going to bed on time — keep you healthy without you even having to think hard.\n\nThe trick is to do them **every day** until they feel normal. One healthy choice is nice; a healthy habit, repeated daily, makes a huge difference over time.",
            },
            {
              kind: "realworld",
              title: "You Look After You",
              body:
                "As you grow up, you get to make more choices about your own health — what to eat, when to sleep, and how to stay clean and active.\n\nLearning good habits now means they will feel natural later. Looking after your body is one of the most important things you can do, because it is the only body you have. Be kind to it!",
            },
          ],
          vocabulary: [
            { term: "healthy food", definition: "Food like fruit, vegetables and grains that helps you grow and gives energy." },
            { term: "hygiene", definition: "Keeping clean to stay healthy and keep germs away." },
            { term: "sleep", definition: "Rest your body needs; children need about 9–11 hours a night." },
            { term: "habit", definition: "Something you do so often it becomes automatic." },
          ],
          questions: [
            {
              id: "ph-p35-hh-q1",
              type: "mcq",
              prompt: "Which of these is the healthiest everyday choice?",
              choices: ["Fruit and vegetables", "Sweets at every meal", "Fizzy drinks all day", "Crisps for breakfast"],
              answer: "Fruit and vegetables",
              hints: ["Think of 'everyday' healthy food, not treats.", "Which gives your body good fuel?", "A rainbow of these keeps you well."],
              explanation: "**Fruit and vegetables** are healthy everyday foods that help you grow and give energy. Sweets and fizzy drinks are 'sometimes' treats.",
              skill: "Healthy eating",
              difficulty: 1,
              misconception: "Treating sweets and fizzy drinks as everyday foods rather than occasional treats.",
            },
            {
              id: "ph-p35-hh-q2",
              type: "text",
              prompt: "What should you drink through the day to stop getting thirsty and tired? (one word)",
              answer: "water",
              acceptable: ["water"],
              hints: ["It has no sugar and is free from the tap.", "You need more when it is hot or after sport.", "It starts with 'w'."],
              explanation: "You should drink **water** through the day. Your body needs it to work well, especially when it's hot or after exercise.",
              skill: "Staying hydrated",
              difficulty: 1,
              misconception: "Thinking fizzy or sugary drinks are as good as water for everyday hydration.",
            },
            {
              id: "ph-p35-hh-q3",
              type: "mcq",
              prompt: "When should you wash your hands with soap?",
              choices: [
                "Before eating and after using the toilet",
                "Only once a week",
                "Never",
                "Only when they look dirty",
              ],
              answer: "Before eating and after using the toilet",
              hints: ["Think about keeping germs away from your food.", "Also after the toilet.", "It is a habit to do often, not rarely."],
              explanation: "Wash your hands with soap **before eating and after using the toilet** — this keeps germs away and stops you getting ill.",
              skill: "Hygiene",
              difficulty: 2,
              misconception: "Only washing hands when they look dirty, missing invisible germs.",
            },
            {
              id: "ph-p35-hh-q4",
              type: "numeric",
              prompt: "About how many times a day should you brush your teeth?",
              answer: "2",
              hints: ["Morning and night.", "It is a small number.", "Twice a day is the advice."],
              explanation: "You should brush your teeth about **2** times a day — usually morning and night — to keep them healthy and strong.",
              skill: "Hygiene",
              difficulty: 1,
              misconception: "Thinking once a day, or only sometimes, is enough for healthy teeth.",
            },
            {
              id: "ph-p35-hh-q5",
              type: "mcq",
              prompt: "Why do children need plenty of sleep (about 9–11 hours)?",
              choices: [
                "It helps the body grow and the brain remember",
                "It is a waste of time",
                "It makes you weaker",
                "It stops you learning",
              ],
              answer: "It helps the body grow and the brain remember",
              hints: ["Sleep is when your body repairs and grows.", "It also helps your memory.", "Which choice is a good thing?"],
              explanation: "Sleep **helps the body grow, the brain remember** what you learned, and your mood stay good. Children need about 9–11 hours a night.",
              skill: "Rest and sleep",
              difficulty: 2,
              misconception: "Seeing sleep as wasted time rather than essential for health and learning.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — MY BODY & MOVING · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "my-body-moving-primary",
      title: "My Body & Moving",
      description:
        "Get to know your amazing body! Name its parts, discover all the fun ways you can move, and learn simple habits to keep clean and healthy.",
      color: "#fda4af",
      band: "g1-2",
      lessons: [
        {
          id: "parts-of-my-body",
          title: "Parts of My Body",
          minutes: 12,
          objectives: [
            "Name the main parts of the body",
            "Say what each part helps you do",
            "Point to body parts",
            "Enjoy learning about yourself",
          ],
          sections: [
            {
              kind: "concept",
              title: "My Body Parts",
              body:
                "Your body has lots of parts! You have a **head** at the top, two **arms**, two **legs**, two **hands** and two **feet**.\n\nCan you point to your head? Your hands? Your feet? Knowing the parts of your body helps you talk about how you move and how you feel.",
            },
            {
              kind: "concept",
              title: "What Body Parts Do",
              body:
                "Each part has a job. Your **legs** help you walk, run and jump. Your **arms** and **hands** help you carry, throw and hold things. Your **feet** help you stand and balance.\n\nYour **eyes** see, your **ears** hear, and your **mouth** helps you talk and eat. Your body is like a wonderful team, all working together!",
            },
            {
              kind: "example",
              title: "Using Your Body to Play",
              body:
                "When you play, you use many body parts at once! To kick a ball, you use your **legs** and **feet**. To catch it, you use your **arms** and **hands**. To see it coming, you use your **eyes**.\n\nPlaying and moving is how your body has fun and gets stronger.",
            },
            {
              kind: "tip",
              title: "Look After Your Body",
              body:
                "Your body is special, so we look after it! We keep it clean, give it healthy food, and let it rest with sleep.\n\nWe also keep it safe — like holding a grown-up's hand near roads, and being gentle when we play. A well-cared-for body feels happy and strong.",
            },
            {
              kind: "realworld",
              title: "Every Body Is Special",
              body:
                "Everyone's body is a little different, and that is wonderful! Some people are tall, some are small; some move in different ways or use helpers like wheelchairs or glasses.\n\nAll bodies are special and deserve care and kindness. Your body helps you do all the things you love every single day.",
            },
          ],
          vocabulary: [
            { term: "head", definition: "The top part of your body, with your eyes, ears and mouth." },
            { term: "arms", definition: "The parts you use to carry, throw and hold things." },
            { term: "legs", definition: "The parts you use to walk, run and jump." },
            { term: "feet", definition: "The parts at the bottom of your legs that help you stand and balance." },
          ],
          questions: [
            {
              id: "ph-p12-bp-q1",
              type: "text",
              prompt: "Which body parts do you use to walk, run and jump? (one word)",
              answer: "legs",
              acceptable: ["legs", "leg", "my legs"],
              hints: ["They are at the bottom of your body.", "You have two of them.", "You run and jump with them."],
              explanation: "You use your **legs** to walk, run and jump. Your feet at the ends help you balance too.",
              skill: "Body parts",
              difficulty: 1,
              misconception: "Naming arms for a job the legs do.",
            },
            {
              id: "ph-p12-bp-q2",
              type: "text",
              prompt: "Which body parts do you use to carry, throw and hold things? (one word)",
              answer: "arms",
              acceptable: ["arms", "arm", "hands", "my arms"],
              hints: ["They are at the sides of your body.", "Your hands are at the ends of them.", "You throw a ball with them."],
              explanation: "You use your **arms** (and hands) to carry, throw and hold things.",
              skill: "Body parts",
              difficulty: 1,
              misconception: "Naming legs for a job the arms do.",
            },
            {
              id: "ph-p12-bp-q3",
              type: "mcq",
              prompt: "Which body part is at the TOP of your body?",
              choices: ["Head", "Feet", "Legs", "Knees"],
              answer: "Head",
              hints: ["It has your eyes and ears.", "It is right at the top.", "You wear a hat on it."],
              explanation: "Your **head** is at the top of your body — it has your eyes, ears, nose and mouth.",
              skill: "Body parts",
              difficulty: 1,
              misconception: "Confusing top and bottom body parts.",
            },
            {
              id: "ph-p12-bp-q4",
              type: "mcq",
              prompt: "To catch a ball, which body parts do you mainly use?",
              choices: ["Arms and hands", "Only your head", "Only your feet", "Your ears"],
              answer: "Arms and hands",
              hints: ["You reach out and grab it.", "Not your feet — that would be kicking.", "Think what holds the ball."],
              explanation: "To **catch** a ball you use your **arms and hands** to reach out and hold it. Your body parts work as a team when you play.",
              skill: "Using the body",
              difficulty: 2,
              misconception: "Not matching the right body parts to the action.",
            },
            {
              id: "ph-p12-bp-q5",
              type: "mcq",
              prompt: "How can you look after your special body?",
              choices: [
                "Keep it clean, eat healthy food and rest",
                "Never sleep",
                "Only eat sweets",
                "Never wash",
              ],
              answer: "Keep it clean, eat healthy food and rest",
              hints: ["Think of kind things for your body.", "Healthy food and sleep help.", "Which choice is caring?"],
              explanation: "You look after your body by **keeping it clean, eating healthy food and resting**. A well-cared-for body feels strong and happy.",
              skill: "Caring for the body",
              difficulty: 1,
              misconception: "Thinking treats and skipping sleep are good for the body.",
            },
          ],
        },
        {
          id: "moving-and-clean",
          title: "Moving & Keeping Clean",
          minutes: 12,
          objectives: [
            "Name different ways to move",
            "Know that moving keeps you healthy",
            "Wash hands and brush teeth",
            "Build simple healthy habits",
          ],
          sections: [
            {
              kind: "concept",
              title: "So Many Ways to Move",
              body:
                "There are lots of fun ways to move your body! You can **run**, **jump**, **hop** on one foot, **skip**, **crawl**, **stretch** and **dance**.\n\nEach one moves your body in a different way. Moving makes your muscles strong and your heart healthy — and it is great fun too!",
            },
            {
              kind: "concept",
              title: "Moving Keeps You Healthy",
              body:
                "When you move and play, your body gets **stronger** and **healthier**. Your heart beats a little faster, and you might feel warm — those are good signs your body is working.\n\nTry to move and play **every day**. Playing outside, dancing, or a game of tag all count. An active body is a happy body!",
            },
            {
              kind: "example",
              title: "Washing Your Hands",
              body:
                "Keeping clean stops germs from making you poorly. The most important habit is to **wash your hands** with soap and water — before you eat, and after you use the toilet.\n\nRub your hands together with soap while you count to twenty, then rinse. Clean hands keep you and your friends healthy!",
            },
            {
              kind: "tip",
              title: "Brushing Your Teeth",
              body:
                "Another good habit is to **brush your teeth** two times a day — once in the morning and once before bed. This keeps your teeth strong and stops them hurting.\n\nUse a little toothpaste and brush gently all around. Taking care of your teeth now means a healthy, happy smile!",
            },
            {
              kind: "realworld",
              title: "Little Habits, Big Difference",
              body:
                "Small healthy habits — moving your body, washing your hands, brushing your teeth — add up to a big difference over time.\n\nWhen you do them every day, they become easy, like brushing without even thinking. Looking after yourself is one of the most important things you can learn, and you can start right now!",
            },
          ],
          vocabulary: [
            { term: "move", definition: "To use your body to run, jump, hop, skip or dance." },
            { term: "healthy", definition: "Feeling strong and well." },
            { term: "germs", definition: "Tiny things that can make you poorly; washing keeps them away." },
            { term: "habit", definition: "Something good you do every day until it is easy." },
          ],
          questions: [
            {
              id: "ph-p12-mc-q1",
              type: "mcq",
              prompt: "Which of these is a way to MOVE your body?",
              choices: ["Jumping", "Sleeping", "Sitting still", "Reading quietly"],
              answer: "Jumping",
              hints: ["Moving means being active.", "Which one uses your whole body?", "Up and down!"],
              explanation: "**Jumping** is a way to move your body. Running, hopping, skipping and dancing are others — all great for staying healthy.",
              skill: "Ways to move",
              difficulty: 1,
              misconception: "Confusing being still with moving.",
            },
            {
              id: "ph-p12-mc-q2",
              type: "mcq",
              prompt: "What happens to your heart when you run and play?",
              choices: ["It beats faster", "It stops", "It beats slower", "Nothing"],
              answer: "It beats faster",
              hints: ["Put your hand on your chest after running.", "Your body works harder.", "Faster or slower?"],
              explanation: "Your **heart beats faster** when you run and play — a healthy sign that your body is working and getting stronger.",
              skill: "Moving and health",
              difficulty: 2,
              misconception: "Thinking the heart stays the same during active play.",
            },
            {
              id: "ph-p12-mc-q3",
              type: "mcq",
              prompt: "When should you wash your hands?",
              choices: [
                "Before eating and after the toilet",
                "Only once a week",
                "Never",
                "Only on birthdays",
              ],
              answer: "Before eating and after the toilet",
              hints: ["Think about keeping germs off your food.", "Also after the toilet.", "It is a habit to do often."],
              explanation: "Wash your hands **before eating and after using the toilet** — with soap, counting to twenty. This keeps germs away and keeps you healthy.",
              skill: "Keeping clean",
              difficulty: 2,
              misconception: "Thinking hands only need washing when they look dirty.",
            },
            {
              id: "ph-p12-mc-q4",
              type: "numeric",
              prompt: "How many times a day should you brush your teeth?",
              answer: "2",
              hints: ["Morning and night.", "It is a small number.", "Twice a day."],
              explanation: "Brush your teeth **2** times a day — morning and before bed — to keep them strong and healthy.",
              skill: "Keeping clean",
              difficulty: 1,
              misconception: "Thinking once, or only sometimes, is enough.",
            },
            {
              id: "ph-p12-mc-q5",
              type: "mcq",
              prompt: "How often should you try to move and play?",
              choices: ["Every day", "Once a year", "Never", "Only when told"],
              answer: "Every day",
              hints: ["Moving keeps you healthy.", "A little each day is best.", "How often is good for you?"],
              explanation: "Try to move and play **every day** — it keeps your muscles strong and your heart healthy, and it is fun!",
              skill: "Healthy habits",
              difficulty: 1,
              misconception: "Thinking moving now and then is enough, rather than daily.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g9-10) — FITNESS & TRAINING · IGCSE / GCSE PE · Grades 9–10
    // ------------------------------------------------------------------
    {
      id: "fitness-and-training",
      title: "Fitness & Training",
      description:
        "Exam-year PE: understand the components of fitness and the FITT principle, and explain how the body responds to exercise.",
      color: "#f43f5e",
      band: "g9-10",
      boards: ["igcse", "ib", "cbse", "icse"],
      lessons: [
        {
          id: "components-of-fitness",
          title: "Components of Fitness & FITT",
          minutes: 25,
          objectives: [
            "Name the main components of physical fitness",
            "Match each component to a sport or activity",
            "Apply the FITT principle to a training plan",
            "Understand progressive overload",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Components of Fitness",
              body:
                "Fitness is not one single thing — it has several **components**. The main ones are: **cardiovascular endurance** (the heart and lungs supplying oxygen for long activity), **muscular strength** (the force a muscle can exert), **muscular endurance** (repeating movements without tiring), **flexibility** (range of movement at a joint), and **speed**.\n\nOthers include **power** (strength × speed), **agility**, **balance**, **coordination** and **reaction time**. Different sports need different mixes — a marathon runner relies on cardiovascular endurance; a gymnast on flexibility and balance.",
            },
            {
              kind: "concept",
              title: "Matching Fitness to the Sport",
              body:
                "The best athletes train the components their sport demands most. A **weightlifter** needs **muscular strength** and **power**; a **long-distance cyclist** needs **cardiovascular** and **muscular endurance**; a **sprinter** needs **speed** and **power**; a **footballer** needs a broad mix including **agility** and **reaction time**.\n\nWhen you analyse an activity, ask 'which components matter most here?' Fitness tests (like the multi-stage fitness test for cardiovascular endurance, or the sit-and-reach for flexibility) let athletes measure and track each component.",
            },
            {
              kind: "example",
              title: "The FITT Principle",
              body:
                "To improve fitness, training must be planned. The **FITT principle** gives four things you can adjust:\n\n• **F – Frequency:** how *often* you train (e.g. 3 times a week).\n• **I – Intensity:** how *hard* you train (e.g. heart rate, weight lifted).\n• **T – Time:** how *long* each session lasts.\n• **T – Type:** the *kind* of training (e.g. running for cardio, weights for strength).\n\nChanging any of these changes the effect of your training. FITT is the simple framework behind almost every training plan.",
            },
            {
              kind: "tip",
              title: "Progressive Overload",
              body:
                "For fitness to keep improving, you must gradually make training **harder over time** — this is **progressive overload**. If you always lift the same weight or run the same distance, your body adapts and then stops improving.\n\nSo you slowly increase the frequency, intensity or time (using FITT). The word 'progressive' is key — increase **gradually**, or you risk injury and burnout. Overload should challenge the body just beyond what it is used to.",
            },
            {
              kind: "realworld",
              title: "Training with a Purpose",
              body:
                "Understanding fitness components and FITT lets anyone train smartly — athletes chasing a personal best, or people just getting healthier. It turns 'exercise' from guesswork into a plan with a goal.\n\nIn IGCSE and GCSE PE, you'll be asked to design and justify training programmes using these ideas, and to analyse which components a performer needs. It's the theory that makes the practical make sense.",
            },
          ],
          vocabulary: [
            { term: "cardiovascular endurance", definition: "The heart and lungs supplying oxygen for long, continuous activity." },
            { term: "muscular strength", definition: "The maximum force a muscle can exert in one effort." },
            { term: "flexibility", definition: "The range of movement possible at a joint." },
            { term: "FITT principle", definition: "Frequency, Intensity, Time, Type — the variables of a training plan." },
            { term: "progressive overload", definition: "Gradually making training harder so the body keeps adapting." },
          ],
          questions: [
            {
              id: "ph-g910-cf-q1",
              type: "mcq",
              prompt: "Which component of fitness does a marathon runner rely on most?",
              choices: ["Cardiovascular endurance", "Flexibility", "Maximum strength", "Reaction time"],
              answer: "Cardiovascular endurance",
              hints: ["A marathon is long and continuous.", "It is about the heart and lungs.", "Not a short, explosive component."],
              explanation: "A marathon runner relies most on **cardiovascular endurance** — the heart and lungs supplying oxygen over a long, continuous effort.",
              skill: "Components of fitness",
              difficulty: 1,
              misconception: "Matching an endurance sport to a strength or power component.",
            },
            {
              id: "ph-g910-cf-q2",
              type: "text",
              prompt: "What does the 'F' in the FITT principle stand for? (one word)",
              answer: "frequency",
              acceptable: ["frequency", "frequent"],
              hints: ["It is about how OFTEN you train.", "e.g. 3 times a week.", "It starts with 'f'."],
              explanation: "The **F** in FITT stands for **Frequency** — how often you train. The others are Intensity, Time and Type.",
              skill: "FITT principle",
              difficulty: 1,
              misconception: "Confusing Frequency (how often) with Time (how long).",
            },
            {
              id: "ph-g910-cf-q3",
              type: "mcq",
              prompt: "In FITT, which letter refers to how HARD you train?",
              choices: ["Intensity", "Frequency", "Time", "Type"],
              answer: "Intensity",
              hints: ["Think effort level — heart rate, weight lifted.", "Not how often or how long.", "It is the first 'I'."],
              explanation: "**Intensity** is how hard you train — measured by things like heart rate or the weight lifted. It's the 'I' in FITT.",
              skill: "FITT principle",
              difficulty: 2,
              misconception: "Confusing Intensity (how hard) with Time (how long).",
            },
            {
              id: "ph-g910-cf-q4",
              type: "text",
              prompt: "What is the principle of gradually making training harder over time, so the body keeps improving? (two words)",
              answer: "progressive overload",
              acceptable: ["progressive overload", "overload", "progressive-overload"],
              hints: ["The body adapts, so you must increase the challenge.", "'Progressive' means gradual.", "It starts with 'progressive'."],
              explanation: "**Progressive overload** means gradually increasing training difficulty (via FITT) so the body keeps adapting. Without it, improvement stalls.",
              skill: "Training principles",
              difficulty: 2,
              misconception: "Thinking doing the same training forever keeps improving fitness.",
            },
            {
              id: "ph-g910-cf-q5",
              type: "mcq",
              prompt: "A weightlifter wants to lift heavier. Which component should they train most?",
              choices: ["Muscular strength", "Cardiovascular endurance", "Flexibility", "Reaction time"],
              answer: "Muscular strength",
              hints: ["Lifting heavy is about force.", "Not about lasting a long time.", "Which component is maximum force?"],
              explanation: "A weightlifter should train **muscular strength** — the maximum force a muscle can exert — plus power. Matching training to the sport's demands is key.",
              skill: "Matching fitness to sport",
              difficulty: 2,
              misconception: "Training endurance when the sport demands strength and power.",
            },
          ],
        },
        {
          id: "the-body-in-exercise",
          title: "The Body in Exercise",
          minutes: 25,
          objectives: [
            "Describe short-term responses to exercise",
            "Explain why heart and breathing rates rise",
            "Justify the purpose of a warm-up and cool-down",
            "Estimate maximum heart rate",
          ],
          sections: [
            {
              kind: "concept",
              title: "Short-Term Responses",
              body:
                "As soon as you start exercising, your body responds. Your **heart rate** rises, your **breathing rate** and depth increase, you get **warmer** and start to **sweat**, and your muscles may begin to ache.\n\nThese happen because working muscles need more **oxygen** and **energy**, and produce more **heat** and waste (like carbon dioxide). The faster heart and breathing deliver oxygen and remove waste more quickly. These are *short-term* (immediate) responses, different from long-term training adaptations.",
            },
            {
              kind: "concept",
              title: "Why Heart and Breathing Rates Rise",
              body:
                "Muscles need **oxygen** to release energy from food. During exercise they demand much more, so the **heart beats faster** to pump oxygen-rich blood to them, and you **breathe faster and deeper** to take in more oxygen and breathe out more carbon dioxide.\n\nYour **resting heart rate** is typically 60–100 beats per minute; during hard exercise it can more than double. After you stop, it gradually returns to resting — a fitter person's heart rate recovers more quickly.",
            },
            {
              kind: "example",
              title: "Estimating Maximum Heart Rate",
              body:
                "A simple estimate of your **maximum heart rate (MHR)** is **220 minus your age** (in beats per minute). So a 15-year-old has an estimated MHR of 220 − 15 = **205 bpm**.\n\nAthletes use this to set **training zones** — for example, working at 60–80% of MHR develops cardiovascular fitness. It's only an estimate, but it's a useful, quick guide for planning intensity (the 'I' of FITT).",
            },
            {
              kind: "tip",
              title: "Warm-Up and Cool-Down",
              body:
                "A **warm-up** before exercise gradually raises heart rate and body temperature, increases blood flow to muscles, and improves flexibility — which **reduces the risk of injury** and prepares you mentally. It usually has gentle cardio, then stretching, then activity-specific movements.\n\nA **cool-down** afterwards keeps the blood circulating so it gradually removes waste products (like lactic acid) and returns the body slowly to rest, helping reduce muscle stiffness. Skipping either increases injury risk — a common exam point.",
            },
            {
              kind: "realworld",
              title: "Listening to Your Body",
              body:
                "Understanding these responses helps you exercise safely and effectively — knowing that a faster heartbeat is normal, why warming up matters, and how to gauge intensity by heart rate.\n\nCoaches, physios and athletes monitor heart rate and recovery to train smart and avoid injury. The same knowledge helps anyone exercise sensibly, which is exactly why it's core to GCSE and IGCSE PE theory.",
            },
          ],
          vocabulary: [
            { term: "short-term responses", definition: "The body's immediate reactions to exercise, e.g. faster heart rate and breathing." },
            { term: "heart rate", definition: "The number of times the heart beats per minute; rises during exercise." },
            { term: "maximum heart rate", definition: "Estimated as 220 minus your age (bpm)." },
            { term: "warm-up", definition: "Gentle activity before exercise that raises heart rate and reduces injury risk." },
            { term: "cool-down", definition: "Gentle activity after exercise that helps remove waste and return the body to rest." },
          ],
          questions: [
            {
              id: "ph-g910-be-q1",
              type: "mcq",
              prompt: "Which is a short-term (immediate) response to exercise?",
              choices: ["Heart rate increases", "The heart gets permanently bigger", "Bones grow longer", "Resting heart rate drops over months"],
              answer: "Heart rate increases",
              hints: ["Short-term means straight away.", "It happens the moment you start.", "The others are long-term changes."],
              explanation: "**Heart rate increases** is a short-term response — it happens immediately. A bigger heart or lower resting rate are long-term training adaptations.",
              skill: "Responses to exercise",
              difficulty: 1,
              misconception: "Confusing immediate short-term responses with long-term training adaptations.",
            },
            {
              id: "ph-g910-be-q2",
              type: "mcq",
              prompt: "Why does breathing rate increase during exercise?",
              choices: [
                "To take in more oxygen and remove more carbon dioxide",
                "To make you feel cold",
                "To slow the heart down",
                "For no reason",
              ],
              answer: "To take in more oxygen and remove more carbon dioxide",
              hints: ["Working muscles need more oxygen.", "They also make more CO2.", "Breathing delivers oxygen and removes waste gas."],
              explanation: "You breathe faster and deeper to **take in more oxygen and remove more carbon dioxide**, because working muscles need extra oxygen and produce more CO₂.",
              skill: "The body in exercise",
              difficulty: 2,
              misconception: "Not linking faster breathing to the muscles' need for oxygen.",
            },
            {
              id: "ph-g910-be-q3",
              type: "numeric",
              prompt: "Estimate the maximum heart rate (in bpm) of a 15-year-old using MHR = 220 − age.",
              answer: "205",
              hints: ["Use the formula 220 − age.", "The age is 15.", "220 − 15 = ?"],
              explanation: "MHR ≈ 220 − age = 220 − 15 = **205 bpm**. Athletes use this to set training zones (e.g. 60–80% of MHR).",
              skill: "Maximum heart rate",
              difficulty: 2,
              misconception: "Adding age instead of subtracting, or forgetting the 220 constant.",
            },
            {
              id: "ph-g910-be-q4",
              type: "mcq",
              prompt: "What is the main benefit of a warm-up before exercise?",
              choices: [
                "It raises heart rate and blood flow, reducing injury risk",
                "It makes you tired before you start",
                "It cools the muscles down",
                "It has no real effect",
              ],
              answer: "It raises heart rate and blood flow, reducing injury risk",
              hints: ["It prepares the body gradually.", "Warm muscles are less likely to be hurt.", "It increases blood flow and flexibility."],
              explanation: "A **warm-up** gradually raises heart rate, body temperature and blood flow to the muscles, improving flexibility and **reducing injury risk**.",
              skill: "Warm-up and cool-down",
              difficulty: 2,
              misconception: "Thinking a warm-up tires you out rather than preparing you.",
            },
            {
              id: "ph-g910-be-q5",
              type: "mcq",
              prompt: "What is a key purpose of a cool-down after exercise?",
              choices: [
                "To keep blood circulating and remove waste products gradually",
                "To raise the heart rate suddenly",
                "To make muscles colder instantly",
                "To skip stretching",
              ],
              answer: "To keep blood circulating and remove waste products gradually",
              hints: ["It brings the body back to rest slowly.", "It helps clear waste like lactic acid.", "It reduces stiffness the next day."],
              explanation: "A **cool-down** keeps blood circulating so it gradually removes waste products (like lactic acid) and returns the body slowly to rest, reducing stiffness.",
              skill: "Warm-up and cool-down",
              difficulty: 3,
              misconception: "Believing you can stop dead after hard exercise with no cool-down.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — SPORTS SCIENCE · A LEVEL PE · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "sports-science-senior",
      title: "Sports Science",
      description:
        "Senior PE: understand the energy systems that fuel movement, and how nutrition and recovery drive athletic performance.",
      color: "#e11d48",
      band: "g11-12",
      boards: ["igcse", "ib", "icse"],
      lessons: [
        {
          id: "energy-systems",
          title: "Energy Systems",
          minutes: 28,
          objectives: [
            "Explain that ATP is the body's energy currency",
            "Distinguish aerobic and anaerobic respiration",
            "Match energy systems to activity duration",
            "Explain lactic acid and fatigue",
          ],
          sections: [
            {
              kind: "concept",
              title: "ATP: The Energy Currency",
              body:
                "Every muscle contraction is powered by a molecule called **ATP** (adenosine triphosphate) — the body's immediate **energy currency**. When ATP is broken down, it releases energy for movement.\n\nThe problem is that muscles store only a tiny amount of ATP — enough for a second or two. So the body must constantly **resynthesise** (rebuild) ATP using food and oxygen. *How* it rebuilds ATP depends on the intensity and duration of the activity — and this is where the **energy systems** come in.",
            },
            {
              kind: "concept",
              title: "Aerobic vs Anaerobic",
              body:
                "There are two broad ways to make ATP. **Aerobic** respiration uses **oxygen** to break down glucose (and fats) fully, producing a **large** amount of ATP with only carbon dioxide and water as by-products. It powers **long, lower-intensity** activity like distance running.\n\n**Anaerobic** respiration works **without enough oxygen**, breaking glucose down only partly. It releases ATP **quickly but in small amounts**, and produces **lactic acid**. It powers **short, high-intensity** bursts like sprinting.",
            },
            {
              kind: "example",
              title: "Matching System to Activity",
              body:
                "Duration is the clue to which system dominates. Very short, explosive efforts (up to ~10 seconds — a shot put, a 100 m start) use the **ATP-PC (alactic) system**, using stored phosphocreatine.\n\nHigh-intensity efforts from ~10 seconds to about 2–3 minutes (a 400 m sprint) rely on the **anaerobic glycolytic (lactic acid) system**. Anything longer and steadier (a 10 km run) is mainly **aerobic**. Most real sports use a **mix**, shifting between systems as intensity changes.",
            },
            {
              kind: "tip",
              title: "Lactic Acid and Fatigue",
              body:
                "When you work anaerobically, **lactic acid** builds up in the muscles. As it accumulates, it lowers the muscle's pH (makes it more acidic), which interferes with contraction and causes the burning feeling and **fatigue** that force you to slow down.\n\nOnce you rest and oxygen becomes available again, the body clears the lactic acid (this is part of the reason breathing stays elevated after exercise — the 'oxygen debt' or **EPOC**). Trained athletes tolerate and clear lactic acid better, so they can work harder for longer.",
            },
            {
              kind: "realworld",
              title: "Training the Right System",
              body:
                "Understanding energy systems lets coaches design **specific** training. A sprinter trains the anaerobic systems with short, intense intervals; a marathoner trains the aerobic system with long, steady runs. Interval training can develop both.\n\nThis is elite sports science in action — and it's core A Level PE theory. Knowing which system fuels an activity tells you exactly how to train for it, and why recovery and pacing matter so much in competition.",
            },
          ],
          vocabulary: [
            { term: "ATP", definition: "Adenosine triphosphate — the body's immediate energy currency for muscle contraction." },
            { term: "aerobic", definition: "Making ATP with oxygen; lots of ATP, for long lower-intensity work." },
            { term: "anaerobic", definition: "Making ATP without enough oxygen; fast but little ATP, producing lactic acid." },
            { term: "ATP-PC system", definition: "The system fuelling very short, explosive efforts (up to ~10s) using phosphocreatine." },
            { term: "lactic acid", definition: "A by-product of anaerobic respiration that causes muscle fatigue as it builds up." },
          ],
          questions: [
            {
              id: "ph-g1112-en-q1",
              type: "text",
              prompt: "What molecule is the body's immediate 'energy currency' for muscle contraction? (three letters)",
              answer: "ATP",
              acceptable: ["ATP", "atp", "adenosine triphosphate"],
              hints: ["It stands for adenosine triphosphate.", "It is rebuilt constantly during exercise.", "Three capital letters."],
              explanation: "**ATP** (adenosine triphosphate) is the body's immediate energy currency. Muscles store very little, so it must be constantly resynthesised.",
              skill: "Energy currency",
              difficulty: 1,
              misconception: "Naming glucose or oxygen as the direct energy currency rather than ATP.",
            },
            {
              id: "ph-g1112-en-q2",
              type: "mcq",
              prompt: "Which energy system produces a LARGE amount of ATP using oxygen, for long activity?",
              choices: ["Aerobic", "ATP-PC (alactic)", "Anaerobic glycolytic", "None"],
              answer: "Aerobic",
              hints: ["'Aer' relates to air/oxygen.", "It fuels distance running.", "It fully breaks down glucose."],
              explanation: "The **aerobic** system uses oxygen to fully break down glucose and fats, producing a large amount of ATP for long, lower-intensity activity.",
              skill: "Aerobic vs anaerobic",
              difficulty: 2,
              misconception: "Confusing the aerobic (oxygen, high yield) system with anaerobic ones.",
            },
            {
              id: "ph-g1112-en-q3",
              type: "mcq",
              prompt: "A 100 m sprinter's first ~10 seconds are fuelled mainly by which system?",
              choices: ["ATP-PC (alactic) system", "Aerobic system", "Digestive system", "Only fats"],
              answer: "ATP-PC (alactic) system",
              hints: ["Very short, explosive efforts.", "Uses stored phosphocreatine.", "No lactic acid in this one."],
              explanation: "Very short, explosive efforts (up to ~10s) use the **ATP-PC (alactic) system**, drawing on stored phosphocreatine — no oxygen and no lactic acid.",
              skill: "Matching system to activity",
              difficulty: 3,
              misconception: "Assuming even brief sprints rely on the aerobic system.",
            },
            {
              id: "ph-g1112-en-q4",
              type: "text",
              prompt: "What by-product builds up during hard anaerobic exercise and causes muscle fatigue? (two words)",
              answer: "lactic acid",
              acceptable: ["lactic acid", "lactate", "lactic-acid"],
              hints: ["It forms without enough oxygen.", "It causes the muscle 'burn'.", "It starts with 'lactic'."],
              explanation: "**Lactic acid** builds up during anaerobic exercise, lowering muscle pH and causing the burning fatigue that forces you to slow down.",
              skill: "Lactic acid and fatigue",
              difficulty: 2,
              misconception: "Naming carbon dioxide (an aerobic by-product) instead of lactic acid.",
            },
            {
              id: "ph-g1112-en-q5",
              type: "mcq",
              prompt: "Why does a sprinter train differently from a marathon runner?",
              choices: [
                "Their events use different energy systems",
                "Sprinters do not need to train",
                "Marathons use only the ATP-PC system",
                "Energy systems are the same for all sports",
              ],
              answer: "Their events use different energy systems",
              hints: ["Sprinting is anaerobic; marathons are aerobic.", "Training should be specific.", "Match the training to the system used."],
              explanation: "A sprinter trains the **anaerobic** systems (short, intense intervals) while a marathoner trains the **aerobic** system (long, steady runs) — because their events rely on different energy systems.",
              skill: "Training specificity",
              difficulty: 2,
              misconception: "Thinking all athletes should train the same way regardless of their event.",
            },
          ],
        },
        {
          id: "nutrition-recovery",
          title: "Nutrition & Recovery",
          minutes: 26,
          objectives: [
            "Identify the macronutrients and their roles",
            "Explain the importance of hydration",
            "Describe how carbohydrate fuels performance",
            "Explain key recovery strategies",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Macronutrients",
              body:
                "Food provides three **macronutrients**, each with a role in performance. **Carbohydrates** are the body's main and preferred **energy** source, especially for higher-intensity exercise — they are stored as **glycogen** in the muscles and liver. **Proteins** provide the building blocks (amino acids) to **repair and build muscle**. **Fats** are an energy store used mainly for low-intensity, longer-duration activity.\n\nA performer's diet balances these according to their sport — endurance athletes eat plenty of carbohydrate; strength athletes ensure enough protein for muscle repair.",
            },
            {
              kind: "concept",
              title: "Carbohydrate: The Performance Fuel",
              body:
                "Because carbohydrate is the main fuel for intense exercise, its stored form — **glycogen** — is precious. When glycogen runs low, performance drops sharply; endurance athletes call this 'hitting the wall'.\n\nThat's why athletes **carbohydrate-load** before long events and refuel with carbohydrate soon afterwards, when muscles absorb it best, to restock glycogen. Timing matters: the right fuel at the right time can be the difference between finishing strong and fading.",
            },
            {
              kind: "example",
              title: "Hydration",
              body:
                "Water is essential. During exercise you lose fluid through **sweat** (which cools you). Even a small drop in body water — **dehydration** — thickens the blood, raises heart rate, and impairs concentration and performance; severe dehydration is dangerous.\n\nAthletes drink **before, during and after** exercise. For long or intense sessions, **sports drinks** add carbohydrate for energy and electrolytes (like sodium) lost in sweat. Staying hydrated is one of the simplest and most effective ways to protect performance.",
            },
            {
              kind: "tip",
              title: "Recovery Strategies",
              body:
                "Training causes fatigue and tiny muscle damage; **recovery** is when the body repairs and adapts, actually getting fitter. Key strategies: **refuel** with carbohydrate and **protein** soon after training; **rehydrate**; get quality **sleep** (when much repair happens); and allow **rest days** so tissues recover.\n\nActive recovery (gentle movement), stretching, and techniques like ice baths or massage can also help. Skipping recovery leads to **overtraining** — declining performance, fatigue and injury. Training and recovery are two halves of the same process.",
            },
            {
              kind: "realworld",
              title: "The Science of Peak Performance",
              body:
                "Elite sport treats nutrition and recovery as seriously as training itself — teams employ nutritionists and sports scientists to fine-tune fuelling, hydration and sleep. Marginal gains here decide medals.\n\nThe same principles help any active person feel and perform better. In A Level PE, you'll apply this science to analyse and improve a performer's programme — understanding that what happens *between* training sessions matters as much as the sessions themselves.",
            },
          ],
          vocabulary: [
            { term: "macronutrients", definition: "Carbohydrates, proteins and fats — the nutrients needed in large amounts." },
            { term: "carbohydrate", definition: "The body's main energy source, stored as glycogen; key for intense exercise." },
            { term: "protein", definition: "Provides amino acids to repair and build muscle." },
            { term: "glycogen", definition: "The stored form of carbohydrate in muscles and the liver." },
            { term: "recovery", definition: "The process, between sessions, in which the body repairs and adapts to get fitter." },
          ],
          questions: [
            {
              id: "ph-g1112-nu-q1",
              type: "mcq",
              prompt: "Which macronutrient is the body's main energy source, especially for intense exercise?",
              choices: ["Carbohydrate", "Protein", "Fat", "Water"],
              answer: "Carbohydrate",
              hints: ["It is stored as glycogen.", "Endurance athletes 'load' it before events.", "It's the preferred fuel for high intensity."],
              explanation: "**Carbohydrate** is the main and preferred energy source for intense exercise, stored as glycogen in muscles and the liver.",
              skill: "Macronutrients",
              difficulty: 1,
              misconception: "Thinking protein or fat is the primary fuel for high-intensity exercise.",
            },
            {
              id: "ph-g1112-nu-q2",
              type: "mcq",
              prompt: "What is the main role of protein for an athlete?",
              choices: [
                "To repair and build muscle",
                "To be the main energy fuel",
                "To replace water lost in sweat",
                "To cool the body down",
              ],
              answer: "To repair and build muscle",
              hints: ["Think about what muscles need after damage.", "It provides amino acids.", "Strength athletes prioritise it."],
              explanation: "**Protein** provides amino acids to **repair and build muscle** after the tiny damage caused by training — vital for adaptation and recovery.",
              skill: "Macronutrients",
              difficulty: 2,
              misconception: "Thinking protein is mainly an energy fuel rather than for repair and growth.",
            },
            {
              id: "ph-g1112-nu-q3",
              type: "text",
              prompt: "What is the stored form of carbohydrate in the muscles and liver called? (one word)",
              answer: "glycogen",
              acceptable: ["glycogen"],
              hints: ["Athletes 'load' it before endurance events.", "Running low causes 'hitting the wall'.", "It starts with 'glyco'."],
              explanation: "Carbohydrate is stored as **glycogen** in the muscles and liver. When it runs low, high-intensity performance drops sharply.",
              skill: "Carbohydrate and glycogen",
              difficulty: 2,
              misconception: "Confusing glycogen (stored carbohydrate) with glucose or fat stores.",
            },
            {
              id: "ph-g1112-nu-q4",
              type: "mcq",
              prompt: "How does even mild dehydration affect an athlete?",
              choices: [
                "It raises heart rate and impairs performance",
                "It improves performance",
                "It has no effect at all",
                "It only affects the eyes",
              ],
              answer: "It raises heart rate and impairs performance",
              hints: ["Losing fluid thickens the blood.", "The heart has to work harder.", "Concentration and performance suffer."],
              explanation: "Even **mild dehydration** thickens the blood, raises heart rate, and impairs concentration and performance — which is why athletes drink before, during and after exercise.",
              skill: "Hydration",
              difficulty: 2,
              misconception: "Underestimating how much a small fluid loss harms performance.",
            },
            {
              id: "ph-g1112-nu-q5",
              type: "mcq",
              prompt: "Why is recovery (rest, refuel, sleep) so important in a training programme?",
              choices: [
                "It is when the body repairs and adapts to get fitter",
                "It is wasted time that reduces fitness",
                "It only matters for beginners",
                "It replaces the need to train",
              ],
              answer: "It is when the body repairs and adapts to get fitter",
              hints: ["Training breaks the body down slightly.", "Adaptation happens between sessions.", "Too little recovery causes overtraining."],
              explanation: "**Recovery** is when the body repairs the small damage from training and adapts to become fitter. Skipping it causes overtraining — training and recovery are two halves of one process.",
              skill: "Recovery",
              difficulty: 3,
              misconception: "Believing more training with no recovery always means more fitness.",
            },
          ],
        },
      ],
    },
  ],
};
