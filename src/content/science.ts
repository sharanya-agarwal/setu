import type { Subject } from "@/lib/types";

export const science: Subject = {
  id: "science",
  name: "Science",
  tagline: "Observe. Predict. Discover.",
  icon: "🔬",
  accent: "#34d399",
  units: [
    {
      id: "matter-particles",
      title: "Matter & Particles",
      description:
        "**Big Scientific Question:** If everything around you is built from particles far too small to see, how can we possibly know they exist — and how does that one idea let us *predict* how solids, liquids and gases will behave? In this unit you will use the particle model like a scientist: make a prediction first, test it against the evidence, and bust some famous misconceptions along the way, including the classic mix-up between heat and temperature.",
      color: "#34d399",
      band: "g6-8",
      lessons: [
        {
          id: "particle-model",
          title: "The Particle Model",
          minutes: 14,
          objectives: [
            "Describe the arrangement and movement of particles in solids, liquids and gases",
            "Use the particle model to explain everyday observations such as diffusion",
            "Predict how a material will behave when it is heated or cooled, using particle ideas",
            "Explain why particles themselves never change size, melt or disappear",
          ],
          sections: [
            {
              kind: "concept",
              title: "One big idea: everything is particles",
              body:
                "Every substance you have ever touched — air, water, gold, your own skin — is made of **tiny particles** that are far too small to see, even with a school microscope. There are more particles in a single drop of water than there are people on Earth.\n\nThe **particle model** is a scientific model: a simplified picture that helps us explain and *predict* how matter behaves. Two rules power the whole model. First, particles are **always moving** — even in a completely still block of ice, the particles are vibrating. Second, the *arrangement* and *speed* of the particles decide whether something is a solid, a liquid or a gas.",
            },
            {
              kind: "concept",
              title: "Solid, liquid, gas: three arrangements",
              body:
                "In a **solid**, the particles are packed tightly together in a regular, repeating pattern. They cannot swap places; they can only *vibrate* on the spot. That is why solids keep a fixed shape.\n\nIn a **liquid**, the particles are still touching, but the pattern has broken down. They slide and tumble past each other, which is why a liquid flows and takes the shape of its container while keeping the same volume.\n\nIn a **gas**, the particles are far apart and zoom around at high speed in random directions, colliding with each other and with the walls of the container. A gas spreads out to fill *any* space it is given.",
            },
            {
              kind: "example",
              title: "Worked example: explaining a smell",
              body:
                "Someone opens a bottle of perfume at the front of a classroom. Thirty seconds later, students at the back can smell it. Let us explain this with the particle model, step by step.\n\n*Step 1:* perfume particles escape from the liquid into the air. *Step 2:* both the perfume particles and the air particles are moving randomly and constantly colliding. *Step 3:* over time, these random movements spread the perfume particles throughout the whole room. This spreading of particles from where they are crowded to where they are scarce is called **diffusion** — and notice that nobody had to fan the air to make it happen.",
            },
            {
              kind: "tip",
              title: "Misconception alert: particles do not change size",
              body:
                "When a metal bar expands on a hot day, it is tempting to say *the particles get bigger*. They do not! The particles simply vibrate more vigorously and push slightly further apart — the particles themselves stay exactly the same size.\n\nThe same trap appears with melting: ice particles do not *melt* into something new. A water particle in ice, in liquid water and in steam is the **same particle** every time. Only the arrangement and movement change. Whenever you answer a particle question, check: have I accidentally given the particles the properties of the whole material?",
            },
            {
              kind: "realworld",
              title: "Particles in the wild",
              body:
                "Hot air balloons rise because heating the air makes its particles move faster and spread out, so the air inside becomes less dense than the cooler air outside. Car tyres are pumped slightly softer in summer, because on hot roads the air particles inside speed up and push harder on the tyre walls.\n\nEven cooking uses the model: the smell of toast reaches you upstairs by diffusion, and a pressure cooker works by trapping fast-moving steam particles so they collide with the food more often. Once you know the model, you start seeing it everywhere.",
            },
          ],
          questions: [
            {
              id: "pm-q1",
              type: "mcq",
              prompt: "According to the particle model, what is *all* matter made of?",
              choices: [
                "Tiny particles that are constantly moving",
                "Tiny particles that only move when heated",
                "A smooth, continuous material with no gaps",
                "Cells that grow and divide",
              ],
              answer: "Tiny particles that are constantly moving",
              hints: [
                "Think about the two rules that power the whole particle model.",
                "One rule is about what matter is made of; the other is about what those pieces are always doing.",
                "Even in solid ice, the particles never stop — they vibrate on the spot.",
              ],
              explanation:
                "The particle model says all matter is made of tiny particles that are **always moving** — vibrating in solids, sliding in liquids and zooming freely in gases. Movement never fully stops, even in cold solids. Cells are only found in living things, and matter is not smooth and continuous: there are gaps between particles.",
              skill: "Particle model reasoning",
              difficulty: 1,
              misconception: "Believing particles stop moving in solids, or that they only move when heated.",
            },
            {
              id: "pm-q2",
              type: "mcq",
              prompt: "In which state of matter are the particles arranged in a regular pattern and only able to vibrate on the spot?",
              choices: ["Solid", "Liquid", "Gas", "Liquid and gas equally"],
              answer: "Solid",
              hints: [
                "A regular, repeating pattern means the particles cannot swap places.",
                "Which state of matter keeps a fixed shape of its own?",
                "Think of the particles as people locked in assigned seats who can wriggle but not walk around.",
              ],
              explanation:
                "In a **solid**, particles sit in a fixed, regular arrangement held by strong forces, so they can only vibrate in place. This is exactly why a solid keeps its own shape. In liquids the particles slide past each other, and in gases they move freely and rapidly in all directions.",
              skill: "Particle model reasoning",
              difficulty: 1,
              misconception: "Thinking particles in a solid are completely still rather than vibrating.",
            },
            {
              id: "pm-q3",
              type: "mcq",
              prompt: "A drop of food colouring is placed gently into a glass of still water. An hour later the whole glass is evenly coloured, even though nobody stirred it. What is the best scientific explanation?",
              choices: [
                "The colouring and water particles moved randomly and gradually mixed by diffusion",
                "The colouring dissolved because water attacks and destroys dye particles",
                "Invisible currents in still water always push colour to the edges",
                "The dye particles expanded until they filled the glass",
              ],
              answer: "The colouring and water particles moved randomly and gradually mixed by diffusion",
              hints: [
                "No stirring happened, so the explanation must come from what particles do all by themselves.",
                "Remember: particles in a liquid are always sliding and colliding at random.",
                "This is the same process that spreads a perfume smell across a room, but happening in a liquid.",
              ],
              explanation:
                "Both the water particles and the dye particles are in constant random motion. Their endless collisions gradually spread the dye from where it is concentrated to where it is not — this is **diffusion**. No stirring, currents or destruction of particles is needed, and particles never expand to fill a space; they simply move apart.",
              skill: "Predicting with the particle model",
              difficulty: 2,
              misconception: "Assuming mixing needs an outside push (stirring or currents) rather than random particle motion.",
            },
            {
              id: "pm-q4",
              type: "text",
              prompt: "What is the name of the process in which particles spread out from a region where they are crowded to a region where they are scarce? (One word.)",
              answer: "diffusion",
              acceptable: ["Diffusion", "diffusion "],
              hints: [
                "It is the process that lets a smell cross a room without any breeze.",
                "It happens fastest in gases, more slowly in liquids, and relies on random particle motion.",
                "The word begins with the same letter as *different* — particles move until the concentration is no longer different everywhere.",
              ],
              explanation:
                "**Diffusion** is the net movement of particles from a region of higher concentration to a region of lower concentration, caused entirely by their random motion. It needs no fan, pump or stirrer. It is fastest in gases because gas particles move quickly and have plenty of empty space to move through.",
              skill: "Particle model reasoning",
              difficulty: 1,
            },
            {
              id: "pm-q5",
              type: "mcq",
              prompt: "A sealed metal can full of air is warmed gently. What happens to the air particles inside?",
              choices: [
                "They move faster and hit the walls of the can more often and harder",
                "Each particle expands and takes up more space",
                "New particles are created, so the pressure rises",
                "They rise to the top of the can because heat rises",
              ],
              answer: "They move faster and hit the walls of the can more often and harder",
              hints: [
                "Heating transfers energy to the particles — think about what a particle does with extra energy.",
                "The number of particles is fixed in a sealed can, and particles never change size.",
                "Faster particles collide with the walls differently than slow ones do. How?",
              ],
              explanation:
                "Heating gives the particles more kinetic energy, so they move **faster**. Faster particles strike the can walls more frequently and with more force, which raises the pressure. The particles themselves never expand, and in a sealed can no particles can be created or lost. *Heat rises* describes whole regions of warm fluid, not individual particles in a sealed can.",
              skill: "Predicting with the particle model",
              difficulty: 2,
              misconception: "Believing that individual particles expand, or that heating creates new particles.",
            },
            {
              id: "pm-q6",
              type: "mcq",
              prompt: "**Predict first:** a fully inflated balloon is placed in a freezer for an hour. It comes out noticeably smaller, yet still sealed. Why?",
              choices: [
                "The air particles slowed down and now hit the balloon walls less often and less hard",
                "Some of the air particles leaked out through the rubber",
                "The cold shrank each air particle, so they take up less room",
                "Cold air particles are heavier, so they sank and pulled the balloon inwards",
              ],
              answer: "The air particles slowed down and now hit the balloon walls less often and less hard",
              hints: [
                "The balloon is sealed, so the number of particles inside has not changed.",
                "Cooling removes energy from particles. What does that do to their speed?",
                "A balloon stays inflated because particle collisions push its walls outwards — what happens if those collisions weaken?",
              ],
              explanation:
                "Cooling reduces the particles' kinetic energy, so they move more slowly. Slower particles collide with the balloon's inner walls **less often and with less force**, so the outside air pressure squashes the balloon smaller. The particle count is unchanged (it is sealed) and particles never shrink — only their spacing and speed change.",
              skill: "Predicting with the particle model",
              difficulty: 3,
              misconception: "Thinking cooling shrinks the particles themselves or removes particles from a sealed container.",
            },
            {
              id: "pm-q7",
              type: "numeric",
              prompt: "A student draws a diagram of a solid made of exactly 24 particles. The solid is then melted completely into a liquid. How many particles should the student draw in the liquid diagram? Give a whole number.",
              answer: "24",
              hints: [
                "Melting changes the arrangement of particles, not the particles themselves.",
                "Ask yourself: does any particle get created or destroyed when a substance changes state?",
                "Count the particles in the solid — the liquid must contain that exact same collection.",
              ],
              explanation:
                "Changing state rearranges particles but never creates or destroys them, so all **24** particles are still there in the liquid. They are now jumbled and able to slide past one another instead of sitting in a regular pattern. This is also why the mass of a substance stays the same when it melts.",
              skill: "Explaining changes of state",
              difficulty: 2,
              misconception: "Believing particles are lost, destroyed or merged when a substance melts.",
            },
            {
              id: "pm-q8",
              type: "mcq",
              prompt: "A sealed glass flask containing only gas is warmed on a sunny windowsill. What happens to the *mass* of the gas inside?",
              choices: [
                "It stays exactly the same",
                "It decreases, because hot gases are lighter",
                "It increases, because the gas absorbs heat",
                "It decreases, because some gas turns into energy",
              ],
              answer: "It stays exactly the same",
              hints: [
                "Mass depends on the amount of matter — in other words, on the particles present.",
                "The flask is sealed: can any particles enter or leave?",
                "Heating changes particle speed and spacing. Does either of those change how much *stuff* there is?",
              ],
              explanation:
                "Mass measures the amount of matter, and in a sealed flask the number of particles cannot change, so the mass **stays the same**. Warming makes the particles move faster, but faster particles are not lighter or heavier. Hot air balloons rise because heated air becomes less *dense* (the particles spread out), not because the particles lose mass.",
              skill: "Particle model reasoning",
              difficulty: 2,
              misconception: "Confusing density with mass — assuming a hot gas weighs less.",
            },
          ],
          vocabulary: [
            { term: "particle", definition: "One of the tiny pieces of matter that everything is made from; far too small to see directly." },
            { term: "particle model", definition: "A scientific model that explains the behaviour of matter using the arrangement and movement of its particles." },
            { term: "diffusion", definition: "The spreading of particles from a region of higher concentration to one of lower concentration, caused by random motion." },
            { term: "vibration", definition: "The back-and-forth movement of particles held in place, as in a solid." },
            { term: "random motion", definition: "Movement with no fixed direction or pattern; how particles in liquids and gases travel." },
          ],
        },
        {
          id: "states-of-matter",
          title: "States of Matter & Changes of State",
          minutes: 15,
          objectives: [
            "Name the six changes of state and identify which states they connect",
            "Use melting and boiling points to predict the state of a substance at a given temperature",
            "Explain why temperature stays constant during melting and boiling",
            "Describe the difference between evaporation and boiling",
          ],
          sections: [
            {
              kind: "concept",
              title: "Naming the changes",
              body:
                "Matter moves between states when it gains or loses energy, and each change has its own name. A solid becoming a liquid is **melting**, and the reverse is **freezing**. A liquid becoming a gas is **evaporation** (or **boiling**, if it happens throughout the liquid at the boiling point), and the reverse is **condensation**.\n\nThere is also a surprising shortcut: some substances, such as solid carbon dioxide (*dry ice*), jump straight from solid to gas without ever being a liquid. That is called **sublimation**. Every one of these changes is *physical*, not chemical — the particles themselves are unchanged, so the change can always be reversed.",
            },
            {
              kind: "concept",
              title: "The temperature plateau",
              body:
                "Here is something that surprises almost everyone. If you heat pure ice steadily and plot its temperature against time, the graph does **not** climb in one smooth line. It rises, then goes completely *flat* at 0°C while the ice melts, then rises again, then goes flat a second time at 100°C while the water boils.\n\nWhy? During a change of state, all the incoming energy is being used to **break the forces holding particles in place**, not to speed the particles up. Temperature measures particle speed, so while the arrangement is being dismantled, the temperature holds steady. Only once the change is complete does the energy go back into making particles faster.",
            },
            {
              kind: "example",
              title: "Worked example: what state is bromine at room temperature?",
              body:
                "Bromine melts at -7°C and boils at 59°C. What state is it in at a room temperature of 20°C? Let us reason it out.\n\n*Step 1:* is 20°C above the melting point of -7°C? Yes — so bromine is definitely not a solid; it has already melted. *Step 2:* is 20°C above the boiling point of 59°C? No — so it has not boiled into a gas. *Step 3:* between the melting point and the boiling point, a substance is a **liquid**. So bromine is a liquid at room temperature. This two-check method works for any substance whose melting and boiling points you know.",
            },
            {
              kind: "tip",
              title: "Evaporation is not boiling",
              body:
                "A puddle dries up on a mild spring day at 15°C — nowhere near 100°C. How? **Evaporation** happens only at the *surface* of a liquid, at *any* temperature. The fastest, most energetic particles at the surface occasionally gain enough energy to escape into the air.\n\n**Boiling** is different: it happens *throughout* the liquid, but only *at the boiling point*, which is why you see bubbles of vapour forming deep inside a boiling kettle. Quick check for exams: bubbles rising from within the liquid means boiling; quiet disappearance from the surface means evaporation.",
            },
            {
              kind: "realworld",
              title: "Sweat, washing lines and misty windows",
              body:
                "Your body uses evaporation as a cooling system. When sweat evaporates, it is the most energetic particles that escape, leaving slower (cooler) particles behind on your skin — so you cool down.\n\nWet clothes dry faster on a windy day because moving air sweeps escaped water particles away from the fabric, making room for more to leave. And on a cold morning, the water vapour in your warm breath *condenses* into tiny droplets when it meets a cold bus window — the reverse journey, from gas back to liquid.",
            },
          ],
          questions: [
            {
              id: "som-q1",
              type: "mcq",
              prompt: "Steam from a hot shower touches a cold bathroom mirror and forms water droplets. Which change of state is this?",
              choices: ["Condensation", "Evaporation", "Melting", "Sublimation"],
              answer: "Condensation",
              hints: [
                "Identify the starting state and the finishing state first.",
                "The water begins as a gas (vapour) and ends as liquid droplets.",
                "It is the reverse of the change that turns a puddle into vapour.",
              ],
              explanation:
                "The water starts as a gas (water vapour in the steam) and finishes as a liquid (droplets on the mirror), and gas to liquid is **condensation**. The cold mirror removes energy from the vapour particles, slowing them until they clump together as a liquid. Evaporation is the opposite direction, and melting and sublimation both start from a solid.",
              skill: "Explaining changes of state",
              difficulty: 1,
              misconception: "Mixing up condensation and evaporation because both involve liquid and gas.",
            },
            {
              id: "som-q2",
              type: "text",
              prompt: "Solid carbon dioxide (*dry ice*) turns directly into a gas without ever becoming a liquid. What is this change of state called? (One word.)",
              answer: "sublimation",
              acceptable: ["Sublimation", "subliming"],
              hints: [
                "It is the one change of state that skips a state entirely.",
                "It connects the solid state directly to the gas state.",
                "The word starts with *sub-* and is the reason dry ice makes fog without leaving a puddle.",
              ],
              explanation:
                "**Sublimation** is the change from solid straight to gas, with no liquid stage in between. Dry ice sublimes at -78°C, which is why it produces dramatic fog on stage but never leaves a puddle. The reverse change, gas straight to solid, is called deposition.",
              skill: "Explaining changes of state",
              difficulty: 2,
              misconception: "Assuming every solid must melt into a liquid before it can become a gas.",
            },
            {
              id: "som-q3",
              type: "mcq",
              prompt: "A beaker of crushed ice at 0°C is heated steadily. **Predict:** what happens to the thermometer reading while the ice is melting?",
              choices: [
                "It stays at 0°C until all the ice has melted",
                "It rises steadily the whole time, because heating always raises temperature",
                "It falls slightly, because melting absorbs cold",
                "It jumps straight to 100°C",
              ],
              answer: "It stays at 0°C until all the ice has melted",
              hints: [
                "Think about what the incoming energy is being *used for* during a change of state.",
                "Temperature measures particle speed — but during melting, the energy is busy doing a different job.",
                "Picture the heating graph: what shape does it have at the melting point?",
              ],
              explanation:
                "While ice melts, all the incoming energy is used to **break the forces** holding particles in their rigid arrangement, not to speed the particles up. Since temperature reflects particle speed, the reading stays fixed at 0°C until the very last ice crystal has melted. Only then does the temperature start climbing again. This flat section is called a plateau on a heating curve.",
              skill: "Heat vs temperature thinking",
              difficulty: 3,
              misconception: "Believing that heating something must always raise its temperature.",
            },
            {
              id: "som-q4",
              type: "numeric",
              prompt: "At sea level, pure water melts at 0°C and boils at 100°C. Over how many degrees Celsius does pure water exist as a liquid? Give your answer as a number of °C.",
              answer: "100",
              hints: [
                "A substance is liquid between its melting point and its boiling point.",
                "You need the size of the gap between the two temperatures.",
                "Subtract the melting point from the boiling point.",
              ],
              explanation:
                "Water is liquid between its melting point (0°C) and its boiling point (100°C). The range is 100 - 0 = **100°C**. Interestingly, this liquid range is unusually wide compared with many substances, which is one reason water is so useful for life on Earth.",
              skill: "Explaining changes of state",
              difficulty: 1,
            },
            {
              id: "som-q5",
              type: "mcq",
              prompt: "Which statement correctly describes **evaporation**?",
              choices: [
                "It happens only at the surface of a liquid and can occur at any temperature",
                "It happens throughout the liquid, but only at the boiling point",
                "It happens only when a liquid reaches 100°C",
                "It happens only in direct sunlight",
              ],
              answer: "It happens only at the surface of a liquid and can occur at any temperature",
              hints: [
                "A puddle can dry up on a cool day — what does that tell you about the temperature needed?",
                "Think about *where* in the liquid the escaping particles come from.",
                "Only the most energetic particles right at the top can break free into the air.",
              ],
              explanation:
                "Evaporation is a **surface-only** process: the fastest particles at the surface occasionally have enough energy to escape into the air, and this can happen at any temperature. Boiling is the throughout-the-liquid process that only occurs at the boiling point. The 100°C figure applies only to water's boiling, and sunlight speeds evaporation up but is not required.",
              skill: "Explaining changes of state",
              difficulty: 2,
              misconception: "Believing a liquid must reach its boiling point before any of it can become a gas.",
            },
            {
              id: "som-q6",
              type: "mcq",
              prompt: "A puddle disappears completely on a warm afternoon. Where has the water actually gone?",
              choices: [
                "Its particles escaped into the air as invisible water vapour",
                "The water was destroyed by the heat of the sun",
                "It all soaked into the ground, because water cannot enter air",
                "The particles broke apart into hydrogen and oxygen gas",
              ],
              answer: "Its particles escaped into the air as invisible water vapour",
              hints: [
                "Particles are never created or destroyed in a change of state.",
                "Some water may soak in, but a puddle on solid tarmac still disappears — so there must be another exit route.",
                "The same water can later reappear as dew or rain. Which state was it hiding in?",
              ],
              explanation:
                "The water evaporated: its particles gained enough energy to escape the surface and mix into the air as **water vapour**, an invisible gas. No particles were destroyed, and no chemical change split the water into hydrogen and oxygen — that requires electricity or extreme conditions, not sunshine. This is the first step of the water cycle, and those same particles may fall as rain later.",
              skill: "Explaining changes of state",
              difficulty: 1,
              misconception: "Thinking evaporated water is *gone* or destroyed rather than present in the air as a gas.",
            },
            {
              id: "som-q7",
              type: "mcq",
              prompt: "**Predict first:** two identical wet shirts are hung out, one on a still day and one on a windy day at the same temperature. The windy-day shirt dries much faster. Why?",
              choices: [
                "Moving air carries escaped water particles away from the shirt, making room for more to evaporate",
                "Wind makes the water boil at a lower temperature",
                "Wind pushes the water particles back into the shirt, then squeezes them out",
                "Wind cools the shirt, and cold water always evaporates faster",
              ],
              answer: "Moving air carries escaped water particles away from the shirt, making room for more to evaporate",
              hints: [
                "Evaporation and condensation both happen at a wet surface — particles leave, but some also return.",
                "Think about what happens to the air right next to the fabric when it fills up with water vapour.",
                "If the humid layer next to the shirt is constantly swept away, what happens to the rate particles can escape?",
              ],
              explanation:
                "Right next to a wet surface, the air becomes crowded with water vapour, and some vapour particles even rejoin the liquid. Wind constantly **sweeps this humid layer away**, replacing it with drier air, so escaping particles are removed and fewer return. The net rate of evaporation rises sharply. Wind does not make water boil, and cooling would actually slow evaporation down.",
              skill: "Scientific prediction",
              difficulty: 3,
              misconception: "Thinking wind dries clothes by heating the water or by lowering its boiling point.",
            },
            {
              id: "som-q8",
              type: "mcq",
              prompt: "A substance melts at -7°C and boils at 59°C. What state is it in on a warm day at 20°C?",
              choices: ["Liquid", "Solid", "Gas", "Both solid and liquid at the same time"],
              answer: "Liquid",
              hints: [
                "Run the two-check method: compare the day's temperature with the melting point first.",
                "Is 20°C above -7°C? Then it has already melted. Now compare 20°C with the boiling point.",
                "Between the melting point and the boiling point, a substance is always in one particular state.",
              ],
              explanation:
                "At 20°C the substance is above its melting point (-7°C), so it is no longer solid, but below its boiling point (59°C), so it has not become a gas. Between the two points a substance is a **liquid**. This is real data for bromine, one of only two elements that are liquid at room temperature.",
              skill: "Scientific prediction",
              difficulty: 2,
              misconception: "Comparing only with the boiling point and forgetting to check the melting point, or muddling negative temperatures.",
            },
          ],
          vocabulary: [
            { term: "melting point", definition: "The temperature at which a solid turns into a liquid; the same temperature at which the liquid freezes." },
            { term: "boiling point", definition: "The temperature at which a liquid boils, turning to gas throughout the liquid, not just at the surface." },
            { term: "evaporation", definition: "The escape of particles from the surface of a liquid into a gas; happens at any temperature." },
            { term: "condensation", definition: "The change from gas to liquid, usually when a gas is cooled." },
            { term: "sublimation", definition: "The change from solid directly to gas, skipping the liquid state entirely." },
          ],
        },
        {
          id: "heat-vs-temperature",
          title: "Heat vs Temperature",
          minutes: 13,
          objectives: [
            "Explain the difference between temperature and thermal energy",
            "Predict the direction in which thermal energy flows between objects",
            "Explain why a large cool object can store more thermal energy than a small hot one",
            "Use particle ideas to explain why metals feel colder than wood at the same temperature",
          ],
          sections: [
            {
              kind: "concept",
              title: "Two ideas people constantly confuse",
              body:
                "Here is one of the most common misconceptions in all of school science: that *heat* and *temperature* are the same thing. They are not, and telling them apart will put you ahead of many adults.\n\n**Temperature** tells you how fast the particles in a substance are moving *on average*. It is measured in degrees Celsius (°C) and does not depend on how much substance you have. **Thermal energy** is the *total* energy stored in the motion of *all* the particles put together, measured in joules (J) — so it depends on both the temperature *and* the number of particles. A teaspoon of boiling water and a swimming pool of boiling water have the same temperature, but wildly different amounts of thermal energy.",
            },
            {
              kind: "example",
              title: "Worked example: the bathtub vs the boiling cup",
              body:
                "Which stores more thermal energy: a cup of boiling water at 100°C, or a bathtub of warm water at 40°C? Let us reason carefully instead of guessing.\n\n*Step 1:* temperature — the cup wins easily, 100°C against 40°C. Its particles move faster on average. *Step 2:* number of particles — the bathtub holds perhaps 500 times more water, so it contains enormously more moving particles. *Step 3:* thermal energy counts the energy of *every* particle, so the bathtub's colossal head-count beats the cup's higher speed. **The bathtub stores far more thermal energy**, even though the cup is hotter. Hotter does not mean more energy.",
            },
            {
              kind: "concept",
              title: "Which way does the energy flow?",
              body:
                "Whenever two objects at different temperatures touch, thermal energy always flows **from the hotter object to the colder one** — never the other way. The flow continues until both objects reach the same temperature, a state called **thermal equilibrium**.\n\nNotice what this means for everyday language. When you hold an ice cube and your hand *feels cold*, no *coldness* is flowing into you. Cold is not a substance. What is really happening is that thermal energy is leaving your warm hand and flowing into the colder ice. Your nerves detect the energy leaving — and your brain labels that sensation *cold*.",
            },
            {
              kind: "tip",
              title: "Misconception alert: why metal feels colder than wood",
              body:
                "Touch a metal pole and a wooden bench that have both been outside all night. The metal feels much colder — but a thermometer proves they are at exactly the **same temperature**. So what is going on?\n\nMetal is an excellent **conductor**: it whisks thermal energy away from your hand very quickly, and your skin senses that rapid loss as *cold*. Wood is a poor conductor (an insulator), so it drains energy from your hand slowly and feels milder. Your skin is not a thermometer — it is a *rate-of-energy-flow* detector. Remember this the next time a metal door handle *feels* freezing.",
            },
            {
              kind: "realworld",
              title: "Icebergs beat teacups",
              body:
                "An iceberg at -5°C stores vastly more thermal energy than a cup of tea at 90°C, simply because the iceberg contains an astronomical number of particles, each still jiggling with some energy. Engineers use the same thinking in reverse: storage heaters warm up large heavy bricks overnight because a big mass can bank a huge amount of thermal energy at a modest temperature.\n\nThis idea even explains why coastal cities have milder winters: the enormous mass of ocean water releases its stored thermal energy slowly, warming the air long after summer has ended.",
            },
          ],
          questions: [
            {
              id: "hvt-q1",
              type: "mcq",
              prompt: "What does *temperature* actually measure?",
              choices: [
                "How fast the particles are moving on average",
                "The total energy of all the particles added together",
                "The amount of heat stored inside an object",
                "How many particles an object contains",
              ],
              answer: "How fast the particles are moving on average",
              hints: [
                "Temperature does not depend on how *much* substance you have.",
                "A drop of boiling water and a kettle of boiling water read the same on a thermometer.",
                "It is about the *average* motion of particles, not the total.",
              ],
              explanation:
                "Temperature measures the **average speed (kinetic energy) of the particles** — it tells you nothing about how many particles there are. That is why a drop and a kettleful of boiling water both read 100°C. The *total* energy of all the particles combined is a different quantity: thermal energy, measured in joules.",
              skill: "Heat vs temperature thinking",
              difficulty: 1,
              misconception: "Defining temperature as the total heat or energy stored in an object.",
            },
            {
              id: "hvt-q2",
              type: "mcq",
              prompt: "Which stores more thermal energy: a bathtub of water at 40°C or a small cup of boiling water at 100°C?",
              choices: [
                "The bathtub, because it contains far more moving particles",
                "The cup, because it is at a higher temperature",
                "They store the same amount, because energy balances out",
                "Neither stores energy — only fuels store energy",
              ],
              answer: "The bathtub, because it contains far more moving particles",
              hints: [
                "Thermal energy depends on two things, not one. Temperature is only the first.",
                "Compare the *number of particles* in a bathtub with the number in a cup.",
                "Every single particle contributes some energy to the total — count the crowd, not just the speed.",
              ],
              explanation:
                "Thermal energy is the **total** energy of all the particles, so it depends on temperature *and* the amount of substance. The cup's particles move faster on average, but the bathtub contains hundreds of times more particles, and their combined energy is far greater. Hotter does not mean more energy — this is the heart of the heat vs temperature distinction.",
              skill: "Heat vs temperature thinking",
              difficulty: 3,
              misconception: "Assuming the hotter object must always contain more thermal energy.",
            },
            {
              id: "hvt-q3",
              type: "numeric",
              prompt: "A beaker of water is heated from 18°C to 63°C. What is the rise in temperature? Give your answer as a number of °C.",
              answer: "45",
              hints: [
                "A *rise* means the difference between the finishing and starting temperatures.",
                "You need to find the gap between 63 and 18.",
                "Subtract the starting temperature from the final temperature.",
              ],
              explanation:
                "The temperature rise is the final temperature minus the starting temperature: 63 - 18 = **45°C**. Scientists often write a temperature change with the symbol ΔT, where the Greek letter delta simply means *change in*. Notice that a rise is a difference between two readings, not a reading itself.",
              skill: "Heat vs temperature thinking",
              difficulty: 1,
            },
            {
              id: "hvt-q4",
              type: "mcq",
              prompt: "You hold an ice lolly and your hand starts to feel cold. What is really happening, in scientific terms?",
              choices: [
                "Thermal energy is flowing from your warm hand into the colder lolly",
                "Coldness is flowing from the lolly into your hand",
                "Cold particles are entering your skin",
                "Your hand is generating cold to match the lolly",
              ],
              answer: "Thermal energy is flowing from your warm hand into the colder lolly",
              hints: [
                "Is *cold* actually a substance that can move, or just a word for a sensation?",
                "Energy only ever flows in one direction between a hot object and a cold one.",
                "Ask which object is losing energy here — the hand or the lolly?",
              ],
              explanation:
                "Cold is not a substance and cannot flow. Thermal energy always travels **from hotter to colder**, so energy streams out of your warm hand and into the ice lolly. Your nerves detect that outward flow of energy, and your brain interprets the loss as the feeling of cold. Meanwhile the lolly gains energy and starts to melt.",
              skill: "Heat vs temperature thinking",
              difficulty: 1,
              misconception: "Believing that cold is a substance which flows into warm objects.",
            },
            {
              id: "hvt-q5",
              type: "text",
              prompt: "Thermal energy is measured in a unit named after an English scientist. What is this unit called? (One word.)",
              answer: "joule",
              acceptable: ["joules", "Joule", "Joules", "J"],
              hints: [
                "It is the standard unit for *every* kind of energy, not just thermal energy.",
                "Food packets list energy in kilo-versions of this unit, written kJ.",
                "Its symbol is a single capital letter that starts the scientist's surname.",
              ],
              explanation:
                "Energy of every kind — thermal, kinetic, chemical, electrical — is measured in **joules** (symbol J), named after James Prescott Joule, who showed that heat is a form of energy. Temperature, by contrast, is measured in degrees Celsius. Using different units for the two quantities is a helpful reminder that they are genuinely different things.",
              skill: "Heat vs temperature thinking",
              difficulty: 1,
            },
            {
              id: "hvt-q6",
              type: "mcq",
              prompt: "On a chilly morning, a metal handrail *feels* far colder than a wooden fence beside it, yet a thermometer shows both are at 8°C. Why does the metal feel colder?",
              choices: [
                "Metal conducts thermal energy away from your hand much faster than wood does",
                "The thermometer is wrong — metal really is colder than wood",
                "Metal absorbs coldness from the air overnight and stores it",
                "Wood produces its own heat, keeping it warmer than metal",
              ],
              answer: "Metal conducts thermal energy away from your hand much faster than wood does",
              hints: [
                "Trust the thermometer: both objects really are at the same temperature.",
                "Your skin does not measure temperature — it senses how quickly energy leaves or enters it.",
                "Compare how well metal and wood *conduct* thermal energy.",
              ],
              explanation:
                "Both objects are genuinely at 8°C, but metal is an excellent **conductor** while wood is an insulator. The metal whisks thermal energy out of your warm hand rapidly, and your skin senses that fast energy loss as intense cold. Wood drains energy slowly, so it feels milder. Your skin detects the *rate of energy flow*, not temperature itself.",
              skill: "Scientific prediction",
              difficulty: 3,
              misconception: "Trusting the feeling of touch over a thermometer and concluding metal is genuinely colder than wood.",
            },
            {
              id: "hvt-q7",
              type: "numeric",
              prompt: "Two identical metal blocks are pressed together inside a perfect insulating box. Block A starts at 80°C and block B starts at 20°C. What temperature, in °C, will both blocks settle at?",
              answer: "50",
              hints: [
                "Energy flows from the hotter block to the colder one until they reach thermal equilibrium.",
                "The blocks are identical, so one block's temperature falls by exactly as much as the other's rises.",
                "Find the value exactly halfway between 20 and 80.",
              ],
              explanation:
                "Thermal energy flows from block A to block B until both reach the same temperature. Because the blocks are identical, every degree A loses is a degree B gains, so they meet exactly in the middle: (80 + 20) / 2 = **50°C**. If the blocks were different sizes or materials, the meeting point would shift towards the larger or more heat-hungry block.",
              skill: "Scientific prediction",
              difficulty: 2,
              misconception: "Thinking the final temperature equals the hotter block's temperature, or adding the two temperatures together.",
            },
            {
              id: "hvt-q8",
              type: "mcq",
              prompt: "A 100 ml beaker of water and a 500 ml beaker of water are both heated until each reads 70°C. Which beaker is at the higher *temperature*?",
              choices: [
                "Neither — they are at exactly the same temperature",
                "The 500 ml beaker, because it holds more energy",
                "The 100 ml beaker, because small things heat up more",
                "It is impossible to tell without knowing the heater's power",
              ],
              answer: "Neither — they are at exactly the same temperature",
              hints: [
                "Read carefully: the question asks about *temperature*, not thermal energy.",
                "Both thermometers show the same reading. What does that tell you directly?",
                "Temperature is about average particle speed — does the amount of water change that average?",
              ],
              explanation:
                "Both read 70°C, so they are at **the same temperature** — temperature measures average particle speed and does not depend on the amount of substance. The 500 ml beaker does store about five times more *thermal energy*, but that is a different quantity. Spotting whether a question asks about temperature or energy is the key exam skill here.",
              skill: "Heat vs temperature thinking",
              difficulty: 2,
              misconception: "Believing that more water at the same reading must somehow be *hotter*.",
            },
          ],
          vocabulary: [
            { term: "temperature", definition: "A measure of how fast the particles in a substance are moving on average; measured in °C." },
            { term: "thermal energy", definition: "The total energy of all the particles in an object combined; measured in joules and dependent on both temperature and amount of substance." },
            { term: "thermal equilibrium", definition: "The state reached when two touching objects arrive at the same temperature and net energy flow stops." },
            { term: "conductor", definition: "A material, such as metal, that transfers thermal energy through itself quickly." },
            { term: "insulator", definition: "A material, such as wood or wool, that transfers thermal energy very slowly." },
          ],
        },
      ],
    },
    {
      id: "electricity-circuits",
      title: "Electricity & Circuits",
      description:
        "**Big Scientific Question:** When you flip a switch, a lamp on the other side of the room lights up almost instantly — so what is actually travelling around the wires, and is it *used up* along the way? Many people believe current gets consumed by bulbs. It does not — and in this unit you will learn to prove it. You will predict circuit behaviour before testing it, master the trio of current, voltage and resistance, and discover why your home is wired in parallel rather than in series.",
      color: "#60a5fa",
      band: "g6-8",
      lessons: [
        {
          id: "current-voltage-resistance",
          title: "Current, Voltage & Resistance",
          minutes: 16,
          objectives: [
            "Describe current, voltage and resistance and state the unit of each",
            "Explain why current is not used up as it flows around a circuit",
            "Use the relationship V = I × R to calculate voltage, current or resistance",
            "Predict how changing resistance or voltage affects the current in a circuit",
          ],
          sections: [
            {
              kind: "concept",
              title: "Current: the flow that never runs out",
              body:
                "**Current** is the flow of electric charge around a circuit, carried by electrons moving through the wires. It is measured in **amperes** (amps, A) using an ammeter connected in the loop.\n\nHere is the crucial idea, and the most famous misconception in electricity: **current is not used up**. The charge that flows *into* a bulb flows *out* the other side at exactly the same rate — an ammeter placed before the bulb and one placed after it always agree. Think of a bicycle chain: every link keeps moving; none of the chain is consumed. What the bulb *does* take from the circuit is **energy**, which it transfers to light and heat as the charge passes through.",
            },
            {
              kind: "concept",
              title: "Voltage pushes, resistance resists",
              body:
                "**Voltage** is the push. A battery gives energy to the charge, and the voltage (measured in **volts**, V, with a voltmeter) tells you how much energy the battery hands to each unit of charge. A bigger voltage means each parcel of charge carries more energy to spend in the circuit.\n\n**Resistance** is the opposition to the flow, measured in **ohms** (Ω). Inside a component, moving electrons collide with the atoms of the material, which slows the flow and transfers energy — often as heat. Long, thin wires resist more than short, thick ones, and components such as lamps and resistors are deliberately built with resistance to do useful jobs.",
            },
            {
              kind: "example",
              title: "Worked example: using V = I × R",
              body:
                "The three quantities are locked together by one tidy relationship: **V = I × R** (voltage = current × resistance). Know any two, and you can find the third.\n\n*Example:* a 6 V battery is connected to a resistor of 3 Ω. What current flows? Rearranging gives I = V / R, so I = 6 / 3 = **2 A**. *Check the logic:* if we swapped in a 6 Ω resistor (double the resistance), the current would halve to 1 A. Same push, more opposition, less flow — the maths and the physical story should always agree, so use one to check the other.",
            },
            {
              kind: "tip",
              title: "Misconception alert: what the bulb really takes",
              body:
                "If you place an ammeter on each side of a glowing bulb, many students predict the second reading will be smaller — surely the bulb *uses some current up*? Every experiment says no: **both ammeters read exactly the same**.\n\nSo what does the bulb take? *Energy.* The charge is like a fleet of delivery vans on a circular route: the battery loads each van with energy, the bulb is where the parcels are dropped off, and the empty vans drive back to the battery to reload. Vans (charge) are never consumed; parcels (energy) are delivered. If an exam answer ever says *the current gets used up*, it loses the mark.",
            },
            {
              kind: "realworld",
              title: "Dimmer switches and phone chargers",
              body:
                "A dimmer switch is really a variable resistor: sliding it increases the resistance in the loop, which reduces the current through the bulb and dims the light. No charge is destroyed — the flow is simply throttled, like gently squeezing a water hose.\n\nYour phone charger plays with voltage instead. Mains electricity arrives at 230 V, far too big a push for a phone, so the charger steps it down to about 5 V. And a fuse uses resistance ideas for safety: too much current makes its thin wire overheat and melt, breaking the circuit before anything catches fire.",
            },
          ],
          questions: [
            {
              id: "cvr-q1",
              type: "mcq",
              prompt: "Which statement best describes electric **current**?",
              choices: [
                "The flow of electric charge around a circuit",
                "The energy stored inside a battery",
                "The push that a battery gives to a circuit",
                "The opposition to flow inside a wire",
              ],
              answer: "The flow of electric charge around a circuit",
              hints: [
                "Current is something that *happens* in the wires when the circuit is complete.",
                "Two of the choices describe voltage and resistance — rule those out first.",
                "Think of water flowing around a closed loop of pipes: current is the flow itself.",
              ],
              explanation:
                "Current is the **flow of electric charge** — electrons moving through the wires — and it is measured in amperes with an ammeter. The *push* provided by the battery is voltage, and the *opposition* to flow is resistance. Keeping these three ideas separate is the foundation for everything else in this unit.",
              skill: "Current & charge reasoning",
              difficulty: 1,
              misconception: "Blurring current, voltage and energy into one vague idea of *electricity*.",
            },
            {
              id: "cvr-q2",
              type: "mcq",
              prompt: "**Predict first:** ammeter 1 is placed just *before* a glowing bulb and ammeter 2 just *after* it. Ammeter 1 reads 0.4 A. What does ammeter 2 read?",
              choices: [
                "Exactly 0.4 A, because current is not used up",
                "Less than 0.4 A, because the bulb uses up some current",
                "0 A, because the bulb uses up all the current",
                "More than 0.4 A, because current speeds up after the bulb",
              ],
              answer: "Exactly 0.4 A, because current is not used up",
              hints: [
                "Think of the charge as a bicycle chain: does any part of the chain vanish as it moves?",
                "The bulb takes *something* from the circuit — but is that thing charge, or energy?",
                "Charge flowing into any component must flow out at the same rate, or charge would pile up inside.",
              ],
              explanation:
                "Both ammeters read **0.4 A**. Charge cannot be destroyed or pile up inside the bulb, so the flow in must equal the flow out. What the bulb removes from the circuit is **energy**, which the charge delivers and the bulb converts into light and heat. *Current is used up* is one of the most common wrong ideas in physics — and every real measurement disproves it.",
              skill: "Current & charge reasoning",
              difficulty: 2,
              misconception: "Believing components consume current, so less current flows after a bulb than before it.",
            },
            {
              id: "cvr-q3",
              type: "numeric",
              prompt: "A lamp has a resistance of 8 Ω and carries a current of 0.5 A. Use V = I × R to find the voltage across the lamp. Give your answer in volts.",
              answer: "4",
              hints: [
                "You are given the current I and the resistance R, and asked for the voltage V.",
                "The relationship V = I × R already has V on its own — no rearranging needed.",
                "Multiply 0.5 by 8.",
              ],
              explanation:
                "Using V = I × R: V = 0.5 × 8 = **4 V**. A useful sense-check: multiplying by 0.5 is the same as halving, and half of 8 is 4. Always write the equation first, substitute the numbers, then calculate — examiners award marks for the method as well as the answer.",
              skill: "Ohm's law calculations",
              difficulty: 2,
            },
            {
              id: "cvr-q4",
              type: "numeric",
              prompt: "A 12 V battery is connected across a resistor of 4 Ω. What current flows through the resistor? Give your answer in amps.",
              answer: "3",
              hints: [
                "You know V and R; the unknown this time is the current I.",
                "Rearrange V = I × R to make I the subject: I = V / R.",
                "Divide 12 by 4.",
              ],
              explanation:
                "Rearranging V = I × R gives I = V / R, so I = 12 / 4 = **3 A**. The logic matches the maths: a bigger voltage pushes more current through the same resistance, while a bigger resistance would throttle it. If the resistance doubled to 8 Ω, the current would halve to 1.5 A.",
              skill: "Ohm's law calculations",
              difficulty: 2,
              misconception: "Multiplying 12 by 4 instead of dividing, through misremembering the rearranged formula.",
            },
            {
              id: "cvr-q5",
              type: "text",
              prompt: "What is the unit of electrical resistance? (One word.)",
              answer: "ohm",
              acceptable: ["ohms", "Ohm", "Ohms", "Ω"],
              hints: [
                "It is named after a German physicist who studied how voltage and current are related.",
                "Its symbol is the Greek capital letter omega.",
                "The relationship V = I × R is often named after the same scientist.",
              ],
              explanation:
                "Resistance is measured in **ohms**, symbol Ω (the Greek letter omega), named after Georg Ohm. He discovered that for many conductors the current is proportional to the voltage across them, giving us the relationship V = I × R, known as Ohm's law. For scale: a torch bulb might be a few ohms, while dry human skin can be many thousands.",
              skill: "Current & charge reasoning",
              difficulty: 1,
            },
            {
              id: "cvr-q6",
              type: "mcq",
              prompt: "Which statement best describes what **voltage** tells you?",
              choices: [
                "How much energy the battery gives to each unit of charge",
                "How fast the electrons physically travel through the wire",
                "How much charge the battery contains",
                "How much current a wire is allowed to carry",
              ],
              answer: "How much energy the battery gives to each unit of charge",
              hints: [
                "Voltage is often described as the *push* — but push, more precisely, means energy per something.",
                "Think of the delivery-van picture: the battery loads each van with a certain amount of cargo.",
                "A 9 V battery loads each unit of charge with more of *something* than a 1.5 V cell does. What?",
              ],
              explanation:
                "Voltage measures the **energy transferred to (or from) each unit of charge** — a 9 V battery gives each coulomb of charge six times more energy than a 1.5 V cell. It is not a measure of electron speed, stored charge or a current limit. In the delivery-van model, voltage is how much cargo each van carries, while current is how many vans pass per second.",
              skill: "Current & charge reasoning",
              difficulty: 2,
              misconception: "Thinking voltage is the speed of the electrons or the amount of charge in the battery.",
            },
            {
              id: "cvr-q7",
              type: "mcq",
              prompt: "A circuit is powered by a battery whose voltage stays fixed. **Predict:** if the resistance in the circuit is increased, what happens to the current?",
              choices: ["It decreases", "It increases", "It stays exactly the same", "It drops instantly to zero"],
              answer: "It decreases",
              hints: [
                "Resistance is opposition to the flow of charge.",
                "The push (voltage) has not changed, but the opposition has grown.",
                "Picture squeezing a water hose while the pump keeps working just as hard.",
              ],
              explanation:
                "With the voltage fixed, I = V / R tells us that a larger R gives a smaller I: the current **decreases**. The same push now works against more opposition, so less charge flows each second. It does not drop to zero unless the circuit is actually broken — a dimmer switch relies on exactly this smooth throttling effect.",
              skill: "Circuit prediction",
              difficulty: 1,
              misconception: "Thinking any added resistance stops the current completely.",
            },
            {
              id: "cvr-q8",
              type: "numeric",
              prompt: "A buzzer has 6 V across it and carries a current of 0.2 A. Calculate its resistance. Give your answer in ohms.",
              answer: "30",
              hints: [
                "This time V and I are known and R is the unknown.",
                "Rearrange V = I × R to make R the subject: R = V / I.",
                "Divide 6 by 0.2 — dividing by 0.2 is the same as multiplying by 5.",
              ],
              explanation:
                "Rearranging V = I × R gives R = V / I, so R = 6 / 0.2 = **30 Ω**. Dividing by a decimal often trips people up: dividing by 0.2 is the same as multiplying by 5, since 0.2 fits into 1 exactly five times. Sense-check by going forwards: 0.2 × 30 = 6 V, which matches the question. ✓",
              skill: "Ohm's law calculations",
              difficulty: 3,
              misconception: "Mishandling division by a decimal, e.g. getting 1.2 or 3 instead of 30.",
            },
          ],
          vocabulary: [
            { term: "current", definition: "The flow of electric charge around a circuit; measured in amperes (A) with an ammeter." },
            { term: "voltage", definition: "The energy given to or transferred by each unit of charge; measured in volts (V) with a voltmeter." },
            { term: "resistance", definition: "The opposition to the flow of charge in a component or wire; measured in ohms (Ω)." },
            { term: "ampere", definition: "The unit of current, often shortened to amp; one ampere is one coulomb of charge passing per second." },
            { term: "Ohm's law", definition: "The relationship V = I × R linking voltage, current and resistance in a component." },
          ],
        },
        {
          id: "series-parallel-circuits",
          title: "Series & Parallel Circuits",
          minutes: 16,
          objectives: [
            "Distinguish series and parallel circuits from their diagrams and behaviour",
            "State and apply the current and voltage rules for series and parallel circuits",
            "Calculate total resistance and current in simple series circuits",
            "Predict what happens to bulbs and current when components are added or removed",
          ],
          sections: [
            {
              kind: "concept",
              title: "One loop or many branches?",
              body:
                "There are only two basic ways to connect components. In a **series circuit**, everything sits in a single loop — the charge has exactly one path, passing through every component in turn. In a **parallel circuit**, the wires split into **branches**, giving the charge a choice of routes, and each branch reconnects to the battery.\n\nThe difference sounds small but changes everything. In series, one broken bulb breaks the entire loop and every component dies. In parallel, each branch is its own complete loop with the battery, so a failure in one branch leaves the others running happily. This is why one blown bulb in old-style fairy lights could kill the whole string.",
            },
            {
              kind: "concept",
              title: "The rules of each layout",
              body:
                "**Series rules:** the current is the **same at every single point** in the loop — remember, charge is never used up — while the battery's voltage is **shared out** between the components. Two identical bulbs on a 12 V battery get 6 V each. Adding more components in series also increases the total resistance, so the current everywhere falls and all the bulbs dim.\n\n**Parallel rules:** each branch receives the **full battery voltage**, while the current from the battery **splits** between the branches and recombines afterwards. Identical branches share the current equally; a branch with less resistance takes a bigger share. The current arriving at any junction always equals the current leaving it.",
            },
            {
              kind: "example",
              title: "Worked example: a two-resistor series circuit",
              body:
                "A 12 V battery drives a series circuit containing a 2 Ω resistor and a 4 Ω resistor. Let us find the current.\n\n*Step 1:* in series, resistances simply add, so the total resistance is 2 + 4 = 6 Ω. *Step 2:* apply I = V / R using the whole circuit: I = 12 / 6 = **2 A**. *Step 3:* because this is a series loop, that same 2 A flows through both resistors — an ammeter reads 2 A wherever you place it. As a bonus check, the voltages across the resistors are 2 × 2 = 4 V and 2 × 4 = 8 V, and 4 + 8 = 12 V, exactly the battery voltage. Everything balances.",
            },
            {
              kind: "tip",
              title: "Misconception alert: parallel bulbs are not dimmer",
              body:
                "Connect one bulb to a battery and note its brightness. Now add a second identical bulb *in parallel*. Most people predict both bulbs will glow at half brightness, sharing the supply. Try it: **each bulb shines just as brightly as the single bulb did**, because each branch still receives the full battery voltage.\n\nThe extra brightness is not free, though — the battery now pushes out twice the total current, so it drains roughly twice as fast. Golden habit for this topic: *predict, then test*. Write down what you expect before touching the circuit, and treat every wrong prediction as a misconception found and fixed.",
            },
            {
              kind: "realworld",
              title: "Why your home is wired in parallel",
              body:
                "Every socket and light in your home sits on a parallel branch of the mains supply. That way each appliance receives the full 230 V it is designed for, and you can switch the kettle off without plunging the house into darkness. If homes were wired in series, adding every extra appliance would dim all the lights — and one blown bulb would shut down the freezer.\n\nSeries connections still have jobs, though: a switch is placed in series with the component it controls, and a fuse sits in series so that *all* the current must pass through it — the perfect place to stand guard.",
            },
          ],
          questions: [
            {
              id: "spc-q1",
              type: "mcq",
              prompt: "Two bulbs are connected in **series** with a battery. One bulb's filament breaks. What happens to the other bulb?",
              choices: [
                "It goes out, because the single loop is now broken",
                "It stays lit at the same brightness",
                "It glows brighter, because it gets all the voltage",
                "It flickers but keeps working at half brightness",
              ],
              answer: "It goes out, because the single loop is now broken",
              hints: [
                "In a series circuit, how many paths does the charge have?",
                "A broken filament is a gap in the wire. What does a gap do to a single loop?",
                "Current can only flow around a complete, unbroken circuit.",
              ],
              explanation:
                "A series circuit has exactly **one path**, so a broken filament creates a gap that stops the current everywhere — the second bulb goes out too. No complete loop means no flow at all. This is precisely why old strings of series-wired fairy lights all died when a single bulb blew, and why homes are wired in parallel instead.",
              skill: "Series & parallel analysis",
              difficulty: 1,
              misconception: "Thinking the remaining bulb takes over the full voltage and glows brighter.",
            },
            {
              id: "spc-q2",
              type: "mcq",
              prompt: "In a series circuit containing a battery, a bulb and a motor, an ammeter reads 0.3 A right next to the battery. What is the current through the motor?",
              choices: [
                "Exactly 0.3 A",
                "Less than 0.3 A, because the bulb used some current first",
                "More than 0.3 A, because the motor pulls extra current",
                "Impossible to say without knowing the motor's resistance",
              ],
              answer: "Exactly 0.3 A",
              hints: [
                "There is only one loop, so all the charge must pass through every component.",
                "Recall the big idea from the last lesson: is current ever used up?",
                "If less charge flowed out of the bulb than into it, where would the extra charge go?",
              ],
              explanation:
                "In a series loop the current is **identical at every point**: 0.3 A through the battery, the bulb and the motor alike. Charge cannot be consumed or stored up inside components, so the flow rate is the same everywhere. The components do share the battery's *voltage* — that is the quantity that gets divided up, never the current.",
              skill: "Series & parallel analysis",
              difficulty: 1,
              misconception: "Believing components earlier in the loop use up current, leaving less for later components.",
            },
            {
              id: "spc-q3",
              type: "numeric",
              prompt: "A 3 Ω resistor and a 5 Ω resistor are connected in series. What is the total resistance of the pair? Give your answer in ohms.",
              answer: "8",
              hints: [
                "In series, the charge must struggle through one resistor and then the other.",
                "Opposition after opposition means the resistances combine in the simplest possible way.",
                "Add 3 and 5.",
              ],
              explanation:
                "Resistances in series simply **add**: 3 + 5 = **8 Ω**. The charge has no choice but to pass through both oppositions one after the other, so the total opposition is the sum. This is why adding more bulbs in series makes them all dimmer — every extra component raises the total resistance and shrinks the current.",
              skill: "Series & parallel analysis",
              difficulty: 2,
            },
            {
              id: "spc-q4",
              type: "numeric",
              prompt: "Two **identical** bulbs are connected in series across a 12 V battery. What is the voltage across each bulb? Give your answer in volts.",
              answer: "6",
              hints: [
                "In a series circuit, the battery's voltage is shared between the components.",
                "The bulbs are identical, so each takes an equal share.",
                "Split 12 into two equal parts.",
              ],
              explanation:
                "In series, the supply voltage is **shared** among the components, and identical components take equal shares: 12 / 2 = **6 V** each. Check: the individual voltages must add back up to the battery voltage, and 6 + 6 = 12 V. ✓ If the bulbs were not identical, the one with more resistance would take the larger share.",
              skill: "Series & parallel analysis",
              difficulty: 2,
              misconception: "Giving each series bulb the full 12 V, confusing the series rule with the parallel rule.",
            },
            {
              id: "spc-q5",
              type: "mcq",
              prompt: "**Predict first:** one bulb connected to a battery glows with normal brightness. A second identical bulb is now added *in parallel* with the first. How brightly does each bulb glow?",
              choices: [
                "Each glows as brightly as the original single bulb",
                "Each glows at half the original brightness",
                "The first glows normally and the second stays dark",
                "Both glow brighter than the original single bulb",
              ],
              answer: "Each glows as brightly as the original single bulb",
              hints: [
                "Brightness depends on the voltage across a bulb and the current through it.",
                "In parallel, ask what voltage each branch receives from the battery.",
                "Each branch is its own complete loop with the battery, unaffected by the other branch.",
              ],
              explanation:
                "Each parallel branch receives the **full battery voltage**, so each bulb experiences exactly the same conditions as the original single bulb and glows just as brightly. The battery pays the price: it must now supply twice the total current, so it drains roughly twice as fast. The *half brightness* answer is the classic misconception — it wrongly applies the series sharing rule to a parallel circuit.",
              skill: "Circuit prediction",
              difficulty: 3,
              misconception: "Assuming parallel bulbs share the supply and therefore glow dimmer.",
            },
            {
              id: "spc-q6",
              type: "mcq",
              prompt: "Why are the lights and sockets in a house wired in **parallel** rather than in series?",
              choices: [
                "Each device gets the full mains voltage and can be switched on and off independently",
                "Parallel wiring uses no current, so it is free to run",
                "Parallel wiring makes the voltage add up, giving more power",
                "It is impossible to build a series circuit with more than two devices",
              ],
              answer: "Each device gets the full mains voltage and can be switched on and off independently",
              hints: [
                "Think about what would happen to your bedroom light if the kettle were switched off in a series house.",
                "Appliances are designed to run on the full mains voltage. Which layout delivers that to every device?",
                "In parallel, each branch is its own independent loop with the supply.",
              ],
              explanation:
                "Parallel wiring gives every branch the **full supply voltage**, which appliances are designed for, and makes each branch independent — switching off the kettle does not darken the lights, and one failed device does not stop the rest. Series wiring would share the voltage out, dim everything as more devices switched on, and cut the whole house off whenever one component failed.",
              skill: "Series & parallel analysis",
              difficulty: 2,
              misconception: "Thinking parallel circuits boost voltage or somehow consume no current.",
            },
            {
              id: "spc-q7",
              type: "numeric",
              prompt: "A series circuit contains a 12 V battery, a 2 Ω resistor and a 4 Ω resistor. Calculate the current flowing in the circuit. Give your answer in amps.",
              answer: "2",
              hints: [
                "Start by combining the two resistances — remember the series rule for resistance.",
                "Once you have the total resistance, use I = V / R with the battery voltage.",
                "Add 2 and 4 to get the total resistance, then divide 12 by that total.",
              ],
              explanation:
                "First find the total resistance: in series, resistances add, so R = 2 + 4 = 6 Ω. Then apply I = V / R: I = 12 / 6 = **2 A**. Because it is a series loop, this same 2 A flows through both resistors. Bonus check: the resistors take 4 V and 8 V respectively, which add to the battery's 12 V. ✓",
              skill: "Ohm's law calculations",
              difficulty: 3,
              misconception: "Using only one resistor's value in the calculation instead of the combined total.",
            },
            {
              id: "spc-q8",
              type: "text",
              prompt: "In which type of circuit does the current from the battery split between different branches? (One word.)",
              answer: "parallel",
              acceptable: ["Parallel", "parallel circuit", "a parallel circuit"],
              hints: [
                "Splitting requires the charge to have more than one possible route.",
                "In the other type of circuit, there is only a single loop, so nothing can split.",
                "This is the layout used for the wiring in your home.",
              ],
              explanation:
                "Current splits between branches in a **parallel** circuit, where junctions give the charge a choice of routes; it recombines where the branches meet again. The current entering any junction always equals the current leaving it — no charge is ever lost. In a series circuit there are no junctions, so the current is the same at every point.",
              skill: "Circuit prediction",
              difficulty: 1,
            },
          ],
          vocabulary: [
            { term: "series circuit", definition: "A circuit with all components in a single loop, giving the charge exactly one path." },
            { term: "parallel circuit", definition: "A circuit where the wiring splits into branches, giving the charge more than one path back to the battery." },
            { term: "branch", definition: "One of the separate paths in a parallel circuit; each branch receives the full supply voltage." },
            { term: "ammeter", definition: "A meter connected in series that measures current in amperes." },
            { term: "voltmeter", definition: "A meter connected across (in parallel with) a component to measure the voltage in volts." },
          ],
        },
      ],
    },
    {
      id: "cells-living-things",
      title: "Cells & Living Things",
      description:
        "**Big Scientific Question:** You are built from roughly thirty trillion cells, yet you began life as a single one — so how do units far too small to see team up to build something as complex as a living, breathing human? In this unit you will look inside animal and plant cells, discover exactly what makes them different, and follow the journey from one tiny cell all the way up to a whole working body.",
      color: "#f472b6",
      band: "g6-8",
      lessons: [
        {
          id: "cells-organisation",
          title: "Cells & organisation",
          minutes: 20,
          objectives: [
            "Describe the main parts of animal and plant cells and state the function of each",
            "Identify the structures found only in plant cells and explain what they do",
            "Describe how cells are organised into tissues, organs and organ systems",
            "Explain how the shape of a specialised cell is suited to the job it does",
          ],
          sections: [
            {
              kind: "concept",
              title: "Life's smallest building block",
              body:
                "Every living thing — a blade of grass, a blue whale, the bacteria on your hands, *you* — is built from **cells**. A cell is the smallest unit that can be called alive, and most are far too small to see without a microscope. This single idea is one of the most powerful in all of biology: it tells us that an organism as complex as a human is really a community of tiny living units working together.\n\nSome living things, such as bacteria and amoebae, are made of just *one* cell. Others, like plants and animals, are **multicellular**, built from billions or even trillions of cells. Whatever the organism, most of its cells share a common toolkit of parts, called **organelles**, each doing a particular job.\n\nThe **nucleus** is the control centre: it holds the genetic instructions (DNA) that tell the cell what to do. The jelly-like **cytoplasm** is where most of the cell's chemical reactions happen, and it is wrapped in a thin **cell membrane** that controls what enters and leaves. Tiny sausage-shaped **mitochondria** release the energy the cell needs by carrying out respiration.",
            },
            {
              kind: "concept",
              title: "What makes a plant cell different",
              body:
                "Plant cells contain everything an animal cell has — nucleus, cytoplasm, cell membrane and mitochondria — *plus* three extra features that animal cells never have.\n\nThe first is a tough **cell wall** made of cellulose, sitting just outside the membrane. It gives the cell a fixed shape and stops it bursting, which is part of why a plant can stand upright without a skeleton. The second is a set of green **chloroplasts**, which capture light energy and use it to make food during photosynthesis; their green colour comes from the pigment chlorophyll. The third is a large, permanent **vacuole** filled with cell sap, which pushes outwards on the cell wall and helps keep the plant firm.\n\nA quick way to tell the two apart under a microscope: a boxy, regular shape with a green tint is almost certainly a plant cell. Animal cells tend to have rounder, more irregular outlines because they have no rigid wall to hold their shape.",
            },
            {
              kind: "example",
              title: "Worked example: naming a mystery cell",
              body:
                "A student looks at an unknown cell and records three observations: a *regular, boxy shape*, some *green colour in small round structures*, and a *thick outer boundary*. Which type of cell is it? Let us reason from the evidence rather than guess.\n\n*Step 1:* the green round structures are **chloroplasts**, and only plant cells have these. *Step 2:* the thick outer boundary is a **cell wall**, again found only in plant cells. *Step 3:* the boxy, regular shape is exactly what a cell wall produces. Three clues, all pointing the same way — this is a **plant cell**.\n\nThe method matters more than the answer. You match each observation to the structure that explains it, then let the evidence decide. Had the cell been round, with no wall and no chloroplasts, the very same reasoning would have pointed to an animal cell instead.",
            },
            {
              kind: "tip",
              title: "Misconception alert: plant cells still have mitochondria",
              body:
                "Here is a trap that catches many students. Because plant cells make their own food using chloroplasts, it is tempting to conclude they have no need for mitochondria. This is wrong: **plant cells contain mitochondria too**, and they respire just like animal cells to release the energy stored in that food.\n\nA second common slip is imagining that every cell looks like the same tidy diagram. In reality, cells are **specialised** for their jobs: a nerve cell is long and thin to carry signals, a red blood cell is packed with haemoglobin and has even lost its nucleus to carry more oxygen, and a root hair cell has a long extension to absorb water. Whenever you meet an unfamiliar cell, ask yourself: *what job does this shape help it do?*",
            },
            {
              kind: "realworld",
              title: "From a single cell to a whole body",
              body:
                "A single cell can do a lot, but a whole plant or animal needs its cells to specialise and team up. This teamwork is organised into neat levels. Similar cells that do the same job group together into a **tissue** — for example, muscle tissue is made of many muscle cells that contract together.\n\nDifferent tissues then combine to form an **organ**, a structure that carries out a particular function. Your stomach is an organ built from muscle tissue, lining tissue and more, all working together to digest food. Organs that cooperate on a bigger task form an **organ system**, such as the digestive system, and all the systems together make up the whole **organism**.\n\nThe order runs: **cell to tissue to organ to organ system to organism**. The same pattern appears in plants, where leaf cells build leaf tissue, which builds a leaf. Recognising which level you are looking at is a skill you will use again and again in biology.",
            },
          ],
          questions: [
            {
              id: "sc-cell-q1",
              type: "mcq",
              prompt: "State which part of a cell controls its activities and contains the genetic instructions.",
              choices: ["The nucleus", "The cytoplasm", "The cell membrane", "The mitochondria"],
              answer: "The nucleus",
              hints: [
                "This part is often called the cell's control centre.",
                "It stores the DNA that tells the cell what to do.",
                "It is usually drawn as a large, dark circle near the middle of the cell.",
              ],
              explanation:
                "The **nucleus** controls the cell's activities and holds its genetic material (DNA). The cytoplasm is where reactions happen, the cell membrane controls what enters and leaves, and the mitochondria release energy — each important, but only the nucleus acts as the control centre.",
              skill: "Cell structure & function",
              difficulty: 1,
              misconception: "Confusing the nucleus with the whole cell, or mixing up the roles of the organelles.",
            },
            {
              id: "sc-cell-q2",
              type: "mcq",
              prompt: "Describe the main job of the mitochondria in a cell.",
              choices: [
                "They release energy from food through respiration",
                "They make food using light in photosynthesis",
                "They control what enters and leaves the cell",
                "They give the cell a fixed, rigid shape",
              ],
              answer: "They release energy from food through respiration",
              hints: [
                "Think about which organelle supplies the energy a cell needs to work.",
                "It carries out respiration, not photosynthesis.",
                "Muscle cells, which need lots of energy, are especially rich in these organelles.",
              ],
              explanation:
                "**Mitochondria** are the site of respiration, the process that releases energy from food so the cell can use it. Making food using light is the job of chloroplasts; controlling entry and exit is the membrane's job; and giving a rigid shape is the cell wall's job.",
              skill: "Cell structure & function",
              difficulty: 1,
              misconception: "Muddling respiration (in mitochondria) with photosynthesis (in chloroplasts).",
            },
            {
              id: "sc-cell-q3",
              type: "mcq",
              prompt: "State the correct order of the levels of organisation, from smallest to largest.",
              choices: [
                "Cell, tissue, organ, organ system",
                "Organ, cell, tissue, organ system",
                "Tissue, cell, organ system, organ",
                "Cell, organ, tissue, organ system",
              ],
              answer: "Cell, tissue, organ, organ system",
              hints: [
                "Start with the smallest living unit of all.",
                "Similar cells group into a tissue before anything larger is built.",
                "Several tissues make an organ, and several organs make a system.",
              ],
              explanation:
                "The levels build up in the order **cell to tissue to organ to organ system** (and finally to the whole organism). Cells group into tissues, tissues combine into organs, and organs cooperate as organ systems. Getting this sequence the right way round is a common exam requirement.",
              skill: "Levels of organisation",
              difficulty: 1,
              misconception: "Placing organs or tissues before cells, rather than building up from the smallest unit.",
            },
            {
              id: "sc-cell-q4",
              type: "mcq",
              prompt: "A student examines a cell and sees a cell wall, several green chloroplasts and a large permanent vacuole. Explain what type of cell this must be.",
              choices: [
                "A plant cell, because these three structures are found only in plant cells",
                "An animal cell, because animal cells have the most organelles",
                "A bacterial cell, because only bacteria have chloroplasts",
                "It is impossible to decide from these clues",
              ],
              answer: "A plant cell, because these three structures are found only in plant cells",
              hints: [
                "Ask which of these structures an animal cell would never have.",
                "Chloroplasts, a cellulose cell wall and a permanent vacuole all point the same way.",
                "These are exactly the three extras that plant cells add to the basic toolkit.",
              ],
              explanation:
                "A **plant cell** is the only type with all three of these features together: a cellulose cell wall, chloroplasts and a large permanent vacuole. Animal cells have none of them. Matching each observed structure to the cell type that has it lets you identify the cell with confidence.",
              skill: "Plant vs animal cells",
              difficulty: 2,
              misconception: "Assuming any cell with lots of structures must be an animal cell.",
            },
            {
              id: "sc-cell-q5",
              type: "text",
              prompt: "Name the green structure in a plant cell where photosynthesis takes place. (One word.)",
              answer: "chloroplast",
              acceptable: ["chloroplasts", "Chloroplast", "Chloroplasts"],
              hints: [
                "This structure is found only in plant cells, never in animal cells.",
                "It contains the green pigment chlorophyll, which gives leaves their colour.",
                "Its name shares its first part with the word *chlorophyll*.",
              ],
              explanation:
                "Photosynthesis happens in the **chloroplast**, which uses the green pigment chlorophyll to capture light energy and turn it into food. Because animal cells cannot make their own food, they have no chloroplasts — this is one of the clearest differences between the two cell types.",
              skill: "Plant vs animal cells",
              difficulty: 2,
            },
            {
              id: "sc-cell-q6",
              type: "mcq",
              prompt: "The stomach is made from muscle tissue, lining tissue and other tissues working together to digest food. State which level of organisation the stomach best represents.",
              choices: ["An organ", "A single cell", "A tissue", "An organism"],
              answer: "An organ",
              hints: [
                "The clue is that several different tissues are working together.",
                "One tissue on its own is not enough to reach this level.",
                "Think about what you call the heart, the lungs or the stomach.",
              ],
              explanation:
                "The stomach is an **organ**: a structure made from several different tissues that work together to carry out a function, in this case digestion. A tissue is only one type of cell grouped together, while an organism is the entire living thing built from many organ systems.",
              skill: "Levels of organisation",
              difficulty: 2,
              misconception: "Calling a whole organ a tissue, or jumping straight to organ system.",
            },
            {
              id: "sc-cell-q7",
              type: "numeric",
              prompt: "A microscope has a ×10 eyepiece lens and a ×40 objective lens in use. Calculate the total magnification. Give your answer as a whole number.",
              answer: "400",
              acceptable: ["x400", "×400", "400x"],
              hints: [
                "Total magnification combines the two lenses working together.",
                "You find it by multiplying the two magnifications, not adding them.",
                "Multiply 10 by 40.",
              ],
              explanation:
                "Total magnification = eyepiece magnification × objective magnification = 10 × 40 = **400**. So the cell appears 400 times larger than its real size. Adding the two figures (giving 50) is a common error — the lenses multiply their effects, they do not add them.",
              skill: "Cell structure & function",
              difficulty: 2,
              misconception: "Adding the two lens magnifications instead of multiplying them.",
            },
            {
              id: "sc-cell-q8",
              type: "mcq",
              prompt: "A red blood cell has no nucleus and is packed full of haemoglobin. Explain how this structure suits its function.",
              choices: [
                "Losing the nucleus leaves more room for haemoglobin, so the cell can carry more oxygen",
                "Without a nucleus the cell can photosynthesise and make its own oxygen",
                "The missing nucleus lets the cell divide far more quickly",
                "The haemoglobin makes the cell rigid so it never changes shape",
              ],
              answer: "Losing the nucleus leaves more room for haemoglobin, so the cell can carry more oxygen",
              hints: [
                "A red blood cell's whole purpose is to carry oxygen around the body.",
                "Haemoglobin is the substance that grabs and holds oxygen.",
                "Ask what removing the nucleus frees up space for.",
              ],
              explanation:
                "A red blood cell is **specialised** for carrying oxygen. Dropping the nucleus frees up extra space, which is filled with **haemoglobin** — the pigment that binds oxygen — so each cell can carry as much oxygen as possible. This is a classic example of a cell's structure being shaped by its job.",
              skill: "Cell structure & function",
              difficulty: 3,
              misconception: "Thinking cells without a nucleus can make food or divide, rather than simply carrying more cargo.",
            },
            {
              id: "sc-cell-q9",
              type: "mcq",
              prompt: "A student claims: *plant cells make their own food, so they do not contain any mitochondria.* Evaluate this claim.",
              choices: [
                "It is incorrect: plant cells contain mitochondria and respire to release energy from their food",
                "It is correct: chloroplasts do the job of mitochondria in plants",
                "It is correct: only animal cells ever need to respire",
                "It is partly correct: plant cells lose their mitochondria in daylight",
              ],
              answer: "It is incorrect: plant cells contain mitochondria and respire to release energy from their food",
              hints: [
                "Making food and releasing energy from food are two different processes.",
                "Chloroplasts build food; something else must release the energy stored in it.",
                "Both plant and animal cells need to respire every hour of the day and night.",
              ],
              explanation:
                "The claim is **incorrect**. Plant cells do make food in their chloroplasts, but they still need **mitochondria** to respire and release the energy from that food. Photosynthesis and respiration are separate processes, so plant cells run both — they contain chloroplasts *and* mitochondria.",
              skill: "Plant vs animal cells",
              difficulty: 3,
              misconception: "Believing photosynthesis replaces respiration, so plant cells have no mitochondria.",
            },
          ],
          vocabulary: [
            { term: "cell", definition: "The smallest unit of a living thing; all organisms are built from one or more cells." },
            { term: "nucleus", definition: "The organelle that controls the cell's activities and contains its genetic material (DNA)." },
            { term: "mitochondria", definition: "Organelles where respiration takes place, releasing energy from food for the cell to use." },
            { term: "chloroplast", definition: "A green organelle, found only in plant cells, where photosynthesis makes food using light." },
            { term: "cell wall", definition: "A tough cellulose layer outside the membrane of a plant cell that gives it shape and support." },
            { term: "tissue", definition: "A group of similar cells working together to carry out a particular job." },
          ],
        },
        {
          id: "human-body",
          title: "The human body",
          minutes: 22,
          objectives: [
            "Describe the function of the digestive, circulatory and respiratory systems",
            "Explain how the small intestine and the alveoli are adapted for exchange",
            "Describe the roles of arteries, veins, the heart and haemoglobin",
            "Explain how the three systems work together to supply the body's cells",
          ],
          sections: [
            {
              kind: "concept",
              title: "The digestive system: breaking food down",
              body:
                "The food you eat is made of large, insoluble molecules that are far too big to pass into your blood. The job of the **digestive system** is to break this food down into small, soluble molecules that *can* be absorbed and carried to your cells.\n\nThis breakdown happens in two ways. *Mechanical* digestion physically crushes food — your teeth chew it and your stomach churns it. *Chemical* digestion uses **enzymes**, which are biological catalysts that speed up the breakdown of large molecules into small ones. Food follows a one-way route: mouth, oesophagus, stomach, and then the long **small intestine**, where the digested nutrients are absorbed.\n\nThe small intestine is beautifully adapted for absorption. Its inner wall is folded into millions of tiny finger-like projections called **villi**, which together give an enormous **surface area**. The larger the surface, the faster nutrients can pass into the blood — a design idea you will see again in the lungs.",
            },
            {
              kind: "concept",
              title: "The circulatory system: the body's transport network",
              body:
                "Once food is digested and oxygen is breathed in, they still have to reach every one of your cells. That delivery job belongs to the **circulatory system**: the heart, the blood and the blood vessels.\n\nThe **heart** is a muscular pump that pushes blood around the body. Blood travels in three kinds of vessel. **Arteries** carry blood *away* from the heart at high pressure; **veins** carry blood *back* towards the heart; and tiny **capillaries** link the two, with walls just one cell thick so that oxygen and nutrients can pass easily into the surrounding cells.\n\nThe blood itself is a clever cargo carrier. Red blood cells contain a red pigment called **haemoglobin**, which picks up oxygen in the lungs and releases it wherever the body needs it. The same bloodstream collects the waste carbon dioxide your cells produce and carries it back to the lungs to be breathed out.",
            },
            {
              kind: "concept",
              title: "The respiratory system: getting oxygen in",
              body:
                "Your cells need a constant supply of oxygen to release energy from food, and they must get rid of the waste gas carbon dioxide. Managing this swap of gases is the task of the **respiratory system**.\n\nWhen you breathe in, air travels down the windpipe into two **lungs**, ending in millions of tiny air sacs called **alveoli**. This is where **gas exchange** happens: oxygen passes from the air in the alveoli into the blood, while carbon dioxide passes the other way, out of the blood and into the air ready to be breathed out.\n\nThe alveoli are superbly designed for the task. Like the villi of the small intestine, they provide a huge **surface area**; their walls are extremely thin and moist; and they are wrapped in capillaries. All three features make the exchange of gases fast and efficient — a recurring theme in biology is that good exchange surfaces are thin and have a large area.",
            },
            {
              kind: "example",
              title: "Worked example: one oxygen molecule's journey",
              body:
                "Let us follow a single oxygen molecule from the air to a working muscle cell, using all three systems at once.\n\n*Step 1:* you breathe in, and the molecule reaches an **alveolus** in the lung (respiratory system). *Step 2:* it diffuses across the thin alveolar wall into the blood, where **haemoglobin** in a red blood cell picks it up (circulatory system). *Step 3:* the heart pumps that blood through arteries and into the capillaries feeding a muscle. *Step 4:* the oxygen is released, diffuses into a muscle cell, and is used in its mitochondria to release energy — energy that lets the muscle contract.\n\nNotice how the systems hand off to one another like runners in a relay. The respiratory system loads the oxygen, the circulatory system transports it, and meanwhile the digestive system has supplied the glucose that same cell burns. No single system could keep you alive on its own.",
            },
            {
              kind: "tip",
              title: "Misconception alert: we do not breathe out all the oxygen",
              body:
                "Many people believe we breathe in oxygen and breathe out pure carbon dioxide, as if the two gases swapped completely. The real numbers tell a different story. Inhaled air is about 21% oxygen; exhaled air still contains roughly **16% oxygen** and only about 4% carbon dioxide.\n\nWhy does this matter? It explains why *rescue breaths* in first aid work — the air you breathe out still holds plenty of oxygen for someone else. Your lungs only ever take a fraction of the oxygen from each breath. Whenever a question mentions breathing, resist the tidy but false idea of a total swap: exhaled air is simply *lower* in oxygen and *higher* in carbon dioxide than the air you breathed in.",
            },
          ],
          questions: [
            {
              id: "sc-body-q1",
              type: "mcq",
              prompt: "State the main function of the digestive system.",
              choices: [
                "To break large, insoluble food molecules into small, soluble ones that can be absorbed",
                "To pump blood carrying food around the whole body",
                "To exchange oxygen and carbon dioxide with the air",
                "To create brand-new food molecules from nothing",
              ],
              answer: "To break large, insoluble food molecules into small, soluble ones that can be absorbed",
              hints: [
                "Think about why food has to be broken down before it can enter the blood.",
                "The key words are *large and insoluble* becoming *small and soluble*.",
                "Pumping blood and exchanging gases are the jobs of two other systems.",
              ],
              explanation:
                "The digestive system **breaks large, insoluble food molecules into small, soluble ones** that can be absorbed into the blood and delivered to the cells. Pumping blood is the circulatory system's job and exchanging gases is the respiratory system's — and no system ever creates food from nothing.",
              skill: "Digestive system",
              difficulty: 1,
              misconception: "Thinking digestion creates food, rather than breaking existing food into absorbable pieces.",
            },
            {
              id: "sc-body-q2",
              type: "mcq",
              prompt: "State which type of blood vessel carries blood away from the heart.",
              choices: ["Arteries", "Veins", "Capillaries", "Alveoli"],
              answer: "Arteries",
              hints: [
                "You need the vessels that carry blood at the highest pressure.",
                "Remember: *A* for artery, *A* for away from the heart.",
                "Veins do the opposite job, and alveoli are not blood vessels at all.",
              ],
              explanation:
                "**Arteries** carry blood *away* from the heart, usually at high pressure. Veins return blood *towards* the heart, capillaries link the two and allow exchange with cells, and alveoli are air sacs in the lungs, not blood vessels. The memory aid *Artery = Away* is worth keeping.",
              skill: "Circulatory system",
              difficulty: 1,
              misconception: "Swapping arteries and veins, or thinking alveoli are a kind of blood vessel.",
            },
            {
              id: "sc-body-q3",
              type: "mcq",
              prompt: "The small intestine is lined with millions of tiny villi. Explain how this feature helps the small intestine do its job.",
              choices: [
                "The villi give a very large surface area, so digested food is absorbed quickly",
                "The villi make more enzymes to speed up chemical digestion",
                "The villi pump blood faster through the intestine wall",
                "The villi store extra food for later use",
              ],
              answer: "The villi give a very large surface area, so digested food is absorbed quickly",
              hints: [
                "The job of the small intestine is absorbing digested food into the blood.",
                "Think about what millions of tiny folds do to the amount of surface available.",
                "The bigger the surface, the more food can be absorbed at once.",
              ],
              explanation:
                "The villi hugely increase the **surface area** of the small intestine, so digested food can be absorbed into the blood much faster. A large surface area is a feature shared by the best exchange surfaces in the body — the alveoli in the lungs work in exactly the same way.",
              skill: "Digestive system",
              difficulty: 2,
              misconception: "Assuming villi make enzymes or pump blood, rather than increasing surface area for absorption.",
            },
            {
              id: "sc-body-q4",
              type: "text",
              prompt: "Name the tiny air sacs in the lungs where gas exchange takes place. (One word, plural.)",
              answer: "alveoli",
              acceptable: ["alveolus", "Alveoli", "the alveoli", "air sacs"],
              hints: [
                "There are hundreds of millions of these at the very ends of the airways.",
                "This is where oxygen enters the blood and carbon dioxide leaves it.",
                "Each one is a microscopic sac wrapped in capillaries.",
              ],
              explanation:
                "Gas exchange happens in the **alveoli**, the tiny air sacs at the ends of the airways. Their thin, moist walls and enormous combined surface area let oxygen diffuse into the blood and carbon dioxide diffuse out quickly and efficiently.",
              skill: "Respiratory & gas exchange",
              difficulty: 2,
            },
            {
              id: "sc-body-q5",
              type: "numeric",
              prompt: "A person's heart beats 72 times every minute while resting. Calculate how many times it beats in 5 minutes. Give your answer as a whole number.",
              answer: "360",
              acceptable: ["360 beats"],
              hints: [
                "You want the total number of beats over several minutes.",
                "Each minute adds another 72 beats.",
                "Multiply 72 by 5.",
              ],
              explanation:
                "Beats in 5 minutes = 72 × 5 = **360**. The heart is a tireless pump: even at a resting rate this adds up to over 100,000 beats a day, pushing blood to every cell without ever stopping to rest.",
              skill: "Circulatory system",
              difficulty: 2,
            },
            {
              id: "sc-body-q6",
              type: "mcq",
              prompt: "During gas exchange in the lungs, oxygen moves from the air into the blood. State which gas moves the other way, out of the blood and into the air.",
              choices: ["Carbon dioxide", "Nitrogen", "Hydrogen", "Water vapour only"],
              answer: "Carbon dioxide",
              hints: [
                "Think about the waste gas your cells produce when they release energy.",
                "It is the gas that builds up in the blood and must be removed.",
                "It is the gas that makes limewater turn cloudy.",
              ],
              explanation:
                "**Carbon dioxide** is the waste gas produced when cells respire, and it moves out of the blood into the alveoli to be breathed out. So gas exchange is a two-way swap: oxygen in, carbon dioxide out. Nitrogen is breathed in and out largely unchanged and takes no useful part in the exchange.",
              skill: "Respiratory & gas exchange",
              difficulty: 1,
              misconception: "Forgetting that gas exchange works both ways, not just oxygen moving in.",
            },
            {
              id: "sc-body-q7",
              type: "mcq",
              prompt: "A student says: *the air we breathe out contains no oxygen at all.* Evaluate this statement using what you know about breathing.",
              choices: [
                "It is incorrect: exhaled air still contains about 16% oxygen, less than inhaled air but far from none",
                "It is correct: the lungs remove every last bit of oxygen from each breath",
                "It is correct: exhaled air is pure carbon dioxide",
                "It cannot be judged, because the oxygen content of air never changes",
              ],
              answer: "It is incorrect: exhaled air still contains about 16% oxygen, less than inhaled air but far from none",
              hints: [
                "Think about why rescue breaths can keep another person alive.",
                "The lungs only ever take a fraction of the oxygen from each breath.",
                "Compare inhaled air at about 21% oxygen with exhaled air.",
              ],
              explanation:
                "The statement is **incorrect**. Inhaled air is about 21% oxygen and exhaled air is still roughly 16% oxygen — lower, but nowhere near zero. This is exactly why rescue breaths work in first aid. Breathing is not a total swap of oxygen for carbon dioxide; it simply lowers the oxygen and raises the carbon dioxide a little.",
              skill: "Respiratory & gas exchange",
              difficulty: 3,
              misconception: "Believing the lungs strip out all the oxygen, so exhaled air is pure carbon dioxide.",
            },
            {
              id: "sc-body-q8",
              type: "mcq",
              prompt: "A sprinter's leg muscles suddenly need much more glucose and oxygen. Analyse how the body's systems work together to meet this demand.",
              choices: [
                "The digestive system supplies glucose, the respiratory system takes in oxygen, and the circulatory system delivers both to the muscles",
                "The muscles make their own glucose and oxygen, so no other system is needed",
                "Only the respiratory system is involved, because muscles need oxygen and nothing else",
                "The circulatory system creates extra oxygen to send to the muscles",
              ],
              answer: "The digestive system supplies glucose, the respiratory system takes in oxygen, and the circulatory system delivers both to the muscles",
              hints: [
                "Muscles releasing energy need two supplies: glucose and oxygen.",
                "Think about which system provides each supply, and which one does the delivery.",
                "No system can create oxygen or glucose from nothing — they only supply and transport.",
              ],
              explanation:
                "Releasing energy in the muscles needs both glucose and oxygen. The **digestive** system provides glucose from food, the **respiratory** system takes in oxygen, and the **circulatory** system pumps blood to carry both to the muscle cells (and to remove the waste carbon dioxide). The three systems depend on one another completely — no one system could do it alone.",
              skill: "Circulatory system",
              difficulty: 3,
              misconception: "Thinking a single system acts alone, or that oxygen is created inside the body.",
            },
          ],
          vocabulary: [
            { term: "enzyme", definition: "A biological catalyst that speeds up the breakdown of large food molecules during digestion." },
            { term: "villi", definition: "Tiny finger-like folds lining the small intestine that give a huge surface area for absorbing food." },
            { term: "artery", definition: "A blood vessel that carries blood away from the heart, usually at high pressure." },
            { term: "vein", definition: "A blood vessel that carries blood back towards the heart." },
            { term: "alveoli", definition: "The tiny air sacs in the lungs where oxygen and carbon dioxide are exchanged with the blood." },
            { term: "haemoglobin", definition: "The red pigment in red blood cells that picks up oxygen in the lungs and releases it to the body's cells." },
          ],
        },
      ],
    },
    {
      id: "forces-energy",
      title: "Forces & Energy",
      description:
        "**Big Scientific Question:** Why does a ball you throw eventually stop, while a spacecraft can drift for years with its engines off — and where does all that movement *energy* actually go? In this unit you will predict how forces change motion, calculate speed like a scientist, and follow energy as it shifts from store to store without ever being created or destroyed.",
      color: "#fb923c",
      band: "g6-8",
      lessons: [
        {
          id: "forces-motion",
          title: "Forces & motion",
          minutes: 20,
          objectives: [
            "Describe what forces do and distinguish balanced from unbalanced forces",
            "Explain the effect of balanced and unbalanced forces on an object's motion",
            "Calculate speed using speed = distance ÷ time and rearrange it",
            "Describe the effects of friction, gravity and air resistance in everyday situations",
          ],
          sections: [
            {
              kind: "concept",
              title: "Forces change how things move",
              body:
                "A **force** is simply a push or a pull. You cannot see a force, but you can always see what it *does*: forces can make an object speed up, slow down, change direction or change shape. Forces are measured in **newtons** (N) using a device called a newton meter.\n\nUsually several forces act on an object at once, and what matters is whether they are balanced. When the forces are **balanced**, they cancel out and the object's motion does not change: a stationary object stays still, and a moving object keeps going at a steady speed in a straight line. When the forces are **unbalanced**, there is an overall push in one direction, and the object's motion *changes* — it speeds up, slows down or turns.\n\nPicture a tug-of-war. While both teams pull equally hard, the rope does not move: the forces are balanced. The moment one team pulls harder, the forces become unbalanced and the rope shoots towards the stronger side. Every change in motion, anywhere, is the fingerprint of an unbalanced force.",
            },
            {
              kind: "concept",
              title: "Two everyday forces: friction and gravity",
              body:
                "Two forces shape almost everything you do. **Friction** acts between surfaces that rub together, and it always acts to *oppose* motion — it tries to slow moving things down. Friction can be a nuisance, wearing out shoes and machine parts, but it is also essential: without it your feet could not grip the ground and a car's brakes would not work.\n\n**Gravity** is a force of attraction that pulls objects towards each other. On Earth, gravity pulls everything downwards towards the centre of the planet, and the size of this pull on an object is called its **weight**. It is gravity that makes a dropped ball fall and keeps you pressed into your chair.\n\nA close relative is **air resistance**, a kind of friction between an object and the air it moves through. It is why a feather drifts down slowly while a stone plummets, and why parachutes work: a large parachute catches a lot of air, greatly increasing the air resistance and slowing a skydiver to a safe landing speed.",
            },
            {
              kind: "concept",
              title: "How fast? Measuring speed",
              body:
                "**Speed** tells you how quickly something moves — how much distance it covers in a certain time. It is calculated with one of the most useful relationships in physics:\n\n**speed = distance ÷ time**\n\nIf distance is measured in metres and time in seconds, speed comes out in **metres per second** (m/s). For example, a cyclist who covers 100 metres in 20 seconds is travelling at 100 ÷ 20 = 5 m/s. The same relationship can be rearranged: distance = speed × time, and time = distance ÷ speed, so knowing any two quantities lets you find the third.\n\nEveryday speeds are often given in kilometres per hour (km/h) instead — a car's speedometer, for instance. Whatever the units, the idea is identical: a bigger speed means more distance covered in every second of travel.",
            },
            {
              kind: "example",
              title: "Worked example: calculating and rearranging speed",
              body:
                "A train travels 3000 metres in 120 seconds. First, what is its speed? Using speed = distance ÷ time, speed = 3000 ÷ 120 = **25 m/s**.\n\nNow suppose you know a car travels at 15 m/s and you want the *distance* it covers in 8 seconds. Rearrange the relationship so distance is on its own: distance = speed × time = 15 × 8 = **120 m**. And to find a *time*, rearrange once more: time = distance ÷ speed.\n\nThe method is always the same three steps: write the relationship, rearrange it so the unknown is by itself, then substitute the numbers. Doing it in that order stops you mixing up which quantity to divide by — a mistake that is easy to make under exam pressure.",
            },
            {
              kind: "tip",
              title: "Misconception alert: moving does not need a constant push",
              body:
                "It feels obvious that a moving object needs a continuous force to keep it moving — push a book across a table and it soon stops. But this idea is wrong, and seeing why will sharpen your thinking about forces.\n\nThe book stops only because **friction** pushes back on it. Remove the friction and the story changes completely. A puck on smooth ice glides a long way; a spacecraft coasting through the near-emptiness of space, with almost no friction, keeps moving at a steady speed for years with its engines switched off. When the forces on a moving object are balanced (or there are no forces at all), it does not stop — it simply carries on at constant speed.\n\nSo the correct idea is this: a force is needed to *change* motion, not to *maintain* it. Whenever you see something slowing down, look for the unbalanced force — usually friction or air resistance — that is causing the change.",
            },
          ],
          questions: [
            {
              id: "sc-force-q1",
              type: "mcq",
              prompt: "A car is moving along a straight, level road and the forces acting on it are perfectly balanced. State what happens to its motion.",
              choices: [
                "It keeps moving at a steady speed in a straight line",
                "It slows down and quickly stops",
                "It speeds up steadily",
                "It immediately changes direction",
              ],
              answer: "It keeps moving at a steady speed in a straight line",
              hints: [
                "Balanced forces cancel each other out, so there is no overall push.",
                "If nothing pushes an object to change, its motion stays exactly as it is.",
                "A change in speed or direction would need an *unbalanced* force.",
              ],
              explanation:
                "When the forces are **balanced**, there is no overall force to change the motion, so a moving object simply keeps going at a **steady speed in a straight line**. Slowing down, speeding up or turning would each require an unbalanced force. This is one of the most important and least intuitive ideas about forces.",
              skill: "Forces & motion",
              difficulty: 1,
              misconception: "Believing a moving object must slow down unless a force keeps pushing it forward.",
            },
            {
              id: "sc-force-q2",
              type: "text",
              prompt: "State the unit in which force is measured. (One word.)",
              answer: "newton",
              acceptable: ["newtons", "Newton", "Newtons", "N"],
              hints: [
                "It is named after the famous English scientist who described gravity and motion.",
                "Its symbol is a single capital letter, N.",
                "A medium-sized apple weighs about one of these units.",
              ],
              explanation:
                "Force is measured in **newtons** (symbol N), named after Sir Isaac Newton. As a rough feel for the size of the unit, the downward pull of gravity on a small apple is about one newton, and a bag of sugar weighs roughly ten newtons.",
              skill: "Forces & motion",
              difficulty: 1,
            },
            {
              id: "sc-force-q3",
              type: "mcq",
              prompt: "State which force always acts to oppose the motion between two surfaces that are rubbing together.",
              choices: ["Friction", "Gravity", "Magnetism", "Upthrust"],
              answer: "Friction",
              hints: [
                "This force is why a ball rolling on grass slows to a stop.",
                "It acts wherever two surfaces slide against each other.",
                "It is the same force that lets your shoes grip the floor.",
              ],
              explanation:
                "**Friction** acts between surfaces that rub together and always opposes motion, so it tends to slow moving objects down. Gravity pulls objects downwards, magnetism acts between magnetic materials, and upthrust is the upward push of a fluid — none of these is the surface-rubbing force described here.",
              skill: "Friction & gravity",
              difficulty: 1,
              misconception: "Confusing friction with gravity, or thinking friction helps objects keep moving.",
            },
            {
              id: "sc-force-q4",
              type: "numeric",
              prompt: "A car travels a distance of 150 metres in 10 seconds. Calculate its speed. Give your answer in metres per second (m/s).",
              answer: "15",
              acceptable: ["15 m/s", "15 metres per second"],
              hints: [
                "Use the relationship speed = distance ÷ time.",
                "The distance is 150 m and the time is 10 s.",
                "Divide 150 by 10.",
              ],
              explanation:
                "Using speed = distance ÷ time: speed = 150 ÷ 10 = **15 m/s**. Always write the relationship first, then substitute the numbers — that habit keeps you from accidentally dividing the wrong way round. A sense-check: covering 15 metres each second for 10 seconds does give 150 metres. ✓",
              skill: "Speed calculations",
              difficulty: 2,
            },
            {
              id: "sc-force-q5",
              type: "numeric",
              prompt: "A cyclist rides at a steady speed of 8 m/s for 12 seconds. Calculate the distance travelled. Give your answer in metres.",
              answer: "96",
              acceptable: ["96 m", "96 metres"],
              hints: [
                "This time you know the speed and the time but need the distance.",
                "Rearrange speed = distance ÷ time to make distance the subject: distance = speed × time.",
                "Multiply 8 by 12.",
              ],
              explanation:
                "Rearranging speed = distance ÷ time gives distance = speed × time, so distance = 8 × 12 = **96 m**. Recognising when to multiply (finding distance) and when to divide (finding speed or time) is the key skill — always start by writing the relationship and rearranging for the unknown.",
              skill: "Speed calculations",
              difficulty: 2,
              misconception: "Dividing instead of multiplying when the unknown quantity is the distance.",
            },
            {
              id: "sc-force-q6",
              type: "mcq",
              prompt: "A skydiver opens a large parachute and immediately slows down. Explain, in terms of forces, why the parachute slows the fall.",
              choices: [
                "The parachute greatly increases air resistance, which pushes up against the downward pull of gravity",
                "The parachute switches off gravity for a while",
                "The parachute makes the skydiver lighter, so gravity pulls less",
                "The parachute adds a downward force that cancels the fall",
              ],
              answer: "The parachute greatly increases air resistance, which pushes up against the downward pull of gravity",
              hints: [
                "Air resistance is a force that acts against an object moving through the air.",
                "A large parachute catches far more air than a falling body alone.",
                "Think about which direction air resistance pushes as the skydiver falls.",
              ],
              explanation:
                "The parachute has a huge area, so it catches a lot of air and greatly increases the upward **air resistance**. This upward force now largely balances the downward pull of **gravity**, so the resultant force shrinks and the skydiver slows to a safe, steady speed. Gravity is never switched off, and the skydiver's weight does not change.",
              skill: "Friction & gravity",
              difficulty: 2,
              misconception: "Thinking a parachute reduces gravity or weight, rather than increasing the opposing air resistance.",
            },
            {
              id: "sc-force-q7",
              type: "mcq",
              prompt: "A spacecraft far out in empty space switches its engines off, yet keeps moving at a steady speed for years. Evaluate the claim that *it must be using fuel to keep moving.*",
              choices: [
                "The claim is wrong: with no forces acting, the craft simply keeps moving without any fuel",
                "The claim is right: without fuel the craft would immediately stop",
                "The claim is right: moving always uses up fuel",
                "The claim is wrong: the craft speeds up on its own without fuel",
              ],
              answer: "The claim is wrong: with no forces acting, the craft simply keeps moving without any fuel",
              hints: [
                "In deep space there is almost no friction or air resistance to slow the craft.",
                "Recall that a force is needed to *change* motion, not to keep it going.",
                "With no unbalanced force, what happens to a moving object's speed?",
              ],
              explanation:
                "The claim is **wrong**. A force is needed to *change* motion, not to maintain it. In deep space there is virtually no friction, so with no forces acting the spacecraft simply keeps gliding at a constant speed with its engines off. Fuel is only needed to speed up, slow down or change direction.",
              skill: "Forces & motion",
              difficulty: 3,
              misconception: "Believing that continuous motion requires a continuous forward force (the Aristotelian idea).",
            },
            {
              id: "sc-force-q8",
              type: "numeric",
              prompt: "A train travels a distance of 3000 metres at a steady speed of 25 m/s. Calculate how long the journey takes. Give your answer in seconds.",
              answer: "120",
              acceptable: ["120 s", "120 seconds"],
              hints: [
                "You know the distance and the speed but need the time.",
                "Rearrange speed = distance ÷ time to make time the subject: time = distance ÷ speed.",
                "Divide 3000 by 25.",
              ],
              explanation:
                "Rearranging speed = distance ÷ time gives time = distance ÷ speed, so time = 3000 ÷ 25 = **120 s**. Sense-check by working forwards: 25 metres per second for 120 seconds covers 25 × 120 = 3000 metres, which matches the question. ✓",
              skill: "Speed calculations",
              difficulty: 3,
              misconception: "Multiplying distance by speed instead of dividing, through misremembering the rearranged relationship.",
            },
          ],
          vocabulary: [
            { term: "force", definition: "A push or a pull that can change an object's speed, direction or shape; measured in newtons (N)." },
            { term: "newton", definition: "The unit of force; the gravitational pull on a small apple is about one newton." },
            { term: "balanced forces", definition: "Forces on an object that cancel out, so its motion does not change." },
            { term: "unbalanced forces", definition: "Forces that do not cancel, giving an overall push that changes an object's motion." },
            { term: "friction", definition: "A force between surfaces rubbing together that always acts to oppose motion." },
            { term: "gravity", definition: "A force of attraction that pulls objects together; on Earth it pulls everything downwards, giving objects their weight." },
          ],
        },
        {
          id: "energy-transfers",
          title: "Energy transfers",
          minutes: 22,
          objectives: [
            "Name the main energy stores and describe how energy is transferred between them",
            "State the principle of conservation of energy",
            "Describe useful and wasted energy transfers in everyday devices",
            "Distinguish renewable and non-renewable resources and evaluate their use",
          ],
          sections: [
            {
              kind: "concept",
              title: "Energy stores and transfers",
              body:
                "Energy is what makes things happen — without it nothing could move, heat up, grow or glow. Scientists describe energy as being held in different **energy stores** and moved between them by **energy transfers**.\n\nThe main stores you will meet include the **kinetic** store of any moving object, the **gravitational potential** store of anything lifted up high, the **chemical** store in fuels, food and batteries, the **thermal** store of a hot object, and the **elastic** store of a stretched or squashed spring. Energy shifts between these stores along four main pathways: *mechanically* (by a force doing work), *electrically* (by a current), *by heating*, and *by radiation* such as light or sound.\n\nFor example, when you kick a football, the **chemical** store in your muscles is transferred to the **kinetic** store of the moving ball. As the ball rises, its kinetic store empties into a **gravitational potential** store; as it falls, the reverse happens. Tracking energy from store to store is one of the most powerful tools in physics.",
            },
            {
              kind: "concept",
              title: "Conservation of energy",
              body:
                "One rule governs every energy transfer ever measured: the **principle of conservation of energy**. It states that energy cannot be created or destroyed — it can only be transferred from one store to another, or moved from place to place. The total amount of energy always stays the same.\n\nThis raises a puzzle. If energy is never lost, why does a bouncing ball eventually stop, and why does a phone battery run down? The answer is that the energy is not destroyed but **dissipated**: it spreads out into the surroundings, usually as a **thermal** store (heat) and sometimes as sound. That spread-out energy is still there, but it is now so thinly scattered that we can no longer make use of it.\n\nEngineers therefore talk about *useful* and *wasted* energy. A light bulb usefully transfers some energy to light, but wastes the rest by heating the room. The wasted energy has not vanished — it has simply dissipated into a form we cannot easily put to work.",
            },
            {
              kind: "example",
              title: "Worked example: the energy chain in a torch",
              body:
                "Switch on a battery torch and trace the energy, store by store. *Step 1:* the torch begins with energy in the **chemical** store of its battery. *Step 2:* when you close the switch, that energy is transferred **electrically** by the current in the wires. *Step 3:* at the bulb, the energy is transferred usefully away **by radiation** as light, and wastefully to a **thermal** store as heat.\n\nNow apply conservation with numbers. Suppose the battery supplies 100 joules of energy. If 20 joules end up as light, where are the other 80 joules? They cannot have disappeared — conservation forbids it. They have been transferred to the thermal store of the bulb and surroundings, wasted as heat.\n\nThis is why many energy questions can be answered by simple book-keeping: add up the energy in, and it must equal the energy out, spread across every store. If your numbers do not balance, you have missed a store — and it is usually the wasted heat.",
            },
            {
              kind: "realworld",
              title: "Renewable and non-renewable resources",
              body:
                "Most of the energy our societies use is released from **energy resources**, and these split into two groups. **Non-renewable** resources — coal, oil and natural gas (the fossil fuels), plus nuclear fuel — took millions of years to form and are being used up far faster than they can ever be replaced. Burning fossil fuels also releases carbon dioxide, a gas that contributes to climate change.\n\n**Renewable** resources are replaced as fast as we use them, so they will not run out on any human timescale. They include solar (sunlight), wind, hydroelectric (moving water), tidal, geothermal and biomass. Most release little or no carbon dioxide while generating electricity, which is far kinder to the environment.\n\nNo resource is perfect, though, and a scientist *evaluates* rather than cheers. Renewables can be unreliable — the wind drops and the sun sets — and wind and solar farms need a lot of land or sea. Fossil fuels are reliable and easy to store but polluting and finite. Sensible energy decisions weigh reliability, cost and environmental impact together.",
            },
          ],
          questions: [
            {
              id: "sc-energy-q1",
              type: "mcq",
              prompt: "State the energy store associated with a car moving quickly along a road.",
              choices: [
                "The kinetic store",
                "The gravitational potential store",
                "The chemical store",
                "The elastic store",
              ],
              answer: "The kinetic store",
              hints: [
                "This store is linked to movement.",
                "The faster something moves, the more energy is in this store.",
                "A parked car has none of it; a speeding car has plenty.",
              ],
              explanation:
                "A moving object has energy in its **kinetic** store, and the faster it moves the more energy it holds. The gravitational potential store is about height, the chemical store is in fuels and batteries, and the elastic store is in stretched or squashed objects — none of these is the store of motion itself.",
              skill: "Energy stores & transfers",
              difficulty: 1,
              misconception: "Confusing the kinetic (movement) store with the chemical store of the fuel that powers the car.",
            },
            {
              id: "sc-energy-q2",
              type: "text",
              prompt: "A heavy book rests on a high shelf. Name the energy store this gives the book. (Two words.)",
              answer: "gravitational potential",
              acceptable: ["gravitational potential energy", "gpe", "GPE", "gravitational"],
              hints: [
                "This store fills up whenever an object is lifted higher.",
                "It depends on how heavy the object is and how high it has been raised.",
                "Its name comes from the force that would pull the book back down.",
              ],
              explanation:
                "Lifting the book to a high shelf gives it energy in its **gravitational potential** store. The higher it is raised and the heavier it is, the more energy is stored. If the book fell, that store would empty into the kinetic store as the book sped up on the way down.",
              skill: "Energy stores & transfers",
              difficulty: 1,
            },
            {
              id: "sc-energy-q3",
              type: "mcq",
              prompt: "State the principle of conservation of energy.",
              choices: [
                "Energy cannot be created or destroyed, only transferred from one store to another",
                "Energy is used up whenever a device is switched on",
                "Energy can be created when it is needed and destroyed when it is not",
                "Energy always increases over time",
              ],
              answer: "Energy cannot be created or destroyed, only transferred from one store to another",
              hints: [
                "The word *conservation* means the total is kept constant.",
                "Think about whether energy can ever truly vanish or appear from nowhere.",
                "Energy only ever moves between stores; the total never changes.",
              ],
              explanation:
                "The **principle of conservation of energy** states that energy cannot be created or destroyed, only transferred between stores or places, so the total stays the same. Energy is never truly *used up* — even wasted energy is still there, just dissipated into the surroundings where we can no longer use it.",
              skill: "Conservation of energy",
              difficulty: 2,
              misconception: "Thinking energy is destroyed or used up, rather than transferred and conserved.",
            },
            {
              id: "sc-energy-q4",
              type: "mcq",
              prompt: "Describe the energy transfer that takes place when a battery-powered torch is switched on and lights up.",
              choices: [
                "Chemical store to electrical transfer to light and a thermal store",
                "Kinetic store to chemical store to light",
                "Thermal store to electrical transfer to gravitational store",
                "Light to chemical store to kinetic store",
              ],
              answer: "Chemical store to electrical transfer to light and a thermal store",
              hints: [
                "Start with where the energy is stored before you switch the torch on.",
                "A battery holds energy in its chemical store.",
                "The current carries the energy to the bulb, which gives out light and some heat.",
              ],
              explanation:
                "The torch's energy begins in the **chemical** store of the battery, is transferred **electrically** by the current, and ends up given out as **light** (useful) plus a **thermal** store of heat (wasted). Following the chain store by store, in the right order, is exactly the skill examiners look for here.",
              skill: "Energy stores & transfers",
              difficulty: 2,
              misconception: "Getting the chain out of order, or starting from the wrong store.",
            },
            {
              id: "sc-energy-q5",
              type: "numeric",
              prompt: "An electric kettle transfers 500 joules of energy each second. Of this, 450 joules usefully heats the water. Calculate how many joules are wasted each second. Give your answer in joules.",
              answer: "50",
              acceptable: ["50 J", "50 joules"],
              hints: [
                "By conservation of energy, the wasted energy is whatever is left over.",
                "Total energy in must equal useful energy plus wasted energy.",
                "Subtract 450 from 500.",
              ],
              explanation:
                "By conservation of energy, wasted energy = total energy − useful energy = 500 − 450 = **50 J** each second. That wasted energy is not destroyed; it is dissipated as heat and a little sound into the kettle and surrounding air. Energy book-keeping like this always balances.",
              skill: "Conservation of energy",
              difficulty: 2,
            },
            {
              id: "sc-energy-q6",
              type: "mcq",
              prompt: "State which of the following is a renewable energy resource.",
              choices: ["Wind", "Coal", "Oil", "Natural gas"],
              answer: "Wind",
              hints: [
                "A renewable resource is replaced as fast as we use it and will not run out.",
                "Three of these are fossil fuels formed over millions of years.",
                "Which one is driven by the weather and never gets used up?",
              ],
              explanation:
                "**Wind** is renewable: it is replaced continually and will not run out on any human timescale. Coal, oil and natural gas are all **non-renewable** fossil fuels, formed over millions of years and used up far faster than they can ever re-form.",
              skill: "Energy resources",
              difficulty: 1,
              misconception: "Assuming any energy resource can be renewed, rather than only those replaced as fast as they are used.",
            },
            {
              id: "sc-energy-q7",
              type: "mcq",
              prompt: "A student says: *renewable energy resources never run out and cause no problems at all, so we should ignore every other resource.* Evaluate this statement.",
              choices: [
                "It is an overstatement: renewables do not run out, but they can be unreliable and need land or sea, so their drawbacks must still be weighed",
                "It is completely correct: renewables have no drawbacks whatsoever",
                "It is completely wrong: renewables run out just as quickly as fossil fuels",
                "It cannot be judged, because all energy resources are exactly the same",
              ],
              answer: "It is an overstatement: renewables do not run out, but they can be unreliable and need land or sea, so their drawbacks must still be weighed",
              hints: [
                "It is true that renewables are replaced as fast as they are used.",
                "But think about what happens when the wind drops or the sun sets.",
                "A good evaluation weighs the benefits *and* the drawbacks.",
              ],
              explanation:
                "The statement is an **overstatement**. Renewables genuinely do not run out and usually release little carbon dioxide, which are real advantages. But they can be unreliable — the wind drops and the sun sets — and wind and solar farms need large areas of land or sea. A scientific evaluation weighs these drawbacks against the benefits rather than ignoring them.",
              skill: "Energy resources",
              difficulty: 3,
              misconception: "Treating renewables as flawless, ignoring their reliability and land-use drawbacks.",
            },
            {
              id: "sc-energy-q8",
              type: "mcq",
              prompt: "A dropped ball bounces a little lower each time until it stops. Analyse where the ball's energy has gone, using the principle of conservation of energy.",
              choices: [
                "It has been dissipated to the surroundings as heat and sound, so the total energy is still conserved",
                "It has been destroyed by the impacts with the floor",
                "It has vanished, which shows energy is not always conserved",
                "It has all been converted into extra mass in the ball",
              ],
              answer: "It has been dissipated to the surroundings as heat and sound, so the total energy is still conserved",
              hints: [
                "Energy is never actually destroyed, even when something stops moving.",
                "Listen for the thump of each bounce — that is a clue to one destination.",
                "The energy has spread out into the floor, the ball and the air.",
              ],
              explanation:
                "Each bounce transfers some of the ball's energy to the surroundings as **heat and sound**, so a little less remains in the ball's kinetic and gravitational stores each time, until it stops. The energy is **dissipated**, not destroyed — the total is still conserved, it has just spread out into a form we can no longer use.",
              skill: "Conservation of energy",
              difficulty: 3,
              misconception: "Concluding that the lost energy proves energy is destroyed, rather than dissipated to the surroundings.",
            },
          ],
          vocabulary: [
            { term: "energy transfer", definition: "The movement of energy from one store to another, for example mechanically, electrically, by heating or by radiation." },
            { term: "kinetic energy", definition: "The energy in the store of any moving object; the faster it moves, the more it holds." },
            { term: "gravitational potential energy", definition: "The energy in the store of an object that has been raised up higher against gravity." },
            { term: "conservation of energy", definition: "The principle that energy cannot be created or destroyed, only transferred, so the total stays the same." },
            { term: "dissipation", definition: "The spreading out of energy into the surroundings, usually as heat, where it becomes too scattered to use." },
            { term: "renewable resource", definition: "An energy resource, such as wind or solar, that is replaced as fast as it is used and will not run out." },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g9-10) — LIFE PROCESSES, CARBON & THE PERIODIC TABLE · CBSE / ICSE · Grades 9–10
    // ------------------------------------------------------------------
    {
      id: "life-carbon-periodic-senior",
      title: "Life Processes, Carbon & the Periodic Table",
      description:
        "The exam-year science core: how living things stay alive, why carbon builds a million compounds, and how the periodic table organises every element.",
      color: "#10b981",
      band: "g9-10",
      boards: ["cbse", "icse", "ib", "igcse"],
      lessons: [
        {
          id: "life-processes",
          title: "Life Processes",
          minutes: 30,
          objectives: [
            "Explain the difference between autotrophic and heterotrophic nutrition",
            "Describe photosynthesis and where it happens in the cell",
            "Compare aerobic and anaerobic respiration and their products",
            "Identify how xylem and phloem transport materials in plants",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Are Life Processes?",
              body:
                "**Life processes** are the basic jobs every living thing must do to stay alive — **nutrition** (getting food), **respiration** (releasing energy from it), **transport** (moving materials around the body) and **excretion** (removing waste). Together they keep an organism's cells supplied and working.\n\nEnergy is the thread running through all of them. Even an organism doing nothing visible is still repairing cells and pumping molecules across membranes, all of which needs a steady supply of energy. That energy ultimately comes from food, and food — directly or indirectly — comes from the Sun.\n\nThat is why we group nutrition and respiration together: one captures energy into food, the other unlocks it again inside the cell.",
            },
            {
              kind: "concept",
              title: "Nutrition: Making Food vs Taking Food",
              body:
                "Organisms feed in two broad ways. **Autotrophs** ('self-feeders') make their own food — green **plants** and algae do this by **photosynthesis**. **Heterotrophs** ('other-feeders') cannot make food and must take it in — that includes all **animals**, fungi and most bacteria.\n\nIn photosynthesis, the green pigment **chlorophyll** (held in **chloroplasts**) captures sunlight and uses it to turn carbon dioxide and water into **glucose**, releasing oxygen. The word equation is: carbon dioxide + water → (light, chlorophyll) → glucose + oxygen. The balanced symbol equation is `6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂`.\n\nSo plants sit at the base of almost every food chain: they are the autotrophs that trap the Sun's energy for everything else.",
            },
            {
              kind: "concept",
              title: "Respiration: Releasing the Energy",
              body:
                "**Respiration** is the process that breaks glucose down to release energy for the cell — it is not the same as breathing. It mostly happens in the **mitochondria**, nicknamed the *powerhouse of the cell*.\n\nWith plenty of oxygen, cells carry out **aerobic respiration**: `glucose + oxygen → carbon dioxide + water + energy`. This releases a *large* amount of energy. When oxygen runs short — like muscles during hard exercise — cells switch to **anaerobic respiration**, which releases *much less* energy. In human muscle the glucose becomes **lactic acid** (the cause of muscle ache); in yeast it becomes **ethanol + carbon dioxide**, the basis of baking and brewing.\n\nThe key contrast to remember: aerobic respiration needs oxygen and releases far more energy than anaerobic respiration.",
            },
            {
              kind: "tip",
              title: "Transport in Plants: Two Separate Pipes",
              body:
                "Plants move materials through two different tissues, and mixing them up is a classic exam slip:\n\n• **Xylem** carries **water and dissolved minerals** *upward* from the roots to the leaves. It is a one-way flow, driven mainly by water evaporating from the leaves (transpiration).\n• **Phloem** carries **food (sugars like sucrose)** made in the leaves to wherever the plant needs it — up *and* down. This movement is called **translocation** and it needs energy.\n\nA simple memory hook: **xylem = water** (both have an 'e' sound of *up*), **phloem = food** (both start with an 'f'/'ph' sound). In humans, the equivalent transport system is blood carried by the heart and vessels.",
            },
            {
              kind: "realworld",
              title: "Why This Matters",
              body:
                "Understanding life processes underpins medicine and agriculture. Knowing that muscles produce **lactic acid** under low oxygen explains why athletes train to raise their oxygen delivery and why cramp sets in. Understanding **photosynthesis** lets farmers boost crop yields with the right light, CO₂ and water — and helps scientists design ways to capture carbon.\n\nAnaerobic respiration in **yeast** is a multi-billion-dollar industry: the same ethanol-and-CO₂ reaction leavens bread and ferments every beer and wine. And because green plants are the planet's autotrophs, protecting them protects the oxygen supply and the base of nearly every food chain on Earth.",
            },
          ],
          vocabulary: [
            { term: "autotroph", definition: "An organism that makes its own food, such as a green plant using photosynthesis." },
            { term: "heterotroph", definition: "An organism that cannot make its own food and must take it in, such as an animal." },
            { term: "photosynthesis", definition: "The process by which plants use light, CO₂ and water to make glucose and release oxygen." },
            { term: "aerobic respiration", definition: "Releasing energy from glucose using oxygen; produces CO₂ and water and a lot of energy." },
            { term: "anaerobic respiration", definition: "Releasing energy from glucose without oxygen; produces less energy plus lactic acid (or ethanol)." },
            { term: "xylem", definition: "The plant tissue that transports water and minerals upward from the roots." },
            { term: "phloem", definition: "The plant tissue that transports food (sugars) around the plant, a process called translocation." },
          ],
          questions: [
            {
              id: "sc-life-q1",
              type: "mcq",
              prompt: "Which type of nutrition do green plants use to make their own food?",
              choices: ["Heterotrophic", "Autotrophic", "Parasitic", "Saprophytic"],
              answer: "Autotrophic",
              hints: [
                "The prefix 'auto-' means 'self'.",
                "Plants capture sunlight to build their own glucose.",
                "Animals, which must eat other things, use the opposite mode.",
              ],
              explanation:
                "Green plants are **autotrophs** ('self-feeders'): they make their own food by photosynthesis. Heterotrophs (like animals) must take in food made by others.",
              skill: "Nutrition",
              difficulty: 1,
              misconception: "Confusing autotrophic (self-made food) with heterotrophic (food taken in from outside).",
            },
            {
              id: "sc-life-q2",
              type: "text",
              prompt:
                "In a plant cell, photosynthesis takes place inside a green organelle. Name it. (one word)",
              answer: "chloroplast",
              acceptable: ["chloroplast", "chloroplasts", "the chloroplast"],
              hints: [
                "It contains the green pigment chlorophyll.",
                "Its name begins with 'chloro-', meaning green.",
                "It is the organelle that traps light energy.",
              ],
              explanation:
                "Photosynthesis happens in the **chloroplast**, which holds the green pigment **chlorophyll** that captures light energy. (Chlorophyll is the pigment; the chloroplast is the organelle containing it.)",
              skill: "Photosynthesis",
              difficulty: 1,
              misconception: "Naming chlorophyll (the pigment) instead of the chloroplast (the organelle that contains it).",
            },
            {
              id: "sc-life-q3",
              type: "mcq",
              prompt: "When human muscles respire without enough oxygen, which substance is produced?",
              choices: ["Ethanol", "Lactic acid", "Carbon dioxide only", "Glucose"],
              answer: "Lactic acid",
              hints: [
                "This happens during hard exercise when oxygen runs low.",
                "It is the substance linked to muscle fatigue and ache.",
                "In yeast the product is ethanol, but in human muscle it is different.",
              ],
              explanation:
                "In human muscle, **anaerobic respiration** converts glucose into **lactic acid**, which builds up and causes that familiar ache. (In yeast, the same shortage of oxygen produces ethanol and CO₂ instead.)",
              skill: "Respiration",
              difficulty: 2,
              misconception: "Applying yeast's product (ethanol) to human muscle, where lactic acid forms instead.",
            },
            {
              id: "sc-life-q4",
              type: "mcq",
              prompt: "Which statement correctly compares aerobic and anaerobic respiration?",
              choices: [
                "Anaerobic respiration releases more energy than aerobic",
                "Aerobic respiration releases more energy than anaerobic",
                "Both release exactly the same amount of energy",
                "Neither releases any usable energy",
              ],
              answer: "Aerobic respiration releases more energy than anaerobic",
              hints: [
                "Aerobic respiration fully breaks glucose down using oxygen.",
                "Anaerobic respiration only partly breaks glucose down.",
                "More complete breakdown means more energy released.",
              ],
              explanation:
                "**Aerobic respiration releases far more energy** because oxygen allows glucose to be broken down completely to CO₂ and water. Anaerobic respiration is only a partial breakdown, so it yields much less energy.",
              skill: "Respiration",
              difficulty: 2,
              misconception: "Assuming anaerobic respiration is 'stronger' because it happens during intense effort.",
            },
            {
              id: "sc-life-q5",
              type: "mcq",
              prompt: "In a plant, which tissue transports water and minerals upward from the roots?",
              choices: ["Phloem", "Xylem", "Chloroplast", "Stomata"],
              answer: "Xylem",
              hints: [
                "One tissue carries water, the other carries food.",
                "Think 'xylem = water', flowing up from the roots.",
                "Phloem carries sugars, not water.",
              ],
              explanation:
                "**Xylem** carries water and dissolved minerals upward from the roots to the leaves. Phloem carries food (sugars) around the plant, a process called translocation.",
              skill: "Transport in plants",
              difficulty: 2,
              misconception: "Swapping xylem and phloem — remember xylem = water, phloem = food.",
            },
            {
              id: "sc-life-q6",
              type: "text",
              prompt:
                "Respiration mainly takes place inside a cell organelle nicknamed the 'powerhouse of the cell'. Name it. (one word)",
              answer: "mitochondria",
              acceptable: ["mitochondria", "mitochondrion", "the mitochondria"],
              hints: [
                "It is where glucose is broken down to release energy.",
                "It has a folded inner membrane to increase surface area.",
                "Its name starts with 'mito-'.",
              ],
              explanation:
                "Aerobic respiration happens mainly in the **mitochondria**, the *powerhouse of the cell*, where glucose is broken down to release energy for the cell to use.",
              skill: "Respiration",
              difficulty: 1,
              misconception: "Confusing the mitochondria (respiration) with the chloroplast (photosynthesis).",
            },
            {
              id: "sc-life-q7",
              type: "numeric",
              prompt:
                "Balance the photosynthesis equation: __ CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. How many molecules of CO₂ are needed?",
              answer: "6",
              hints: [
                "Count the carbon atoms in the product glucose, C₆H₁₂O₆.",
                "Each CO₂ supplies exactly one carbon atom.",
                "To supply 6 carbons you need 6 CO₂ molecules.",
              ],
              explanation:
                "Glucose C₆H₁₂O₆ contains 6 carbon atoms, and each CO₂ provides one carbon, so **6** CO₂ molecules are needed: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.",
              skill: "Photosynthesis",
              difficulty: 3,
              misconception: "Not matching the number of carbons in glucose to the number of CO₂ molecules.",
            },
          ],
        },
        {
          id: "carbon-and-its-compounds",
          title: "Carbon and its Compounds",
          minutes: 30,
          objectives: [
            "Explain why carbon forms covalent bonds and has a valency of 4",
            "Describe catenation and the huge number of carbon compounds",
            "Recognise saturated and unsaturated compounds and homologous series",
            "Identify common functional groups such as alcohols and carboxylic acids",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why Carbon Is So Special",
              body:
                "**Carbon** has atomic number 6, so its electron arrangement is 2, 4 — it has **four electrons in its outer shell**. To reach a stable full shell it would need to gain or lose 4 electrons, which takes too much energy, so instead it **shares** electrons. Sharing electrons forms a **covalent bond**, and carbon forms **four** of them. This is its **valency of 4**.\n\nBecause it can bond four times, carbon builds an astonishing variety of molecules. Over ten million carbon compounds are known — more than for all other elements combined. This is the whole reason 'organic chemistry' is its own huge branch of the subject.\n\nCarbon almost never forms ions; its chemistry is the chemistry of shared electron pairs.",
            },
            {
              kind: "concept",
              title: "Catenation and Bonding",
              body:
                "Carbon's superpower is **catenation** — its ability to bond to *other carbon atoms* to form long chains, branched chains and rings. Silicon can do this a little, but carbon does it far better because its carbon–carbon bonds are strong and stable.\n\nCarbon can share more than one pair of electrons with a neighbour. A **single bond** shares one pair, a **double bond** two pairs, and a **triple bond** three pairs. A compound with only single bonds between carbons is **saturated** (the alkanes, like methane and ethane). A compound with at least one double or triple bond is **unsaturated** (alkenes and alkynes), and these are more reactive.\n\nMethane, `CH₄`, is the simplest example: one carbon shares a pair with each of four hydrogens, making **four single covalent bonds**.",
            },
            {
              kind: "concept",
              title: "Homologous Series and Functional Groups",
              body:
                "Carbon compounds fall into families called **homologous series**, where each member differs from the next by a **–CH₂– unit** (a mass difference of 14). Members of a series share similar chemical properties and show a gradual trend in physical properties. The alkanes — methane (CH₄), ethane (C₂H₆), propane (C₃H₈), butane (C₄H₁₀) — are one such series.\n\nWithin these molecules, a **functional group** is the reactive part that gives a compound its characteristic behaviour. Two you must know: the **–OH** group makes **alcohols** (like ethanol, C₂H₅OH, in drinks and sanitiser), and the **–COOH** group makes **carboxylic acids** (like ethanoic acid, CH₃COOH, which is vinegar).\n\nThe functional group, not the length of the carbon chain, decides how a compound reacts.",
            },
            {
              kind: "tip",
              title: "Counting Carbons and Naming",
              body:
                "Organic names carry a code. The **prefix** tells you the number of carbon atoms, and the **suffix** tells you the family:\n\n• meth- = 1 carbon, eth- = 2, prop- = 3, but- = 4.\n• -ane = alkane (saturated), -ene = alkene (a double bond), -ol = alcohol.\n\nSo 'butane' has **4** carbons and only single bonds, while 'ethanol' has **2** carbons and an –OH group. Reading a name this way lets you work out the structure without memorising every compound — a reliable way to pick up exam marks.",
            },
            {
              kind: "realworld",
              title: "Carbon Compounds All Around You",
              body:
                "Carbon chemistry runs modern life. The **fuels** we burn — natural gas (methane), petrol, diesel, LPG — are carbon compounds, and combustion is their reaction with oxygen. Every **plastic**, from bottles to phone cases, is a long carbon chain (a polymer). **Ethanol** cleans wounds and sanitises hands; **ethanoic acid** is the vinegar in your kitchen.\n\nYour own body is built from carbon compounds too: carbohydrates, fats, proteins and DNA are all organic molecules. Understanding functional groups is exactly how chemists design medicines, dyes and materials — change the reactive group and you change what the molecule does.",
            },
          ],
          vocabulary: [
            { term: "covalent bond", definition: "A bond formed when two atoms share a pair of electrons." },
            { term: "valency", definition: "The number of bonds an atom forms; carbon's is 4." },
            { term: "catenation", definition: "Carbon's ability to bond to other carbon atoms forming chains and rings." },
            { term: "saturated compound", definition: "A carbon compound with only single carbon–carbon bonds, e.g. an alkane." },
            { term: "unsaturated compound", definition: "A carbon compound with at least one double or triple bond, e.g. an alkene." },
            { term: "homologous series", definition: "A family of compounds where each member differs by a –CH₂– unit." },
            { term: "functional group", definition: "The reactive part of a molecule that gives it its characteristic properties, e.g. –OH or –COOH." },
          ],
          questions: [
            {
              id: "sc-carbon-q1",
              type: "numeric",
              prompt: "What is the valency of carbon (the number of bonds it forms)?",
              answer: "4",
              hints: [
                "Carbon has the electron arrangement 2, 4.",
                "It needs to share enough electrons to complete its outer shell of 8.",
                "It has four outer electrons, so it forms four bonds.",
              ],
              explanation:
                "Carbon has 4 electrons in its outer shell, so it shares all four to reach a stable octet, forming **4** covalent bonds. Its valency is 4.",
              skill: "Carbon bonding",
              difficulty: 1,
              misconception: "Thinking carbon gains or loses electrons to form ions rather than sharing to form 4 covalent bonds.",
            },
            {
              id: "sc-carbon-q2",
              type: "mcq",
              prompt: "What type of chemical bond does carbon form in its compounds?",
              choices: ["Ionic bonds", "Covalent bonds", "Metallic bonds", "Hydrogen bonds"],
              answer: "Covalent bonds",
              hints: [
                "Carbon shares electrons rather than transferring them.",
                "Sharing a pair of electrons defines this type of bond.",
                "It does not form ions in its compounds.",
              ],
              explanation:
                "Carbon forms **covalent bonds** by sharing pairs of electrons, because gaining or losing 4 electrons to form ions would need far too much energy.",
              skill: "Carbon bonding",
              difficulty: 1,
              misconception: "Assuming carbon forms ionic bonds like metals and non-metals do.",
            },
            {
              id: "sc-carbon-q3",
              type: "numeric",
              prompt: "How many covalent bonds are there in a molecule of methane, CH₄?",
              answer: "4",
              hints: [
                "Carbon bonds to each hydrogen with one shared pair.",
                "There are four hydrogen atoms.",
                "One C–H bond per hydrogen.",
              ],
              explanation:
                "In methane, carbon forms one single covalent bond to each of the four hydrogens, giving **4** C–H covalent bonds in total.",
              skill: "Covalent structures",
              difficulty: 2,
              misconception: "Counting only one bond because there is one carbon, rather than one bond per hydrogen.",
            },
            {
              id: "sc-carbon-q4",
              type: "text",
              prompt:
                "Carbon's ability to form long chains and rings by bonding to other carbon atoms is called ______. (one word)",
              answer: "catenation",
              acceptable: ["catenation", "catenate"],
              hints: [
                "The word comes from the Latin for 'chain' (catena).",
                "It explains why carbon forms millions of compounds.",
                "It starts with 'caten-'.",
              ],
              explanation:
                "**Catenation** is carbon's ability to bond to other carbon atoms, forming chains, branches and rings. It is the main reason carbon has more compounds than any other element.",
              skill: "Catenation",
              difficulty: 2,
              misconception: "Confusing catenation (carbon–carbon chaining) with valency (the number of bonds).",
            },
            {
              id: "sc-carbon-q5",
              type: "mcq",
              prompt: "A compound has only single bonds between its carbon atoms. What is it described as?",
              choices: ["Unsaturated", "Saturated", "Ionic", "A functional group"],
              answer: "Saturated",
              hints: [
                "Saturated means 'full up' with hydrogen, no room for more.",
                "Only single carbon–carbon bonds means no double or triple bonds.",
                "Alkanes like ethane are the example.",
              ],
              explanation:
                "A compound with only single carbon–carbon bonds is **saturated** — the alkanes. Compounds with a double or triple bond are unsaturated and more reactive.",
              skill: "Saturation",
              difficulty: 2,
              misconception: "Reversing the terms — a double bond makes a compound unsaturated, not saturated.",
            },
            {
              id: "sc-carbon-q6",
              type: "text",
              prompt:
                "Ethanol contains the functional group that defines all alcohols. Write the formula of this group. (e.g. -OH)",
              answer: "-OH",
              acceptable: ["-OH", "OH", "–OH", "hydroxyl", "the -OH group"],
              hints: [
                "It is made of one oxygen and one hydrogen atom.",
                "This group gives alcohols their name and properties.",
                "It is written with an O and an H.",
              ],
              explanation:
                "Alcohols contain the **–OH** (hydroxyl) functional group. Ethanol is C₂H₅OH. It is the functional group, not the chain length, that gives a compound its characteristic reactions.",
              skill: "Functional groups",
              difficulty: 2,
              misconception: "Confusing the alcohol group –OH with the carboxylic acid group –COOH.",
            },
            {
              id: "sc-carbon-q7",
              type: "numeric",
              prompt:
                "In a homologous series, each successive member differs from the previous one by a –CH₂– unit. What is the mass difference between consecutive members (in u)? (C = 12, H = 1)",
              answer: "14",
              hints: [
                "A –CH₂– unit has one carbon and two hydrogens.",
                "Carbon has mass 12, each hydrogen has mass 1.",
                "Add 12 + 1 + 1.",
              ],
              explanation:
                "A –CH₂– unit is one carbon (12) plus two hydrogens (2 × 1 = 2), giving a mass difference of **14 u** between consecutive members of a homologous series.",
              skill: "Homologous series",
              difficulty: 3,
              misconception: "Counting only the carbon (12) and forgetting the two hydrogens, or miscounting the hydrogens.",
            },
          ],
        },
        {
          id: "periodic-classification",
          title: "Periodic Classification of Elements",
          minutes: 28,
          objectives: [
            "Explain how Mendeleev arranged the elements and why he left gaps",
            "State the modern periodic law based on atomic number",
            "Describe the layout of groups and periods in the modern table",
            "Predict trends in atomic size and metallic character",
          ],
          sections: [
            {
              kind: "concept",
              title: "Bringing Order to the Elements",
              body:
                "By the 1860s dozens of elements were known but seemed a jumble. **Dmitri Mendeleev** brought order in 1869 by arranging the elements in order of increasing **atomic mass** and grouping those with similar chemical properties into columns.\n\nHis great insight was to leave **gaps** for elements not yet discovered, and even to predict their properties. When gallium and germanium were later found and matched his predictions closely, the periodic table was accepted. He occasionally swapped the strict mass order to keep similar elements together — a hint that mass was not quite the right basis.\n\nMendeleev's table was a triumph of *pattern-spotting*: he trusted the chemistry over the raw numbers.",
            },
            {
              kind: "concept",
              title: "The Modern Periodic Law",
              body:
                "Mendeleev's mass-order anomalies were resolved by Henry **Moseley**, who showed that the true basis is the **atomic number** (the number of protons), not atomic mass. This gives the **modern periodic law**: *the properties of elements are a periodic function of their atomic number.*\n\n'Periodic' means the pattern repeats at regular intervals: as you move along the elements, similar properties recur again and again. Arranging by atomic number removed every anomaly in Mendeleev's table, because atomic number — unlike atomic mass — always increases by exactly one from one element to the next.\n\nThis is why the modern table is ordered left-to-right by increasing atomic number.",
            },
            {
              kind: "concept",
              title: "Groups and Periods",
              body:
                "The modern periodic table has two kinds of line:\n\n• The **vertical columns** are called **groups**. There are **18** of them. Elements in the same group have the **same number of valence electrons**, which is why they behave chemically alike — Group 1 (the alkali metals) all have 1 valence electron, Group 17 (the halogens) all have 7.\n• The **horizontal rows** are called **periods**. There are **7** of them. Across a period the number of electrons in the outer shell increases one at a time.\n\nSo an element's **group tells you its valence electrons and chemistry**, while its **period tells you how many shells it has**. Together they fix the element's place and behaviour.",
            },
            {
              kind: "tip",
              title: "Trends You Can Predict",
              body:
                "Two trends are worth memorising because they generate many questions:\n\n• **Atomic size (radius):** *increases* going **down a group** (each element has an extra shell), and *decreases* going **across a period** left to right (more protons pull the same shell in tighter).\n• **Metallic character:** *increases* down a group, and *decreases* across a period from left to right. So metals sit on the left, non-metals on the right.\n\nA handy way to remember: the most metallic elements are bottom-left (like caesium), and the most non-metallic are top-right (like fluorine). If you can reconstruct these two trends, you can answer most 'compare these two elements' questions.",
            },
            {
              kind: "realworld",
              title: "The Table as a Map",
              body:
                "The periodic table is chemistry's single most useful map. An element's position instantly tells a chemist how it will react, what charge its ions form, and which other elements it resembles — without doing any experiment. That predictive power is exactly what Mendeleev demonstrated when his gaps were filled.\n\nIndustry uses it constantly: knowing that Group 1 metals react violently with water shapes how they are stored; knowing the halogens' reactivity guides water treatment and disinfectants. New elements are still being made and slotted in at the bottom of the table, extending a pattern first spotted over 150 years ago — a rare case of a school diagram that is genuinely a working scientific tool.",
            },
          ],
          vocabulary: [
            { term: "periodic law (modern)", definition: "The properties of elements are a periodic function of their atomic number." },
            { term: "atomic number", definition: "The number of protons in an atom's nucleus; it fixes an element's place in the table." },
            { term: "group", definition: "A vertical column of the periodic table; there are 18, and members share valence electrons." },
            { term: "period", definition: "A horizontal row of the periodic table; there are 7." },
            { term: "valence electrons", definition: "The electrons in an atom's outer shell, which determine its chemistry." },
            { term: "metallic character", definition: "How readily an element behaves as a metal; increases down a group and decreases across a period." },
          ],
          questions: [
            {
              id: "sc-periodic-q1",
              type: "mcq",
              prompt: "Mendeleev arranged the elements in his periodic table in order of increasing what?",
              choices: ["Atomic number", "Atomic mass", "Density", "Melting point"],
              answer: "Atomic mass",
              hints: [
                "This was before protons and atomic number were understood.",
                "He used a property based on the mass of the atoms.",
                "The modern table uses atomic number, but Mendeleev used something else.",
              ],
              explanation:
                "Mendeleev arranged elements by increasing **atomic mass**, grouping similar ones together. The switch to **atomic number** came later, with Moseley, and fixed the few anomalies in his order.",
              skill: "History of the periodic table",
              difficulty: 2,
              misconception: "Assuming Mendeleev used atomic number — that basis came only after protons were discovered.",
            },
            {
              id: "sc-periodic-q2",
              type: "text",
              prompt:
                "Complete the modern periodic law: the properties of elements are a periodic function of their atomic ______. (one word)",
              answer: "number",
              acceptable: ["number", "atomic number", "no."],
              hints: [
                "It is the property Moseley showed was the true basis.",
                "It equals the number of protons in the nucleus.",
                "It is not the mass.",
              ],
              explanation:
                "The **modern periodic law** states that the properties of elements are a periodic function of their atomic **number** (the proton count), which removed the anomalies in Mendeleev's mass-based order.",
              skill: "Modern periodic law",
              difficulty: 2,
              misconception: "Writing 'mass' instead of 'number' — the modern law is based on atomic number.",
            },
            {
              id: "sc-periodic-q3",
              type: "numeric",
              prompt: "How many groups (vertical columns) are there in the modern periodic table?",
              answer: "18",
              hints: [
                "Groups are the up-and-down columns.",
                "The count includes the transition-metal columns in the middle.",
                "It is more than 8 and less than 20.",
              ],
              explanation:
                "The modern periodic table has **18 groups** (vertical columns). Elements in the same group share the same number of valence electrons and so react similarly.",
              skill: "Structure of the table",
              difficulty: 1,
              misconception: "Answering 8, which counts only the old main-group labelling and ignores the transition metals.",
            },
            {
              id: "sc-periodic-q4",
              type: "numeric",
              prompt: "How many periods (horizontal rows) are there in the modern periodic table?",
              answer: "7",
              hints: [
                "Periods are the left-to-right rows.",
                "Each new row starts a new electron shell.",
                "It is a single-digit number.",
              ],
              explanation:
                "There are **7 periods** (horizontal rows). Moving down each new period, atoms gain an extra electron shell.",
              skill: "Structure of the table",
              difficulty: 1,
              misconception: "Confusing the number of periods (7 rows) with the number of groups (18 columns).",
            },
            {
              id: "sc-periodic-q5",
              type: "mcq",
              prompt: "What happens to the atomic size (radius) as you move DOWN a group?",
              choices: ["It increases", "It decreases", "It stays the same", "It first rises then falls"],
              answer: "It increases",
              hints: [
                "Going down a group adds a new electron shell each time.",
                "More shells means the outer electrons are further from the nucleus.",
                "A bigger 'onion' of shells means a bigger atom.",
              ],
              explanation:
                "Atomic size **increases down a group** because each element has an additional electron shell, placing the outer electrons further from the nucleus. (Across a period it decreases, as more protons pull the same shell inward.)",
              skill: "Periodic trends",
              difficulty: 2,
              misconception: "Assuming more protons always shrink the atom — down a group the added shell outweighs that effect.",
            },
            {
              id: "sc-periodic-q6",
              type: "numeric",
              prompt:
                "Elements in Group 1 (the alkali metals) all have the same number of valence electrons. How many?",
              answer: "1",
              hints: [
                "The group number for main-group elements links to valence electrons.",
                "Group 1 elements react by losing a single electron.",
                "Sodium, for instance, forms a 1+ ion.",
              ],
              explanation:
                "Group 1 elements each have **1** valence electron, which they readily lose to form 1+ ions — the reason the alkali metals are so reactive and behave alike.",
              skill: "Valence electrons",
              difficulty: 2,
              misconception: "Confusing valence electrons (1 for Group 1) with total electrons in the atom.",
            },
            {
              id: "sc-periodic-q7",
              type: "mcq",
              prompt: "As you move from LEFT to RIGHT across a period, metallic character generally:",
              choices: ["Increases", "Decreases", "Stays constant", "Doubles each step"],
              answer: "Decreases",
              hints: [
                "Metals sit on the left of the table, non-metals on the right.",
                "So moving right takes you toward non-metals.",
                "Metallic character must therefore fall as you go right.",
              ],
              explanation:
                "Metallic character **decreases across a period** from left to right — metals are on the left and non-metals on the right. (It increases down a group.) So the most metallic elements are at the bottom-left.",
              skill: "Periodic trends",
              difficulty: 3,
              misconception: "Assuming metallic character rises across a period, when in fact it falls toward the non-metals on the right.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — MOLE CONCEPT & LAWS OF MOTION · CBSE / ISC / IB DP / A LEVEL · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "mole-motion-senior",
      title: "The Mole & Laws of Motion",
      description:
        "Senior science foundations: count atoms in bulk with the mole concept, and explain every push and pull with Newton's three laws of motion.",
      color: "#0ea5e9",
      band: "g11-12",
      boards: ["cbse", "icse", "ib", "igcse"],
      lessons: [
        {
          id: "mole-concept",
          title: "The Mole Concept",
          minutes: 32,
          objectives: [
            "Explain why chemists count in moles and what Avogadro's number is",
            "Convert between mass, moles and number of particles",
            "Use molar mass to find the number of moles in a sample",
            "Relate moles to the coefficients in a balanced equation",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why Chemists Count in Moles",
              body:
                "Atoms are unimaginably small — a single glass of water holds more atoms than there are stars in the observable universe. Chemists cannot count them one by one, so they count in a fixed 'bundle' called the **mole**, exactly as we count eggs in dozens.\n\nOne mole is defined as **6.022 × 10²³ particles** — a value called **Avogadro's number** (Nₐ). Those particles might be atoms, molecules or ions, so you must always say *a mole of what*. Just as a dozen always means 12 whether of eggs or oranges, a mole always means 6.022 × 10²³ whether of carbon atoms or water molecules.\n\nThe mole is the bridge between the invisible world of atoms and the measurable world of grams on a balance.",
            },
            {
              kind: "concept",
              title: "Molar Mass: The Key Conversion",
              body:
                "The genius of the mole is its link to mass. The **molar mass** of a substance is the mass of one mole of it, in grams, and it is numerically equal to the relative atomic or molecular mass. So one mole of carbon (atomic mass 12) weighs **12 g**, and one mole of water, H₂O (2×1 + 16 = 18), weighs **18 g**.\n\nThe central formula is:\n\n`number of moles = mass ÷ molar mass`\n\nSo 36 g of water is 36 ÷ 18 = 2 moles. This one relationship lets you weigh out an exact number of particles without ever seeing them — the practical heart of all quantitative chemistry.",
            },
            {
              kind: "example",
              title: "Moving Between Mass, Moles and Particles",
              body:
                "Three quantities connect through the mole, and you move between them in steps:\n\n• **Mass ↔ moles:** divide by molar mass (or multiply to go back). 44 g of CO₂ (molar mass 44) = 1 mole.\n• **Moles ↔ particles:** multiply by Avogadro's number (or divide to go back). 2 moles of atoms = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴ atoms.\n\nSo to find how many molecules are in 9 g of water: moles = 9 ÷ 18 = 0.5 mol, then molecules = 0.5 × 6.022 × 10²³ = 3.011 × 10²³. Always route through **moles in the middle** — it is the hub that connects grams to numbers of particles.",
            },
            {
              kind: "tip",
              title: "Moles in Balanced Equations",
              body:
                "A balanced chemical equation is really a recipe *in moles*. In `2H₂ + O₂ → 2H₂O`, the coefficients tell you that **2 moles of hydrogen react with 1 mole of oxygen to give 2 moles of water** — the ratio 2 : 1 : 2.\n\nThese mole ratios let you predict how much product you get, or how much reactant you need. If you have 4 moles of H₂, you need 2 moles of O₂ and make 4 moles of H₂O. This is called **stoichiometry**, and it is why balancing equations matters: the numbers are not decoration, they are the exact proportions the reaction demands.",
            },
            {
              kind: "realworld",
              title: "The Mole at Work",
              body:
                "The mole turns chemistry from guesswork into engineering. A **pharmaceutical company** making a drug must combine reactants in exact mole ratios so nothing is wasted and no dangerous excess remains. **Fertiliser** and **fuel** production, **baking** (the leavening reaction), and **airbags** (which inflate from a precisely measured reaction producing nitrogen gas) all depend on mole calculations.\n\nEven climate science counts CO₂ emissions in moles and tonnes converted through molar mass. Any time a reaction has to be scaled from a test tube to a factory, the mole concept is the mathematics that makes the scale-up reliable.",
            },
          ],
          vocabulary: [
            { term: "mole", definition: "The chemist's counting unit: 6.022 × 10²³ particles of a substance." },
            { term: "Avogadro's number", definition: "The number of particles in one mole, 6.022 × 10²³." },
            { term: "molar mass", definition: "The mass of one mole of a substance in grams, equal to its relative atomic/molecular mass." },
            { term: "stoichiometry", definition: "Using mole ratios from a balanced equation to calculate amounts of reactants and products." },
            { term: "relative molecular mass", definition: "The sum of the relative atomic masses of all atoms in a molecule." },
          ],
          questions: [
            {
              id: "sc-mole-q1",
              type: "mcq",
              prompt: "What is the value of Avogadro's number — the number of particles in one mole?",
              choices: ["6.022 × 10²³", "3.14 × 10⁸", "1.6 × 10⁻¹⁹", "9.81 × 10²³"],
              answer: "6.022 × 10²³",
              hints: [
                "It is a very large number, on the order of 10²³.",
                "It defines how many particles make up one mole.",
                "It begins with 6.022.",
              ],
              explanation:
                "**Avogadro's number is 6.022 × 10²³** — the number of particles (atoms, molecules or ions) in one mole of any substance.",
              skill: "Avogadro's number",
              difficulty: 1,
              misconception: "Confusing Avogadro's number with other physical constants like the speed of light or electron charge.",
            },
            {
              id: "sc-mole-q2",
              type: "numeric",
              prompt:
                "The molar mass of water (H₂O) is 18 g/mol. How many moles are in 36 g of water?",
              answer: "2",
              hints: [
                "Use moles = mass ÷ molar mass.",
                "Mass = 36 g, molar mass = 18 g/mol.",
                "Compute 36 ÷ 18.",
              ],
              explanation:
                "moles = mass ÷ molar mass = 36 ÷ 18 = **2 moles**. The molar mass converts grams on the balance into a count of moles.",
              skill: "Mass to moles",
              difficulty: 2,
              misconception: "Multiplying mass by molar mass instead of dividing.",
            },
            {
              id: "sc-mole-q3",
              type: "numeric",
              prompt:
                "Calculate the molar mass of water, H₂O, in g/mol. (H = 1, O = 16)",
              answer: "18",
              hints: [
                "There are two hydrogen atoms and one oxygen atom.",
                "Add 2 × 1 for the hydrogens.",
                "Then add 16 for the oxygen: 2 + 16.",
              ],
              explanation:
                "H₂O has two H (2 × 1 = 2) and one O (16), so molar mass = 2 + 16 = **18 g/mol**.",
              skill: "Calculating molar mass",
              difficulty: 2,
              misconception: "Forgetting there are two hydrogen atoms, giving 17 instead of 18.",
            },
            {
              id: "sc-mole-q4",
              type: "numeric",
              prompt:
                "How many moles are in 1.2044 × 10²⁴ atoms, given that one mole is 6.022 × 10²³ atoms?",
              answer: "2",
              hints: [
                "moles = number of particles ÷ Avogadro's number.",
                "Divide 1.2044 × 10²⁴ by 6.022 × 10²³.",
                "1.2044 × 10²⁴ is exactly twice 6.022 × 10²³.",
              ],
              explanation:
                "moles = particles ÷ Nₐ = (1.2044 × 10²⁴) ÷ (6.022 × 10²³) = **2 moles**. Dividing by Avogadro's number turns a particle count into moles.",
              skill: "Particles to moles",
              difficulty: 3,
              misconception: "Multiplying by Avogadro's number instead of dividing when going from particles to moles.",
            },
            {
              id: "sc-mole-q5",
              type: "mcq",
              prompt: "In the balanced equation 2H₂ + O₂ → 2H₂O, how many moles of O₂ react with 2 moles of H₂?",
              choices: ["2 moles", "1 mole", "4 moles", "0.5 moles"],
              answer: "1 mole",
              hints: [
                "Read the coefficients: they give the mole ratio.",
                "The ratio of H₂ to O₂ is 2 : 1.",
                "So 2 moles of H₂ pair with half as many O₂.",
              ],
              explanation:
                "The coefficients give the ratio 2 H₂ : 1 O₂, so 2 moles of H₂ react with **1 mole of O₂**. Balanced-equation coefficients are mole ratios.",
              skill: "Stoichiometry",
              difficulty: 2,
              misconception: "Assuming a 1:1 ratio and reading 2 moles of O₂, ignoring the coefficients.",
            },
            {
              id: "sc-mole-q6",
              type: "numeric",
              prompt:
                "How many moles are in 9 g of water (molar mass 18 g/mol)?",
              answer: "0.5",
              hints: [
                "Use moles = mass ÷ molar mass.",
                "Mass = 9 g, molar mass = 18 g/mol.",
                "Compute 9 ÷ 18.",
              ],
              explanation:
                "moles = 9 ÷ 18 = **0.5 moles**. (That is 0.5 × 6.022 × 10²³ = 3.011 × 10²³ water molecules.)",
              skill: "Mass to moles",
              difficulty: 2,
              misconception: "Rounding 9 ÷ 18 to 2 instead of computing 0.5.",
            },
          ],
        },
        {
          id: "laws-of-motion",
          title: "Newton's Laws of Motion",
          minutes: 30,
          objectives: [
            "State Newton's three laws of motion",
            "Use F = ma to relate force, mass and acceleration",
            "Explain inertia and identify action–reaction pairs",
            "Apply the laws to everyday situations",
          ],
          sections: [
            {
              kind: "concept",
              title: "The First Law: Inertia",
              body:
                "**Newton's first law** states that an object stays at rest, or keeps moving at constant velocity in a straight line, *unless acted on by an unbalanced (net) force*. This tendency to keep doing what it is already doing is called **inertia**, and it increases with **mass** — a loaded truck is far harder to start or stop than a bicycle.\n\nThe key word is **unbalanced**. Forces that cancel out (balanced) cause no change in motion; only a *net* force does. A book on a table has gravity pulling down and the table pushing up in balance, so it stays put.\n\nThe first law overturns everyday intuition: a moving object does not need a force to *keep* moving — it needs one only to *change* how it moves.",
            },
            {
              kind: "example",
              title: "The Second Law: F = ma",
              body:
                "**Newton's second law** makes the first law quantitative: the net force on an object equals its mass times its acceleration:\n\n`F = m × a`\n\nForce is in **newtons (N)**, mass in kilograms, acceleration in m/s². So pushing a 2 kg trolley with a net force of 10 N gives an acceleration of a = F/m = 10/2 = **5 m/s²**. Double the force and you double the acceleration; double the mass and you halve it.\n\nThis single equation explains why a lighter object accelerates more for the same push, and it is the workhorse of mechanics — rearrange it as F = ma, a = F/m, or m = F/a depending on what you need to find.",
            },
            {
              kind: "concept",
              title: "The Third Law: Action and Reaction",
              body:
                "**Newton's third law** states that for every action there is an **equal and opposite reaction**: if object A pushes on object B, then B pushes back on A with the same size force in the opposite direction.\n\nCrucially, the two forces act on **different objects**, which is why they do not simply cancel. When you step forward, your foot pushes back on the ground and the ground pushes you forward — that forward push is what moves you. A rocket pushes exhaust gases down and the gases push the rocket up.\n\nSpotting genuine **action–reaction pairs** — always the same type of force, equal in size, opposite in direction, on two different bodies — is the classic skill this law tests.",
            },
            {
              kind: "tip",
              title: "Weight, Mass and Common Traps",
              body:
                "A frequent confusion: **mass** (in kg) is how much matter an object contains and never changes, while **weight** (in newtons) is the *force* of gravity on it, weight = m × g, where g ≈ 9.8 m/s² on Earth. So a 2 kg bag has weight ≈ 19.6 N on Earth but less on the Moon — same mass, different weight.\n\nAnother trap in the second law: F must be the **net** force. If a 10 N push meets 4 N of friction, the object accelerates under the *net* 6 N, not 10 N. Always add up forces (with direction) to find the net force before using F = ma.",
            },
            {
              kind: "realworld",
              title: "The Laws That Built the Modern World",
              body:
                "Newton's laws describe motion from a dropped pencil to a spacecraft. **Seatbelts and airbags** exist because of the first law: in a crash the car stops but your body's inertia keeps it moving forward. **Car and rocket design** rests on F = ma — engineers balance engine force against mass to hit target accelerations.\n\nThe third law launches every **rocket and jet**, lets **swimmers** push water back to move forward, and explains the recoil of a fired gun. Space agencies still use these three laws, written down in 1687, to plot missions to other planets. Few ideas in science are so old, so simple, and so completely essential.",
            },
          ],
          vocabulary: [
            { term: "inertia", definition: "An object's resistance to a change in its motion; it increases with mass." },
            { term: "net (unbalanced) force", definition: "The overall force left after all forces on an object are combined with direction." },
            { term: "newton (N)", definition: "The SI unit of force; 1 N accelerates 1 kg at 1 m/s²." },
            { term: "weight", definition: "The force of gravity on an object, weight = mass × g." },
            { term: "action–reaction pair", definition: "Two equal, opposite forces acting on two different objects (Newton's third law)." },
          ],
          questions: [
            {
              id: "sc-motion-q1",
              type: "numeric",
              prompt:
                "A net force of 10 N acts on a 2 kg trolley. Using F = ma, find its acceleration in m/s².",
              answer: "5",
              hints: [
                "Rearrange F = ma to a = F ÷ m.",
                "F = 10 N, m = 2 kg.",
                "Compute 10 ÷ 2.",
              ],
              explanation:
                "a = F/m = 10/2 = **5 m/s²**. Newton's second law rearranges to a = F ÷ m.",
              skill: "F = ma",
              difficulty: 2,
              misconception: "Multiplying force by mass instead of dividing to find acceleration.",
            },
            {
              id: "sc-motion-q2",
              type: "text",
              prompt:
                "An object's resistance to a change in its state of motion is called ______. (one word)",
              answer: "inertia",
              acceptable: ["inertia", "inertial"],
              hints: [
                "It is the central idea of Newton's first law.",
                "It increases with an object's mass.",
                "It starts with 'iner-'.",
              ],
              explanation:
                "**Inertia** is the tendency of an object to keep doing what it is doing — staying at rest or moving steadily — and it increases with mass.",
              skill: "First law",
              difficulty: 1,
              misconception: "Confusing inertia (resistance to change) with momentum (mass in motion).",
            },
            {
              id: "sc-motion-q3",
              type: "numeric",
              prompt:
                "A force of 20 N accelerates a mass at 4 m/s². Using F = ma, find the mass in kg.",
              answer: "5",
              hints: [
                "Rearrange F = ma to m = F ÷ a.",
                "F = 20 N, a = 4 m/s².",
                "Compute 20 ÷ 4.",
              ],
              explanation:
                "m = F/a = 20/4 = **5 kg**. The second law rearranges three ways; here we solve for mass.",
              skill: "F = ma",
              difficulty: 2,
              misconception: "Dividing acceleration by force instead of force by acceleration.",
            },
            {
              id: "sc-motion-q4",
              type: "mcq",
              prompt: "Which of these is the best statement of Newton's third law?",
              choices: [
                "An object stays still unless pushed",
                "Force equals mass times acceleration",
                "For every action there is an equal and opposite reaction",
                "Heavier objects fall faster",
              ],
              answer: "For every action there is an equal and opposite reaction",
              hints: [
                "The third law is about pairs of forces.",
                "It involves two objects pushing on each other.",
                "The forces are equal in size and opposite in direction.",
              ],
              explanation:
                "Newton's third law: **for every action there is an equal and opposite reaction**. The two forces act on *different* objects, which is why they do not cancel. (The first option is the first law; the second is F = ma.)",
              skill: "Third law",
              difficulty: 1,
              misconception: "Thinking the action–reaction forces cancel out, forgetting they act on different objects.",
            },
            {
              id: "sc-motion-q5",
              type: "numeric",
              prompt:
                "A 10 N push acts on a box, but 4 N of friction opposes it. Using the NET force with F = ma, find the acceleration of a 2 kg box in m/s².",
              answer: "3",
              hints: [
                "First find the net force: push minus friction.",
                "Net force = 10 − 4 = 6 N.",
                "Then a = net force ÷ mass = 6 ÷ 2.",
              ],
              explanation:
                "The net force is 10 − 4 = 6 N, so a = F/m = 6/2 = **3 m/s²**. Always use the *net* force in F = ma, not the applied force alone.",
              skill: "Net force",
              difficulty: 3,
              misconception: "Using the 10 N push directly and ignoring the 4 N of friction, giving 5 m/s².",
            },
            {
              id: "sc-motion-q6",
              type: "numeric",
              prompt:
                "Calculate the weight of a 2 kg bag on Earth, using weight = mass × g with g = 9.8 m/s². Give the answer in newtons.",
              answer: "19.6",
              hints: [
                "Weight is a force: weight = mass × g.",
                "mass = 2 kg, g = 9.8 m/s².",
                "Compute 2 × 9.8.",
              ],
              explanation:
                "weight = m × g = 2 × 9.8 = **19.6 N**. Mass (2 kg) is the matter present; weight (19.6 N) is the gravitational force on it — different quantities with different units.",
              skill: "Weight vs mass",
              difficulty: 3,
              misconception: "Reporting the weight as 2 (the mass in kg) rather than the force 19.6 N.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — LIVING THINGS & MATERIALS · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "living-things-materials-primary",
      title: "Living Things & Materials",
      description:
        "Explore the world! Find out what makes something alive, how plants and animals are different, and what everyday materials are made for.",
      color: "#22c55e",
      band: "g3-5",
      lessons: [
        {
          id: "living-and-nonliving",
          title: "Living & Non-Living Things",
          minutes: 18,
          objectives: [
            "List the things all living things do",
            "Sort things into living and non-living",
            "Explain how plants and animals get food differently",
            "Know that living things grow and reproduce",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Makes Something Alive?",
              body:
                "**Living things** all do certain things. They **grow**, they need **food**, **water** and **air**, they can **move** in some way, they **sense** the world around them, and they can **reproduce** (make more of their kind).\n\nA cat, a tree and a tiny ant are all living. A rock, a spoon and a toy car are **non-living** — they do not grow, eat or make babies. A quick test: *Does it grow and need food?* If yes, it is alive.",
            },
            {
              kind: "concept",
              title: "Plants and Animals Are Different",
              body:
                "Both plants and animals are living, but they get food in different ways. **Plants make their own food** using sunlight, water and air — they do not need to eat anything. Their green leaves catch the sunlight.\n\n**Animals cannot make their own food**, so they must **eat** — some eat plants, some eat other animals. You are an animal too, and you eat food to live and grow.",
            },
            {
              kind: "example",
              title: "Sorting Living and Non-Living",
              body:
                "Let's sort some things. A **sunflower** grows, needs water and sunlight, and makes seeds — it is **living**. A **bicycle** does not grow or eat, even though it can move when you pedal — it is **non-living**.\n\nBe careful: something that *moves* is not always alive (a river moves but is non-living), and something *still* can be alive (a sleeping cat). The real test is growing, feeding and reproducing.",
            },
            {
              kind: "tip",
              title: "Living Things Grow and Change",
              body:
                "All living things **grow** and **change** over their lives. A tiny seed grows into a tall plant; a baby animal grows into an adult; a caterpillar changes into a butterfly.\n\nNon-living things do not grow by themselves. A rock stays the same size unless something else breaks it. Growing and changing on its own is a big clue that something is alive.",
            },
            {
              kind: "realworld",
              title: "Caring for Living Things",
              body:
                "Knowing what living things need helps us **look after** them. A pet needs food, water and space to move. A plant needs water and sunlight. If we forget what they need, they cannot stay healthy.\n\nUnderstanding living things also helps us care for nature — keeping habitats clean so animals and plants have what they need to live.",
            },
          ],
          vocabulary: [
            { term: "living thing", definition: "Something that grows, needs food, water and air, and can reproduce." },
            { term: "non-living", definition: "Something that does not grow, feed or reproduce, like a rock." },
            { term: "reproduce", definition: "To make more living things of the same kind." },
            { term: "sense", definition: "To notice things around you, like light, sound or touch." },
          ],
          questions: [
            {
              id: "sc-p35-lv-q1",
              type: "mcq",
              prompt: "Which of these is a LIVING thing?",
              choices: ["A rock", "A tree", "A spoon", "A toy car"],
              answer: "A tree",
              hints: ["Which one grows and needs water?", "Which one is part of nature and alive?", "Trees make seeds."],
              explanation: "A **tree** is living — it grows, needs water, air and sunlight, and makes seeds. The rock, spoon and toy car are all non-living.",
              skill: "Living vs non-living",
              difficulty: 1,
              misconception: "Thinking anything that can move (like a toy car) is alive.",
            },
            {
              id: "sc-p35-lv-q2",
              type: "mcq",
              prompt: "How do plants get their food?",
              choices: ["They eat other plants", "They make it using sunlight", "They buy it", "They do not need food"],
              answer: "They make it using sunlight",
              hints: ["Plants have green leaves for a reason.", "They use sunlight, water and air.", "They don't eat like animals do."],
              explanation: "**Plants make their own food** using sunlight, water and air. That is why they have green leaves to catch the sunlight — they don't need to eat.",
              skill: "Plant nutrition",
              difficulty: 2,
              misconception: "Thinking plants eat food from the soil like animals eat meals.",
            },
            {
              id: "sc-p35-lv-q3",
              type: "text",
              prompt: "Name one thing ALL living things need to stay alive. (one word — food, water or air)",
              answer: "water",
              acceptable: ["water", "food", "air", "oxygen"],
              hints: ["Think what you need every day.", "You drink it, breathe it, or eat it.", "Food, water or air are all correct."],
              explanation: "All living things need **water** (and also food and air) to stay alive. These are basic needs for every living thing.",
              skill: "Needs of living things",
              difficulty: 1,
              misconception: "Naming something only some living things need, like toys or houses.",
            },
            {
              id: "sc-p35-lv-q4",
              type: "mcq",
              prompt: "Why is a river considered NON-living, even though it moves?",
              choices: [
                "It does not grow, feed or reproduce",
                "It is too big",
                "It is wet",
                "It is cold",
              ],
              answer: "It does not grow, feed or reproduce",
              hints: ["Moving does not mean alive.", "Think about the real test for life.", "Does a river eat or make babies?"],
              explanation: "A river is **non-living** because it does not grow, feed or reproduce — even though it moves. Movement alone does not make something alive.",
              skill: "Living vs non-living",
              difficulty: 3,
              misconception: "Believing anything that moves must be alive.",
            },
            {
              id: "sc-p35-lv-q5",
              type: "mcq",
              prompt: "A caterpillar changes into a butterfly. This shows that living things:",
              choices: ["Stay exactly the same", "Grow and change", "Are made of metal", "Never move"],
              answer: "Grow and change",
              hints: ["Think about what happened to the caterpillar.", "It became something new.", "Living things do this over their lives."],
              explanation: "A caterpillar becoming a butterfly shows that living things **grow and change** over their lives. Non-living things don't change like this on their own.",
              skill: "Growth and change",
              difficulty: 2,
              misconception: "Thinking only size changes, missing that living things transform as they grow.",
            },
          ],
        },
        {
          id: "materials-and-properties",
          title: "Materials & Their Properties",
          minutes: 18,
          objectives: [
            "Name common materials like wood, metal, plastic and glass",
            "Describe properties such as hard, soft, waterproof and see-through",
            "Match a material to a good use for it",
            "Explain why we choose materials for their properties",
          ],
          sections: [
            {
              kind: "concept",
              title: "Everything Is Made of Materials",
              body:
                "A **material** is what an object is made of. A spoon might be made of **metal**, a chair of **wood**, a bottle of **plastic**, and a window of **glass**.\n\nOther everyday materials are **paper**, **fabric** (cloth), **rubber** and **stone**. The same object can even use several materials — a shoe has rubber, fabric and maybe metal all together.",
            },
            {
              kind: "concept",
              title: "Properties Describe Materials",
              body:
                "A **property** is a word that describes what a material is like. Materials can be **hard** or **soft**, **rough** or **smooth**, **bendy** (flexible) or **stiff**, **see-through** (transparent) or not, and **waterproof** or soak-up-water.\n\nGlass is **transparent** so you can see through it. Metal is **hard** and **strong**. A sponge is **soft** and soaks up water. Properties help us describe and compare materials.",
            },
            {
              kind: "example",
              title: "The Right Material for the Job",
              body:
                "We pick materials because of their **properties**. A window is made of **glass** because it is **transparent** — you can see out! Raincoats are made of **plastic** because it is **waterproof** and keeps you dry.\n\nA saucepan is **metal** because it is strong and lets heat through for cooking. Choosing the right material means matching the property to the job.",
            },
            {
              kind: "tip",
              title: "Testing Materials",
              body:
                "Scientists **test** materials to learn their properties. You can test if something is **waterproof** by dripping water on it, or if it is **flexible** by gently bending it.\n\nYou can test which materials **float** or **sink** in water — wood usually floats, a metal coin sinks. Testing lets us find the best material before we build something.",
            },
            {
              kind: "realworld",
              title: "Choosing Materials Wisely",
              body:
                "Everything around you was made by choosing materials on purpose. Builders pick strong **brick** and **steel** for houses, and soft **cotton** for clothes.\n\nToday people also think about which materials are kind to the planet — ones that can be **recycled** or that don't create waste. Understanding materials helps us build better and look after the Earth.",
            },
          ],
          vocabulary: [
            { term: "material", definition: "What an object is made of, like wood, metal or plastic." },
            { term: "property", definition: "A word describing what a material is like, such as hard or waterproof." },
            { term: "transparent", definition: "See-through, like glass." },
            { term: "waterproof", definition: "Keeps water out and does not soak it up." },
          ],
          questions: [
            {
              id: "sc-p35-mat-q1",
              type: "mcq",
              prompt: "Why are windows usually made of glass?",
              choices: ["Because it is soft", "Because it is transparent (see-through)", "Because it is bendy", "Because it soaks up water"],
              answer: "Because it is transparent (see-through)",
              hints: ["Think about what a window is for.", "You need to see out of it.", "Glass has a special see-through property."],
              explanation: "Windows are made of **glass** because it is **transparent** — you can see through it. We match the material's property to the job.",
              skill: "Materials and uses",
              difficulty: 1,
              misconception: "Choosing a property that doesn't fit the job, like 'soft' for a window.",
            },
            {
              id: "sc-p35-mat-q2",
              type: "mcq",
              prompt: "A raincoat needs to keep you dry. Which property is most important?",
              choices: ["Waterproof", "See-through", "Heavy", "Rough"],
              answer: "Waterproof",
              hints: ["A raincoat is used in the rain.", "It must stop water getting through.", "Which property keeps water out?"],
              explanation: "A raincoat must be **waterproof** so the rain can't soak through and you stay dry. That is why raincoats are often made of plastic.",
              skill: "Matching properties",
              difficulty: 2,
              misconception: "Picking a property unrelated to keeping dry.",
            },
            {
              id: "sc-p35-mat-q3",
              type: "text",
              prompt: "What is the word for a material you can see through, like glass? (starts with 't')",
              answer: "transparent",
              acceptable: ["transparent", "see-through", "see through"],
              hints: ["Glass has this property.", "It means see-through.", "It starts with 'trans-'."],
              explanation: "A see-through material like glass is **transparent**. You can see straight through it.",
              skill: "Describing properties",
              difficulty: 2,
              misconception: "Confusing transparent (see-through) with waterproof or hard.",
            },
            {
              id: "sc-p35-mat-q4",
              type: "mcq",
              prompt: "You drop a wooden block and a metal coin into water. What most likely happens?",
              choices: ["Both sink", "Both float", "The wood floats and the coin sinks", "The wood sinks and the coin floats"],
              answer: "The wood floats and the coin sinks",
              hints: ["Think about what floats in the bath.", "Wood usually floats.", "A metal coin is heavy for its size and sinks."],
              explanation: "Usually **wood floats and a metal coin sinks**. Testing which materials float or sink tells us about their properties.",
              skill: "Testing materials",
              difficulty: 2,
              misconception: "Assuming all heavy-looking things sink and all light things float, without testing.",
            },
            {
              id: "sc-p35-mat-q5",
              type: "mcq",
              prompt: "Which material would be BEST for making a strong saucepan for cooking?",
              choices: ["Paper", "Metal", "Fabric", "Glass tissue"],
              answer: "Metal",
              hints: ["It must be strong and not burn.", "It needs to let heat through for cooking.", "Think what real saucepans are made of."],
              explanation: "**Metal** is best for a saucepan — it is strong, doesn't burn, and lets heat through to cook food. The property fits the job.",
              skill: "Choosing materials",
              difficulty: 1,
              misconception: "Choosing a weak or flammable material like paper for cooking.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — MY SENSES & LIVING THINGS · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "senses-living-things-primary",
      title: "My Senses & Living Things",
      description:
        "Start exploring science! Use your five senses to learn about the world, and meet the animals and plants that live all around you.",
      color: "#4ade80",
      band: "g1-2",
      lessons: [
        {
          id: "my-five-senses",
          title: "My Five Senses",
          minutes: 12,
          objectives: [
            "Name the five senses",
            "Match each sense to the body part that does it",
            "Say what each sense helps us find out",
            "Notice how we use senses every day",
          ],
          sections: [
            {
              kind: "concept",
              title: "We Have Five Senses",
              body:
                "Your body has **five senses** that help you learn about the world. They are **sight**, **hearing**, **smell**, **taste** and **touch**.\n\nEach sense uses a special body part. Your **eyes** see, your **ears** hear, your **nose** smells, your **tongue** tastes, and your **skin** feels when you touch. Together, your senses tell you all about the things around you.",
            },
            {
              kind: "concept",
              title: "What Each Sense Does",
              body:
                "**Sight** with your **eyes** lets you see colours, shapes and light. **Hearing** with your **ears** lets you hear sounds like music or a bird singing.\n\n**Smell** with your **nose** lets you smell flowers or dinner cooking. **Taste** with your **tongue** tells you if food is sweet or sour. **Touch** with your **skin** tells you if something is soft, hard, hot or cold.",
            },
            {
              kind: "example",
              title: "Using Senses Together",
              body:
                "Often we use lots of senses at once! When you eat an apple, you **see** it is red, you **smell** it, you **hear** the crunch, you **taste** it is sweet, and you **feel** it is smooth.\n\nAll five senses work as a team to help you enjoy and understand the apple. Try noticing which senses you use next time you eat!",
            },
            {
              kind: "tip",
              title: "Senses Keep Us Safe",
              body:
                "Your senses also keep you **safe**. Your eyes see a car coming, your ears hear a warning, your nose smells smoke, and your skin feels if something is too hot to touch.\n\nWhen a sense tells you something might be dangerous, it helps you stay away from harm. Senses are like helpful little alarms!",
            },
            {
              kind: "realworld",
              title: "Senses Every Day",
              body:
                "You use your senses from the moment you wake up — seeing the daylight, hearing an alarm, smelling breakfast.\n\nSome people's senses work in different ways, and they may use other senses more, or clever tools to help. Every sense is special and helps us enjoy the world around us.",
            },
          ],
          vocabulary: [
            { term: "senses", definition: "The five ways we learn about the world: sight, hearing, smell, taste and touch." },
            { term: "sight", definition: "Seeing with your eyes." },
            { term: "hearing", definition: "Hearing sounds with your ears." },
            { term: "touch", definition: "Feeling things with your skin." },
          ],
          questions: [
            {
              id: "sc-p12-sen-q1",
              type: "numeric",
              prompt: "How many senses does your body have?",
              answer: "5",
              hints: ["Count them: sight, hearing, smell…", "…taste and touch.", "It is the number of fingers on one hand."],
              explanation: "You have **5** senses: sight, hearing, smell, taste and touch. Each helps you learn about the world.",
              skill: "The five senses",
              difficulty: 1,
              misconception: "Forgetting one of the five senses and counting only four.",
            },
            {
              id: "sc-p12-sen-q2",
              type: "text",
              prompt: "Which body part do you use to SEE? (one word)",
              answer: "eyes",
              acceptable: ["eyes", "eye", "my eyes"],
              hints: ["They are on your face, above your nose.", "You blink them.", "You use them to look at things."],
              explanation: "You see with your **eyes**. Sight lets you notice colours, shapes and light.",
              skill: "Matching senses",
              difficulty: 1,
              misconception: "Mixing up which body part does which sense.",
            },
            {
              id: "sc-p12-sen-q3",
              type: "text",
              prompt: "Which sense do you use to find out if music is loud or soft? (one word)",
              answer: "hearing",
              acceptable: ["hearing", "hear", "ears", "sound"],
              hints: ["You use your ears.", "It is all about sounds.", "It starts with 'h'."],
              explanation: "You use **hearing** (with your ears) to notice sounds like loud or soft music.",
              skill: "Matching senses",
              difficulty: 2,
              misconception: "Confusing hearing (sound) with sight (seeing).",
            },
            {
              id: "sc-p12-sen-q4",
              type: "text",
              prompt: "You use your tongue for which sense — telling if food is sweet or sour? (one word)",
              answer: "taste",
              acceptable: ["taste", "tasting"],
              hints: ["Your tongue does this.", "Sweet, sour, salty…", "It is what you do when you eat."],
              explanation: "You use **taste** with your tongue to tell if food is sweet, sour, salty or bitter.",
              skill: "Matching senses",
              difficulty: 2,
              misconception: "Confusing taste (tongue) with smell (nose), which often work together.",
            },
            {
              id: "sc-p12-sen-q5",
              type: "mcq",
              prompt: "Which sense helps keep you safe by feeling that a pan is too HOT to touch?",
              choices: ["Touch", "Hearing", "Sight", "Smell"],
              answer: "Touch",
              hints: ["You feel it with your skin.", "It tells you hot, cold, soft and hard.", "Which sense uses your skin?"],
              explanation: "**Touch**, using your skin, tells you if something is too hot — so you don't get hurt. Senses help keep us safe.",
              skill: "Senses and safety",
              difficulty: 2,
              misconception: "Thinking you would see or hear heat, rather than feel it by touch.",
            },
          ],
        },
        {
          id: "animals-and-plants",
          title: "Animals & Plants Around Us",
          minutes: 12,
          objectives: [
            "Know that animals and plants are living things",
            "Name the main parts of a plant",
            "Say what plants and animals need to live",
            "Match baby animals to their parents",
          ],
          sections: [
            {
              kind: "concept",
              title: "Living Things Around Us",
              body:
                "**Animals** and **plants** are living things — they are alive and they grow. Dogs, birds, fish and bees are all **animals**. Trees, grass, flowers and vegetables are all **plants**.\n\nLiving things are different from non-living things like rocks or toys. Living things grow bigger, need food and water, and can make more of their own kind.",
            },
            {
              kind: "concept",
              title: "The Parts of a Plant",
              body:
                "A plant has special parts. The **roots** grow down into the soil and drink up water. The **stem** holds the plant up. The **leaves** catch sunlight to help the plant make food. Many plants also grow **flowers**.\n\nEach part has an important job. Together they help the plant grow tall and healthy.",
            },
            {
              kind: "example",
              title: "What Living Things Need",
              body:
                "**Plants** need **water**, **sunlight** and **air** to grow. That is why we water plants and put them near a window!\n\n**Animals** need **food**, **water**, **air** and a safe place to live. A pet dog needs food and water, and a bird needs a nest. All living things need care to stay healthy.",
            },
            {
              kind: "tip",
              title: "Baby Animals",
              body:
                "Baby animals often have their own special names. A baby dog is a **puppy**, a baby cat is a **kitten**, a baby cow is a **calf**, and a baby sheep is a **lamb**.\n\nBaby animals grow up to look like their parents. A puppy grows into a dog, and a kitten grows into a cat. Growing and changing is something all living things do.",
            },
            {
              kind: "realworld",
              title: "Caring for Nature",
              body:
                "Animals and plants share the world with us. We can care for them by watering plants, feeding pets, and being gentle with creatures we meet.\n\nWhen we look after nature — not dropping litter, and letting animals live safely — we help all living things stay healthy and happy. Even little kind acts make a big difference!",
            },
          ],
          vocabulary: [
            { term: "living thing", definition: "Something that is alive, grows and needs food and water, like an animal or plant." },
            { term: "roots", definition: "The plant part that grows into the soil and drinks up water." },
            { term: "stem", definition: "The plant part that holds it up." },
            { term: "leaves", definition: "The plant parts that catch sunlight to help make food." },
          ],
          questions: [
            {
              id: "sc-p12-ap-q1",
              type: "mcq",
              prompt: "Which of these is a plant?",
              choices: ["A dog", "A tree", "A car", "A rock"],
              answer: "A tree",
              hints: ["Plants grow in the soil.", "Which one has roots and leaves?", "It is green and grows tall."],
              explanation: "A **tree** is a plant — it grows in the soil with roots and leaves. A dog is an animal, and a car and rock are non-living.",
              skill: "Animals and plants",
              difficulty: 1,
              misconception: "Confusing plants with animals or non-living things.",
            },
            {
              id: "sc-p12-ap-q2",
              type: "text",
              prompt: "Which part of a plant grows down into the soil and drinks up water? (one word)",
              answer: "roots",
              acceptable: ["roots", "root", "the roots"],
              hints: ["They are hidden underground.", "They soak up water for the plant.", "It starts with 'r'."],
              explanation: "The **roots** grow down into the soil and drink up water for the plant. They also hold the plant firmly in the ground.",
              skill: "Parts of a plant",
              difficulty: 2,
              misconception: "Mixing up the roots (underground) with the stem (above ground).",
            },
            {
              id: "sc-p12-ap-q3",
              type: "mcq",
              prompt: "What do plants need to grow?",
              choices: ["Only toys", "Water, sunlight and air", "Nothing at all", "Only darkness"],
              answer: "Water, sunlight and air",
              hints: ["Think why we water plants.", "Why do we put them near a window?", "They need light from the sun."],
              explanation: "**Plants need water, sunlight and air** to grow. That is why we water them and keep them in the light.",
              skill: "Needs of plants",
              difficulty: 2,
              misconception: "Thinking plants can grow with no water or light.",
            },
            {
              id: "sc-p12-ap-q4",
              type: "text",
              prompt: "What do we call a baby dog? (one word)",
              answer: "puppy",
              acceptable: ["puppy", "a puppy", "puppies"],
              hints: ["It is a small, playful young dog.", "It grows up into a dog.", "It starts with 'p'."],
              explanation: "A baby dog is a **puppy**. Baby animals often have special names — like a kitten for a cat, and a calf for a cow.",
              skill: "Baby animals",
              difficulty: 1,
              misconception: "Using the adult name instead of the baby name.",
            },
            {
              id: "sc-p12-ap-q5",
              type: "mcq",
              prompt: "Which of these is a LIVING thing?",
              choices: ["A toy car", "A butterfly", "A spoon", "A stone"],
              answer: "A butterfly",
              hints: ["Living things grow and need food.", "Which one is a real creature?", "It flies and was once a caterpillar."],
              explanation: "A **butterfly** is living — it grows, needs food, and was once a caterpillar. Toys, spoons and stones are non-living.",
              skill: "Living things",
              difficulty: 1,
              misconception: "Thinking anything that can be moved is alive.",
            },
          ],
        },
      ],
    },
  ],
};
