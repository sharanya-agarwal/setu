import type { Subject } from "@/lib/types";

// Complete IB MYP Grade 7 Individuals & Societies content.
export const societies: Subject = {
  id: "societies",
  name: "Individuals & Societies",
  tagline: "Question. Investigate. Connect.",
  icon: "🌍",
  accent: "#fbbf24",
  units: [
    {
      id: "biomes-and-our-planet",
      title: "Biomes & Our Planet",
      description:
        "**Big Inquiry Question: How does climate shape life on Earth — and how are our choices reshaping it?**\n\nIn this unit you become a physical geographer. You will discover why the same planet grows steaming rainforests in one place and frozen tundra in another, learn to read the data that scientists use as evidence, and trace the *cause-and-consequence* chains that link our energy choices to the future of every biome. Along the way you will weigh up different people's viewpoints on how we should power our world.",
      color: "#fbbf24",
      band: "g6-8",
      lessons: [
        {
          id: "biomes-what-is-a-biome",
          title: "What Makes a Biome?",
          minutes: 18,
          objectives: [
            "Define what a biome is and explain how it differs from a habitat or an ecosystem.",
            "Identify temperature and precipitation as the two main abiotic factors that shape a biome.",
            "Describe adaptations that help plants and animals survive in a particular biome.",
            "Explain a cause-and-consequence chain that links climate to the living things in a biome.",
          ],
          sections: [
            {
              kind: "concept",
              title: "What is a biome?",
              body: "A **biome** is a very large region of the planet defined by its *climate* and by the communities of plants and animals that have adapted to live there. Tropical rainforest, hot desert, grassland and tundra are all biomes.\n\nThe key idea is *scale*. A single pond is a small **habitat**, and the weather outside your window today is just *weather*. A biome is much bigger: think of the vast band of rainforest stretching across the Equator, or the frozen tundra ringing the Arctic.",
            },
            {
              kind: "concept",
              title: "Climate is the architect",
              body: "Two **abiotic** (non-living) factors do most of the work in deciding which biome forms in a place: **temperature** and **precipitation** (rain and snow).\n\nTogether they decide which plants can grow, and the plants decide which animals can survive. A warm, wet climate can support tall, dense forests, while a cold or dry climate supports only tough, low-growing plants. This is why geographers say *climate is the architect of a biome*.",
            },
            {
              kind: "example",
              title: "Two biomes, two climates",
              body: "Compare a *tropical rainforest* and a *hot desert*. The rainforest is warm all year (around 27°C) and soaked by over 2000 mm of rain, so plants grow in thick layers and **biodiversity** is enormous.\n\nThe desert may be just as hot but receives under 250 mm of rain a year. Here a cactus survives by storing water in a thick stem and shrinking its leaves into spines to cut water loss. Same heat, very different rainfall — and so a completely different biome.",
            },
            {
              kind: "tip",
              title: "Biome, habitat or ecosystem?",
              body: "Students often mix these up. A quick way to remember: a **habitat** is the *home* of one species, an *ecosystem* is a community of living things plus their non-living surroundings, and a **biome** is a *huge* region grouping many similar ecosystems under one climate. When a question mentions climate and a whole region, it is talking about a biome.",
            },
            {
              kind: "realworld",
              title: "Where do you live?",
              body: "Every place on Earth sits inside a biome. Your **latitude** — how far you are from the Equator — strongly influences the temperature you experience, because it controls how much solar energy reaches you.\n\nNext time you look at a world map, notice how biomes form bands running roughly east to west: hot and wet near the Equator, colder towards the poles. Geography is happening right where you stand.",
            },
          ],
          questions: [
            {
              id: "biome-basics-q1",
              type: "mcq",
              prompt: "Which statement best describes a **biome**?",
              choices: [
                "A large region defined by its climate, plants and animals",
                "A single pond and the fish living in it",
                "The weather in a place on one particular day",
                "A zoo that keeps animals from around the world",
              ],
              answer: "A large region defined by its climate, plants and animals",
              hints: [
                "Think about scale: is a biome small and local, or large and defined by climate?",
                "Rule out any option that describes a single small place or a single day.",
                "Look for the choice that mentions a large region tied to climate, plants and animals.",
              ],
              explanation:
                "A **biome** is a large geographic region defined by its climate and the communities of plants and animals adapted to it — for example, tropical rainforest or desert. A single pond is a *habitat* or small ecosystem, and one day's conditions are *weather*, not a biome. Scale and climate are the key ideas.",
              skill: "Classifying biomes",
              difficulty: 1,
              misconception:
                "Confusing a biome (a large climate region) with a small local habitat or with daily weather.",
            },
            {
              id: "biome-basics-q2",
              type: "mcq",
              prompt:
                "Which two abiotic factors most strongly determine which biome forms in a region?",
              choices: [
                "Temperature and precipitation",
                "Wind speed and cloud colour",
                "The number of insects and birds",
                "Soil price and land ownership",
              ],
              answer: "Temperature and precipitation",
              hints: [
                "Which measurements describe a region's climate over many years?",
                "Living things and prices are not climate factors, so cross them out.",
                "You need the pair that together describe how hot and how wet a place is.",
              ],
              explanation:
                "Biomes are shaped mainly by **temperature** and **precipitation** (rainfall and snowfall). Together these decide which plants can grow, and the plants then determine which animals can live there. Factors like the number of insects are *results* of the biome, not its causes.",
              skill: "Classifying biomes",
              difficulty: 1,
              misconception:
                "Choosing living things or irrelevant factors instead of the two key climate factors.",
            },
            {
              id: "biome-basics-q3",
              type: "text",
              prompt:
                "An *abiotic* factor is a non-living part of an environment. Give one abiotic factor (one word) that helps shape a biome.",
              answer: "temperature",
              acceptable: [
                "rainfall",
                "precipitation",
                "sunlight",
                "light",
                "water",
                "soil",
                "climate",
              ],
              hints: [
                "Abiotic means non-living — think about physical conditions you could measure.",
                "Name something you could read off a thermometer, rain gauge or light meter.",
                "A single non-living condition such as heat or rainfall will do.",
              ],
              explanation:
                "An *abiotic* (non-living) factor is a physical condition such as **temperature**, rainfall, sunlight, water or soil. These conditions set the limits on which organisms can survive. Living things like plants and animals are *biotic*, not abiotic.",
              skill: "Classifying biomes",
              difficulty: 2,
              misconception:
                "Naming a living thing (biotic factor) instead of a non-living condition.",
            },
            {
              id: "biome-basics-q4",
              type: "mcq",
              prompt:
                "A cactus has a thick, waxy stem and spines instead of leaves. In which biome is this plant best adapted to survive, and why?",
              choices: [
                "Desert — it stores water and reduces water loss",
                "Tropical rainforest — it needs constant rain",
                "Tundra — it must shed heavy snow",
                "Ocean — it floats on salt water",
              ],
              answer: "Desert — it stores water and reduces water loss",
              hints: [
                "Ask what problem a waxy stem and spines are designed to solve.",
                "These features store water and cut water loss — which climate demands that?",
                "Match the water-saving adaptation to the driest biome in the list.",
              ],
              explanation:
                "The cactus's waxy stem stores water and its spines reduce water loss (and grazing) — perfect for a hot, dry **desert**. A rainforest is far too wet to need water storage, and a tundra's main challenge is cold, not drought. An adaptation is a clue to a biome's climate.",
              skill: "Classifying biomes",
              difficulty: 2,
              misconception:
                "Failing to link the water-saving adaptation to a dry climate.",
            },
            {
              id: "biome-basics-q5",
              type: "mcq",
              prompt:
                "Complete the cause-and-consequence chain: *heavy year-round rainfall and warm temperatures* lead to *dense plant growth*, which in turn leads to...",
              choices: [
                "high biodiversity, because more plants support more animals",
                "a desert, because plants block the rain",
                "fewer species, because plants use up all the space",
                "colder temperatures, because plants freeze the air",
              ],
              answer:
                "high biodiversity, because more plants support more animals",
              hints: [
                "Follow the arrows: warmth plus rain gives many plants, which gives what?",
                "More plants means more food and shelter for other organisms.",
                "Choose the consequence in which the number of species is high.",
              ],
              explanation:
                "This is a cause-and-consequence chain: warmth and rain (the cause) support dense plant growth, and abundant plants provide food and shelter, supporting many animal species — giving **high biodiversity**. Each link makes the next more likely, which is why rainforests are the most biodiverse biomes on Earth.",
              skill: "Cause and consequence",
              difficulty: 2,
              misconception:
                "Breaking the causal chain and missing that more plant life supports more animal life.",
            },
            {
              id: "biome-basics-q6",
              type: "mcq",
              prompt:
                "Tropical rainforests are found near the **Equator**, while tundra is found near the **poles**. Which factor best explains this pattern?",
              choices: [
                "Latitude affects how much solar energy a region receives",
                "Countries near the Equator simply plant more trees",
                "The poles have no soil at all",
                "Rainforests are man-made and tundra is natural",
              ],
              answer:
                "Latitude affects how much solar energy a region receives",
              hints: [
                "Think about why the Equator is hot and the poles are cold.",
                "The angle and amount of sunlight changes as you move away from the Equator.",
                "Pick the option about latitude controlling incoming solar energy.",
              ],
              explanation:
                "Regions near the **Equator** receive intense, direct sunlight all year, so they are warm; regions near the poles receive weak, angled sunlight, so they are cold. This variation with **latitude** explains why biomes form in bands from the Equator to the poles.",
              skill: "Classifying biomes",
              difficulty: 3,
              misconception:
                "Missing that latitude controls the solar energy that drives temperature.",
            },
            {
              id: "biome-basics-q7",
              type: "text",
              prompt:
                "What word describes the *variety of living things* found in a biome? (One word beginning with 'b'.)",
              answer: "biodiversity",
              acceptable: ["bio-diversity", "biological diversity"],
              hints: [
                "It combines 'bio' (life) with the idea of 'diversity' (variety).",
                "It is a single word meaning the range of different species present.",
                "Say the variety-of-life word that starts with 'b'.",
              ],
              explanation:
                "**Biodiversity** means the variety of different species living in an area. Biomes with stable, warm, wet climates — like rainforests — tend to have the highest biodiversity, while harsh biomes such as tundra have far less.",
              skill: "Classifying biomes",
              difficulty: 1,
              misconception:
                "Using a vaguer word like 'population' that describes numbers of one species, not variety.",
            },
          ],
          vocabulary: [
            {
              term: "Biome",
              definition:
                "A very large region of Earth defined by its climate and the plants and animals adapted to live there.",
            },
            {
              term: "Precipitation",
              definition:
                "Water that falls from the sky, including rain, snow, sleet and hail.",
            },
            {
              term: "Abiotic factor",
              definition:
                "A non-living part of an environment, such as temperature, water, sunlight or soil.",
            },
            {
              term: "Adaptation",
              definition:
                "A feature or behaviour that helps a living thing survive in its particular environment.",
            },
            {
              term: "Biodiversity",
              definition: "The variety of different species living in an area.",
            },
            {
              term: "Latitude",
              definition:
                "How far north or south of the Equator a place is, which strongly affects its climate.",
            },
          ],
        },
        {
          id: "biomes-climate-graphs",
          title: "Climate Graphs & Data Skills",
          minutes: 22,
          objectives: [
            "Read temperature and precipitation values from a climate graph.",
            "Calculate the annual temperature range and the total or average rainfall.",
            "Use climate data as evidence to decide which biome a place belongs to.",
            "Describe patterns and anomalies in a data set using precise language.",
          ],
          sections: [
            {
              kind: "concept",
              title: "Reading a climate graph",
              body: "A **climate graph** shows a place's average weather across the twelve months of a year. By convention, **temperature** is drawn as a smooth *line* and **precipitation** is drawn as *bars*.\n\nThe two data sets use different vertical axes: temperature (°C) is usually on the right, and rainfall (mm) on the left. The first skill is always to check *which axis* belongs to the data point you are reading.",
            },
            {
              kind: "example",
              title: "Working out the temperature range",
              body: "The **temperature range** is the *difference* between the warmest and coolest months. You *subtract*, because a range measures spread, not a total.\n\nSuppose the warmest month averages 29°C and the coolest averages 8°C. The range is 29 − 8 = 21°C. Watch out for negatives: if the coolest month is −22°C and the warmest is 10°C, the range is 10 − (−22) = 32°C.",
            },
            {
              kind: "concept",
              title: "Total and average rainfall",
              body: "To find **total** annual rainfall you *add* every month's bar together. To find the **average** (mean) monthly rainfall you take that total and divide by 12.\n\nFor example, a rainforest with 2400 mm of rain spread evenly across the year averages 2400 ÷ 12 = 200 mm each month. Totals are useful for comparing whole years; averages summarise a year in a single figure.",
            },
            {
              kind: "tip",
              title: "Describe the pattern, then the exception",
              body: "When you *describe* data, state the overall pattern first, then point out any **anomaly** (a value that breaks the pattern). For example: *'Rainfall is high from June to September, but there is an unusually dry spell in August.'* Using precise phrases like this — and quoting figures from the graph — is exactly what earns marks in geography.",
            },
            {
              kind: "realworld",
              title: "Data helps geographers decide",
              body: "Climate data is *evidence*. If a place is warm all year (about 27°C) with over 2000 mm of rain, the data points to a **tropical rainforest**. If it is hot but receives under 250 mm of rain, the data points to a **hot desert**.\n\nUsing two pieces of data together gives a far stronger conclusion than using one alone — a habit that makes you think like a real scientist.",
            },
          ],
          questions: [
            {
              id: "climate-graph-q1",
              type: "numeric",
              prompt:
                "A climate graph shows the warmest month averaging 29°C and the coolest month averaging 8°C. Calculate the annual **temperature range**. Give your answer in °C.",
              answer: "21",
              hints: [
                "Range means the gap between the highest and lowest values.",
                "Decide whether you should add or subtract the two temperatures.",
                "Subtract the coolest month's value from the warmest month's value.",
              ],
              explanation:
                "The **temperature range** is the difference between the warmest and coolest months: 29 − 8 = **21°C**. You subtract rather than add, because range measures the spread of the data, not a total. A large range often signals a strongly seasonal or continental climate.",
              skill: "Reading climate data",
              difficulty: 1,
              misconception:
                "Adding the two temperatures (giving 37) instead of subtracting to find the range.",
            },
            {
              id: "climate-graph-q2",
              type: "numeric",
              prompt:
                "Four months of a climate graph show rainfall of 45 mm, 60 mm, 30 mm and 25 mm. Calculate the total rainfall for these four months. Give your answer in mm.",
              answer: "160",
              hints: [
                "A total means you combine every value together.",
                "Line the four numbers up and add them one step at a time.",
                "Add 45 and 60 first, then include 30 and 25.",
              ],
              explanation:
                "To find the total you add every value: 45 + 60 + 30 + 25 = **160 mm**. Totals are used when geographers want the overall amount of rain, for example to compare two places. Take care to add, not average, when a total is asked for.",
              skill: "Reading climate data",
              difficulty: 2,
              misconception:
                "Finding the average of the four values instead of the total, or making an addition slip.",
            },
            {
              id: "climate-graph-q3",
              type: "numeric",
              prompt:
                "A rainforest receives 2400 mm of rain spread evenly across the 12 months of a year. Calculate the **average** monthly rainfall. Give your answer in mm.",
              answer: "200",
              hints: [
                "The average (mean) spreads the total evenly across the parts.",
                "You know the yearly total and the number of months.",
                "Divide the annual total by 12.",
              ],
              explanation:
                "The **average (mean)** is the total shared equally: 2400 ÷ 12 = **200 mm** per month. Averages let us summarise a whole year with a single figure. Because rainforests are wet all year, their monthly rainfall stays high and fairly even.",
              skill: "Reading climate data",
              difficulty: 2,
              misconception:
                "Dividing by the wrong number of months, or multiplying instead of dividing.",
            },
            {
              id: "climate-graph-q4",
              type: "mcq",
              prompt:
                "A place has an average temperature of about 27°C every month and 2500 mm of rain spread through the year. Which biome does this data best describe?",
              choices: [
                "Tropical rainforest",
                "Hot desert",
                "Polar tundra",
                "Temperate grassland",
              ],
              answer: "Tropical rainforest",
              hints: [
                "Both numbers are high — high heat and high rainfall.",
                "Which biome is warm and wet all year round?",
                "Match constant 27°C and heavy rain to the wettest, warmest biome.",
              ],
              explanation:
                "Constant warmth (about 27°C) plus heavy rainfall (2500 mm) spread across the year is the signature of a **tropical rainforest**. A desert would have far less rain, and a tundra would be cold. Using two pieces of data together gives a much stronger conclusion than one alone.",
              skill: "Reading climate data",
              difficulty: 2,
              misconception:
                "Ignoring that both high heat and high year-round rainfall are needed to point to rainforest.",
            },
            {
              id: "climate-graph-q5",
              type: "mcq",
              prompt:
                "A climate graph shows very hot summers, mild winters and less than 250 mm of rain per year. Which biome is this?",
              choices: [
                "Hot desert",
                "Tropical rainforest",
                "Tundra",
                "Deciduous forest",
              ],
              answer: "Hot desert",
              hints: [
                "The key clue is the very small rainfall figure.",
                "Which biome is defined mainly by a lack of water?",
                "Hot temperatures plus under 250 mm of rain point to one dry biome.",
              ],
              explanation:
                "Rainfall under 250 mm a year is the defining feature of a **hot desert**, even when temperatures swing between hot summers and mild winters. Rainforests and forests need far more water. This shows why precipitation, not just temperature, is essential for identifying a biome.",
              skill: "Reading climate data",
              difficulty: 2,
              misconception:
                "Focusing only on temperature and overlooking that very low rainfall signals a desert.",
            },
            {
              id: "climate-graph-q6",
              type: "mcq",
              prompt:
                "On a standard climate graph, how are temperature and precipitation usually shown?",
              choices: [
                "Temperature as a line and precipitation as bars",
                "Temperature as bars and precipitation as a line",
                "Both as lines of the same colour",
                "Both together as a single pie chart",
              ],
              answer: "Temperature as a line and precipitation as bars",
              hints: [
                "Think about which data changes smoothly and which comes in monthly amounts.",
                "Temperature is a continuous reading; rainfall is a monthly amount.",
                "One is drawn as a connected line, the other as separate columns.",
              ],
              explanation:
                "By convention, **temperature is plotted as a line** (a smooth, continuous measure) and **precipitation as bars** (a monthly amount). The two use different vertical axes — usually temperature on the right and rainfall on the left. Reading the correct axis for each is a key data skill.",
              skill: "Reading climate data",
              difficulty: 1,
              misconception:
                "Swapping which data set is drawn as a line and which as bars.",
            },
            {
              id: "climate-graph-q7",
              type: "numeric",
              prompt:
                "A tundra climate graph shows the warmest month at 10°C and the coldest month at -22°C. Calculate the annual temperature range. Give your answer in °C.",
              answer: "32",
              hints: [
                "Range is still highest minus lowest, even when a value is negative.",
                "Subtracting a negative number is the same as adding its size.",
                "Work out 10 minus negative 22.",
              ],
              explanation:
                "With a negative value, the range is still highest minus lowest: 10 − (−22) = 10 + 22 = **32°C**. Subtracting a negative is the same as adding, which is why the answer is larger than the warm month alone. Tundra biomes often have very large ranges because their winters are extremely cold.",
              skill: "Reading climate data",
              difficulty: 3,
              misconception:
                "Mishandling the negative and giving 12 (10 − 22 done incorrectly) instead of 32.",
            },
          ],
          vocabulary: [
            {
              term: "Climate graph",
              definition:
                "A graph showing a place's average temperature (as a line) and precipitation (as bars) for each month of the year.",
            },
            {
              term: "Temperature range",
              definition:
                "The difference between the warmest and coolest monthly temperatures.",
            },
            {
              term: "Precipitation",
              definition:
                "Water that falls from the sky, such as rain and snow, usually measured in millimetres.",
            },
            {
              term: "Axis",
              definition:
                "A labelled scale along the side or bottom of a graph used to read off values.",
            },
            {
              term: "Anomaly",
              definition:
                "A value or point that does not fit the overall pattern of a data set.",
            },
            {
              term: "Average (mean)",
              definition:
                "A single value found by adding all the data and dividing by how many values there are.",
            },
          ],
        },
        {
          id: "biomes-renewable-energy",
          title: "Humans & Biomes: Renewable Energy",
          minutes: 20,
          objectives: [
            "Distinguish between renewable and non-renewable energy sources.",
            "Explain how burning fossil fuels drives climate change and damages biomes.",
            "Evaluate the benefits and drawbacks of renewable energy from multiple perspectives.",
            "Calculate simple energy and emissions figures to support an argument.",
          ],
          sections: [
            {
              kind: "concept",
              title: "Renewable vs non-renewable",
              body: "A **renewable** energy source naturally replenishes and will not run out — for example solar, wind, hydro and geothermal power.\n\nA **non-renewable** source, such as coal, oil and natural gas, is a **fossil fuel** that formed over millions of years. Once burned it is gone, and it cannot be replaced within a human lifetime. This difference is at the heart of the debate about how we should power our societies.",
            },
            {
              kind: "concept",
              title: "The cause-and-consequence chain of fossil fuels",
              body: "Follow the chain carefully. First, burning fossil fuels releases **carbon dioxide** and other **greenhouse gases**. Next, these gases trap more heat in the atmosphere (the greenhouse effect). As a result, global temperatures rise. Finally, warming changes rainfall and habitats, so some biomes shift, shrink or become stressed.\n\nThe order matters: the gas must be *released* before it can trap heat and warm the planet. Getting cause before consequence is the whole point of the reasoning.",
            },
            {
              kind: "example",
              title: "Comparing energy choices",
              body: "Imagine a town that closes a coal plant emitting 500 tonnes of CO2 a year and replaces it with solar panels that emit none, while keeping one gas plant emitting 200 tonnes. Its new emissions are 0 + 200 = 200 tonnes — a fall of 500 tonnes.\n\nSimple calculations like this turn a vague claim (*'renewables are cleaner'*) into hard *evidence* you can use in an argument.",
            },
            {
              kind: "realworld",
              title: "Whose view counts? Multiple perspectives",
              body: "Energy decisions affect many groups, called **stakeholders**. A proposed wind farm might benefit the global climate and create jobs, yet worry local residents about the view or the risk to birds, while a company focuses on cost and a government weighs national targets.\n\nThinking about **multiple perspectives** means weighing all these viewpoints, not just one. A strong answer balances several stakeholders rather than picking a single side.",
            },
            {
              kind: "tip",
              title: "Weighing evidence for a decision",
              body: "When you evaluate an energy choice, list the benefits *and* the drawbacks, back each with a figure or fact, then reach a judgement. Avoid the trap of deciding first and only looking for evidence that agrees. Good geographers let the evidence — and the range of perspectives — shape their conclusion.",
            },
          ],
          questions: [
            {
              id: "renew-energy-q1",
              type: "mcq",
              prompt: "Which of these is a **renewable** energy source?",
              choices: ["Solar power", "Coal", "Natural gas", "Oil"],
              answer: "Solar power",
              hints: [
                "Renewable sources replenish naturally and will not run out.",
                "Three of the options are fuels dug from the ground and burned.",
                "Choose the source powered by something that arrives fresh every day.",
              ],
              explanation:
                "**Solar power** is renewable because sunlight arrives continuously and is not used up. Coal, natural gas and oil are **fossil fuels** — they formed over millions of years and are burned only once, so they are non-renewable. Renewables are central to reducing our impact on biomes.",
              skill: "Evaluating energy choices",
              difficulty: 1,
              misconception:
                "Assuming a fossil fuel such as gas or oil is renewable because it is widely used.",
            },
            {
              id: "renew-energy-q2",
              type: "mcq",
              prompt: "Why are fossil fuels described as **non-renewable**?",
              choices: [
                "They take millions of years to form, so they cannot be replaced quickly",
                "They can be re-made in a factory overnight",
                "They never run out no matter how much we use",
                "They are only found on renewable farms",
              ],
              answer:
                "They take millions of years to form, so they cannot be replaced quickly",
              hints: [
                "Think about how long these fuels took to form.",
                "Consider whether we can make more of them within a human lifetime.",
                "Pick the option about taking millions of years to form.",
              ],
              explanation:
                "Fossil fuels are **non-renewable** because they formed from ancient organisms over millions of years, so once burned they cannot be replaced on any human timescale. This is why relying on them is unsustainable: supplies shrink while demand grows. Renewables, by contrast, replenish naturally.",
              skill: "Evaluating energy choices",
              difficulty: 1,
              misconception:
                "Thinking 'non-renewable' means the fuel is simply expensive, rather than impossible to replace quickly.",
            },
            {
              id: "renew-energy-q3",
              type: "mcq",
              prompt:
                "Put this cause-and-consequence chain in the correct order: (1) global temperatures rise, (2) burning fossil fuels releases carbon dioxide, (3) some biomes change or shrink, (4) extra CO2 traps more heat in the atmosphere.",
              choices: [
                "2 → 4 → 1 → 3",
                "1 → 2 → 3 → 4",
                "3 → 1 → 4 → 2",
                "4 → 2 → 3 → 1",
              ],
              answer: "2 → 4 → 1 → 3",
              hints: [
                "Start with the action humans take, then follow each effect.",
                "The gas must be released before it can trap any heat.",
                "Order it: release CO2, trap heat, temperatures rise, biomes change.",
              ],
              explanation:
                "The chain runs 2 → 4 → 1 → 3: burning fossil fuels releases **carbon dioxide**, the extra CO2 traps more heat (the greenhouse effect), global temperatures **rise**, and warming causes some biomes to change or shrink. Keeping cause before consequence is the heart of this reasoning — the gas must be released before it can warm the planet.",
              skill: "Cause and consequence",
              difficulty: 2,
              misconception:
                "Reversing cause and effect, for example thinking warming happens before the CO2 is released.",
            },
            {
              id: "renew-energy-q4",
              type: "numeric",
              prompt:
                "A town closes a coal plant that emitted 500 tonnes of CO2 per year and replaces it with solar panels that emit none. It keeps one gas plant emitting 200 tonnes per year. What are the town's new annual CO2 emissions? Give your answer in tonnes.",
              answer: "200",
              hints: [
                "Only count the sources that still emit CO2.",
                "Solar and the closed coal plant now contribute nothing to the total.",
                "Add the emissions of the plants that are still running.",
              ],
              explanation:
                "Only the sources that still emit count: solar emits 0 and the gas plant emits 200, so 0 + 200 = **200 tonnes**. The closed coal plant no longer contributes. This kind of calculation lets you show, with evidence, how much a switch to renewables cuts emissions — here a fall of 500 tonnes.",
              skill: "Evaluating energy choices",
              difficulty: 2,
              misconception:
                "Adding the old coal figure back in, giving 700, instead of removing the closed plant.",
            },
            {
              id: "renew-energy-q5",
              type: "numeric",
              prompt:
                "A solar farm generates 1500 kWh of electricity in a day. If an average household uses 10 kWh per day, how many households could the farm supply? Give your answer as a number of households.",
              answer: "150",
              hints: [
                "You are sharing the total output between equal-sized households.",
                "Decide whether to divide or multiply the two figures.",
                "Divide the farm's daily output by one household's daily use.",
              ],
              explanation:
                "Share the total output between households of equal size: 1500 ÷ 10 = **150 households**. Dividing works because each household needs the same 10 kWh 'slice' of the total. Figures like this help communities plan how much renewable capacity they need.",
              skill: "Evaluating energy choices",
              difficulty: 2,
              misconception:
                "Multiplying the two values instead of dividing them.",
            },
            {
              id: "renew-energy-q6",
              type: "mcq",
              prompt:
                "A company plans a wind farm on moorland. Which response shows an understanding of **multiple perspectives**?",
              choices: [
                "Weigh the benefits for the climate against local residents' concerns about the view and effects on birds",
                "Decide only what is cheapest for the company",
                "Ask just the residents and ignore everyone else",
                "Refuse all wind farms because change is bad",
              ],
              answer:
                "Weigh the benefits for the climate against local residents' concerns about the view and effects on birds",
              hints: [
                "Perspectives means the viewpoints of different groups.",
                "A balanced answer considers more than one group's interests.",
                "Look for the option that weighs climate benefits against local concerns.",
              ],
              explanation:
                "Understanding **multiple perspectives** means weighing several groups' views — here the global climate benefit against residents' worries about the landscape and wildlife. Considering only cost, or only one group, ignores the real complexity of the decision. Good geographers gather and balance different stakeholders' viewpoints before judging.",
              skill: "Perspectives and stakeholders",
              difficulty: 3,
              misconception:
                "Treating only one stakeholder's view as the whole picture instead of balancing several.",
            },
            {
              id: "renew-energy-q7",
              type: "text",
              prompt:
                "What single word describes a *person or group with an interest in a decision* — such as residents, businesses or governments affected by a new power plant?",
              answer: "stakeholder",
              acceptable: ["stakeholders", "stake-holder"],
              hints: [
                "It is a term used in decision-making and geography.",
                "It combines 'stake' (an interest) with a word for a person.",
                "Name the single word for anyone with an interest in the outcome.",
              ],
              explanation:
                "A **stakeholder** is any person or group with an interest in a decision — residents, businesses, wildlife groups and governments can all be stakeholders in an energy project. Identifying stakeholders is the first step in weighing multiple perspectives fairly.",
              skill: "Perspectives and stakeholders",
              difficulty: 2,
              misconception:
                "Confusing a stakeholder (anyone affected) with only the person who owns or pays for the project.",
            },
          ],
          vocabulary: [
            {
              term: "Renewable energy",
              definition:
                "Energy from a source that naturally replenishes and will not run out, such as sunlight or wind.",
            },
            {
              term: "Fossil fuel",
              definition:
                "A non-renewable fuel, such as coal, oil or gas, formed from ancient organisms over millions of years.",
            },
            {
              term: "Greenhouse gas",
              definition:
                "A gas, such as carbon dioxide, that traps heat in the atmosphere and contributes to warming.",
            },
            {
              term: "Carbon dioxide",
              definition:
                "A greenhouse gas released when fossil fuels are burned; often written as CO2.",
            },
            {
              term: "Sustainability",
              definition:
                "Meeting today's needs without harming the ability of future generations to meet theirs.",
            },
            {
              term: "Stakeholder",
              definition:
                "A person or group with an interest in a decision or its outcomes.",
            },
          ],
        },
      ],
    },
    {
      id: "medieval-worlds",
      title: "Medieval Worlds",
      description:
        "**Big Inquiry Question: Who held power in the medieval world, and how did a single event change everything?**\n\nStep back a thousand years to a world of castles, monasteries and manors. In this unit you will map out the feudal system that decided everyone's place, trace how the Black Death set off a *chain of consequences* that helped bring that system down, and learn the craft of the historian — reading old sources critically, spotting **bias**, and comparing *multiple perspectives* before you decide what really happened.",
      color: "#f87171",
      band: "g6-8",
      lessons: [
        {
          id: "medieval-feudal-society",
          title: "Feudal Society: Who Held the Power?",
          minutes: 20,
          objectives: [
            "Describe the structure of the feudal system and the order of its main groups.",
            "Explain the exchange of land, service and loyalty that held feudalism together.",
            "Compare the lives and duties of different groups in the feudal hierarchy.",
            "Analyse feudalism as a cause-and-consequence relationship between land and power.",
          ],
          sections: [
            {
              kind: "concept",
              title: "The feudal pyramid",
              body: "Medieval society was organised like a pyramid. At the very top sat the **monarch** (king or queen), who claimed ownership of all the land. Below came the great nobles or *barons*, then the *knights* who fought for them, and finally, forming the broad base, the *peasants* and **serfs** who worked the land.\n\nPower and land flowed *downwards* from the monarch, while service and loyalty flowed *upwards* in return.",
            },
            {
              kind: "concept",
              title: "Land for loyalty",
              body: "The glue of **feudalism** was an exchange. The monarch granted a **fief** (an estate of land) to a baron. In return, the baron swore **homage** — a public oath of loyalty — and promised *military service*, such as supplying knights in wartime.\n\nA baron who received land from the monarch was that monarch's **vassal**. The same baron could grant land to knights below him, making him *their* lord. So one person could be both a vassal and a lord at once.",
            },
            {
              kind: "example",
              title: "A day in two lives",
              body: "A baron might spend his day managing estates, holding court and training for war, living in a stone manor or castle. A **serf** on the same land rose at dawn to plough the lord's fields, owed a share of his own crops as rent, and could not leave the manor without permission.\n\nSame society, utterly different lives — a vivid reminder of how unequal the feudal world was.",
            },
            {
              kind: "realworld",
              title: "Why did people accept it?",
              body: "It is easy to ask why peasants tolerated such a hard, unequal system. The answer lies in *exchange*: in return for their labour, a lord offered **protection** from raiders and bandits, plus land on which to grow food.\n\nIn a violent age with no police or standing army, that security mattered enormously. This protection-for-labour bargain helped keep the system stable for centuries.",
            },
            {
              kind: "tip",
              title: "Read the pyramid as a chain of obligations",
              body: "Do not just memorise the layers — understand the *links between them*. Each level owed something to the level above (service and loyalty) and provided something to the level below (land and protection). If you can explain those two-way obligations, you understand feudalism far better than someone who has only learnt the order.",
            },
          ],
          questions: [
            {
              id: "feudal-q1",
              type: "mcq",
              prompt:
                "In the medieval feudal system, who normally stood at the **top** of the pyramid?",
              choices: [
                "The monarch (king or queen)",
                "The knights",
                "The peasants",
                "The merchants",
              ],
              answer: "The monarch (king or queen)",
              hints: [
                "Think about who claimed power over the whole kingdom.",
                "Rule out the groups that served or worked for someone above them.",
                "The single ruler of the realm sits at the very top.",
              ],
              explanation:
                "The **monarch** (king or queen) sat at the top of the feudal pyramid, claiming ultimate ownership of all land. Below came the great nobles, then the knights, then the peasants and serfs who formed the base. Power flowed downward through grants of land.",
              skill: "Feudal structures",
              difficulty: 1,
              misconception:
                "Assuming warriors (knights) or the largest group (peasants) held the most power.",
            },
            {
              id: "feudal-q2",
              type: "mcq",
              prompt:
                "Which order correctly ranks these feudal groups from **most** to **least** power?",
              choices: [
                "Monarch → barons → knights → peasants",
                "Barons → monarch → peasants → knights",
                "Knights → peasants → barons → monarch",
                "Peasants → knights → barons → monarch",
              ],
              answer: "Monarch → barons → knights → peasants",
              hints: [
                "Start with the one ruler and end with the largest, least powerful group.",
                "Barons (great nobles) outranked the knights who served them.",
                "Place the monarch first, then the great nobles, then knights, then peasants.",
              ],
              explanation:
                "The correct order is **monarch → barons → knights → peasants**. The monarch granted land to barons (great nobles), who in turn supported knights, while peasants worked the land at the base. Knights ranked below the barons they served, which is the step most people get wrong.",
              skill: "Feudal structures",
              difficulty: 2,
              misconception:
                "Muddling the middle ranks, especially placing knights above the barons.",
            },
            {
              id: "feudal-q3",
              type: "mcq",
              prompt:
                "What did a baron typically give the king in **return** for being granted land (a fief)?",
              choices: [
                "Loyalty and military service, such as providing knights",
                "A share of the king's crown jewels",
                "Nothing — land was always a free gift",
                "Votes in a national election",
              ],
              answer:
                "Loyalty and military service, such as providing knights",
              hints: [
                "Feudalism was an exchange, not a free gift.",
                "A baron owed the king something useful in wartime.",
                "Think loyalty plus soldiers in return for the land.",
              ],
              explanation:
                "Feudalism was a two-way exchange: in return for a **fief** (land), a baron pledged **loyalty and military service**, often supplying knights when the king went to war. It was not a free gift, and it had nothing to do with elections. This land-for-service bargain held the whole system together.",
              skill: "Cause and consequence",
              difficulty: 2,
              misconception:
                "Failing to see feudalism as a two-way exchange of land for service and loyalty.",
            },
            {
              id: "feudal-q4",
              type: "mcq",
              prompt:
                "Which statement best describes the life of a **serf**?",
              choices: [
                "They farmed the lord's land and were not free to leave without permission",
                "They owned large estates and commanded armies",
                "They travelled freely and paid no dues to anyone",
                "They advised the king on new laws",
              ],
              answer:
                "They farmed the lord's land and were not free to leave without permission",
              hints: [
                "Serfs were near the bottom of the pyramid.",
                "Consider how much freedom and land they actually had.",
                "They worked a lord's land and needed permission to leave.",
              ],
              explanation:
                "A **serf** farmed the lord's land, owed labour and dues, and could not leave the manor without permission. Serfs were the least free and least powerful group, far from owning estates or advising kings. Their labour supported everyone above them in the pyramid.",
              skill: "Feudal structures",
              difficulty: 1,
              misconception:
                "Overestimating the freedom or status of peasants and serfs.",
            },
            {
              id: "feudal-q5",
              type: "text",
              prompt:
                "What single word names the *grant of land* given by a lord to a vassal in the feudal system? (Begins with 'f'.)",
              answer: "fief",
              acceptable: ["fiefs", "fiefdom", "feif"],
              hints: [
                "It is the land granted in return for service.",
                "The related adjective is 'feudal'.",
                "Say the 'f' word meaning a granted estate of land.",
              ],
              explanation:
                "A **fief** was the grant of land a lord gave to a vassal in return for loyalty and service. The word shares its root with 'feudal'. Control of fiefs was the main source of wealth and power in medieval society.",
              skill: "Feudal structures",
              difficulty: 2,
              misconception:
                "Confusing the fief (the land) with the homage (the oath) or the vassal (the person).",
            },
            {
              id: "feudal-q6",
              type: "mcq",
              prompt:
                "Why might peasants accept the demands of the feudal system despite its hardships?",
              choices: [
                "In exchange for their labour, the lord offered protection and land to farm for food",
                "Because peasants were paid very high wages in gold",
                "Because the system let peasants choose the king",
                "Because there were no lords or knights to answer to",
              ],
              answer:
                "In exchange for their labour, the lord offered protection and land to farm for food",
              hints: [
                "Ask what a peasant gained that made the hardship worthwhile.",
                "In dangerous times, safety mattered a great deal.",
                "Match their labour to the protection and farmland they received.",
              ],
              explanation:
                "Peasants accepted the system largely because, in return for their **labour**, the lord provided **protection** from raiders and land on which to grow their own food. In a violent age with no police or standing army, that security was valuable. This protection-for-labour exchange explains why the hierarchy stayed stable for centuries.",
              skill: "Cause and consequence",
              difficulty: 3,
              misconception:
                "Ignoring the protection-for-labour exchange that made an unequal system stable.",
            },
            {
              id: "feudal-q7",
              type: "mcq",
              prompt:
                "In feudalism, a person who received land and pledged loyalty to a lord above them was known as a...",
              choices: ["Vassal", "Monarch", "Merchant", "Bishop"],
              answer: "Vassal",
              hints: [
                "This person is below a lord, but may be above others.",
                "They receive land and swear an oath of loyalty.",
                "Name the term for one who holds land from a lord in return for service.",
              ],
              explanation:
                "A **vassal** was someone who received land from a lord and, in return, swore homage — a public oath of loyalty and service. A person could be both a vassal (to those above) and a lord (to those below). This chain of vassals and lords linked the whole society together.",
              skill: "Feudal structures",
              difficulty: 2,
              misconception:
                "Confusing the vassal (who owes service) with the lord who grants the land.",
            },
          ],
          vocabulary: [
            {
              term: "Feudalism",
              definition:
                "The medieval system in which land was exchanged for loyalty and service between lords and vassals.",
            },
            {
              term: "Monarch",
              definition:
                "A king or queen; the ruler at the top of the feudal pyramid.",
            },
            {
              term: "Vassal",
              definition:
                "A person who received land from a lord and, in return, swore loyalty and service.",
            },
            {
              term: "Fief",
              definition:
                "An estate of land granted by a lord to a vassal in exchange for service.",
            },
            {
              term: "Serf",
              definition:
                "A peasant tied to a lord's land who owed labour and could not leave without permission.",
            },
            {
              term: "Homage",
              definition:
                "A public ceremony in which a vassal swore loyalty and service to a lord.",
            },
          ],
        },
        {
          id: "medieval-black-death",
          title: "The Black Death: Cause & Consequence",
          minutes: 22,
          objectives: [
            "Explain how and where the Black Death spread across Europe.",
            "Trace the short-term and long-term consequences of the plague.",
            "Analyse how the labour shortage weakened the feudal system.",
            "Recognise how people at the time explained the disease and whom they blamed.",
          ],
          sections: [
            {
              kind: "concept",
              title: "What was the Black Death?",
              body: "The **Black Death** was a devastating outbreak of **plague** that swept across Europe from about 1347 to 1351. It was mainly spread by *fleas* living on black rats, which travelled with goods and people along busy trade routes and aboard ships.\n\nCrowded towns and thriving trade networks let it move from port to port with terrifying speed, making it one of history's deadliest **pandemics**.",
            },
            {
              kind: "concept",
              title: "A chain of consequences",
              body: "The plague set off a powerful cause-and-consequence chain. Millions of deaths led to a severe **labour shortage**. Because surviving workers were now scarce and valuable, they could demand higher **wages** and greater freedom. Over time, this shift in bargaining power helped *serfdom* and the old feudal ties to decline.\n\nOne disease, therefore, helped reshape the whole structure of society — a long-term consequence far bigger than the immediate deaths.",
            },
            {
              kind: "example",
              title: "The numbers",
              body: "Historians estimate the Black Death killed roughly *one third* of Europe's population. To picture the scale, imagine a village of 240 people: losing a third means about 240 ÷ 3 = 80 deaths.\n\nEstimates vary because record-keeping was patchy, so historians treat these figures as careful approximations rather than exact counts — a useful reminder to question the *reliability* of old data.",
            },
            {
              kind: "realworld",
              title: "Explaining the unexplained",
              body: "People in the 1300s had no knowledge of bacteria, so they explained the plague using the ideas available to them: 'bad air' (called *miasma*), the movement of the planets, or punishment from God.\n\nSadly, fear also led some communities to search for a **scapegoat** — a group to blame unfairly. Jewish communities in particular were wrongly accused and persecuted. Understanding this helps us see how fear can lead to injustice.",
            },
            {
              kind: "tip",
              title: "Separate short-term from long-term consequences",
              body: "When you analyse an event, sort its effects into *short-term* (the immediate deaths and panic) and *long-term* (the labour shortage, rising wages and decline of serfdom). Making this distinction shows an examiner that you understand how consequences can unfold over years and even decades, not just days.",
            },
          ],
          questions: [
            {
              id: "plague-q1",
              type: "mcq",
              prompt:
                "How did the Black Death mainly spread across Europe in the 1340s?",
              choices: [
                "By fleas carried on rats that travelled along trade routes and ships",
                "Only through polluted rivers",
                "By people deliberately poisoning wells",
                "Through mobile phones and modern travel",
              ],
              answer:
                "By fleas carried on rats that travelled along trade routes and ships",
              hints: [
                "Think about what actually carried the disease from place to place.",
                "Trade and travel moved it, but by what living carriers?",
                "Fleas on rats moving along trade routes is the key mechanism.",
              ],
              explanation:
                "The Black Death was spread mainly by **fleas living on black rats**, which travelled with goods and people along trade routes and aboard ships, reaching Europe around 1347. Busy ports and trade networks let it move quickly from town to town. It was not caused by deliberate poisoning, and certainly not by modern technology.",
              skill: "Cause and consequence",
              difficulty: 1,
              misconception:
                "Overlooking the role of fleas, rats and trade routes in spreading the disease.",
            },
            {
              id: "plague-q2",
              type: "numeric",
              prompt:
                "Historians estimate the Black Death killed roughly one third of a village of 240 people. Using this estimate, how many people died? Give your answer as a number of people.",
              answer: "80",
              hints: [
                "One third means dividing the whole into three equal parts.",
                "You need one of those three equal parts, not two.",
                "Divide 240 by 3.",
              ],
              explanation:
                "One third means dividing into three equal parts: 240 ÷ 3 = **80 people**. This kind of estimate helps historians picture the scale of loss. Across Europe, roughly a third of the population is thought to have died — a catastrophe on an enormous scale.",
              skill: "Cause and consequence",
              difficulty: 2,
              misconception:
                "Finding two thirds (160) or dividing by the wrong number instead of finding one third.",
            },
            {
              id: "plague-q3",
              type: "numeric",
              prompt:
                "A town of 6000 people lost 50% of its population to the plague. How many people were left? Give your answer as a number of people.",
              answer: "3000",
              hints: [
                "50% means one half of the population.",
                "The question asks how many were left, not how many died.",
                "Take half of 6000 to find the survivors.",
              ],
              explanation:
                "Losing 50% means losing half, so 6000 ÷ 2 = 3000 died and **3000 people were left**. The question asks for survivors, so the answer is the half that remained. Reading carefully whether a question wants the amount lost or the amount left is an important data skill.",
              skill: "Cause and consequence",
              difficulty: 2,
              misconception:
                "Giving the number who died rather than the number of survivors (here they happen to be equal, but read carefully).",
            },
            {
              id: "plague-q4",
              type: "mcq",
              prompt:
                "Complete the cause-and-consequence chain: *millions died* → *far fewer workers remained* → ... → *serfdom began to decline*. Which step fits the gap?",
              choices: [
                "Surviving peasants could demand higher wages and more freedom",
                "Lords suddenly gained thousands of new workers",
                "Everyone was forbidden from farming",
                "The population instantly returned to normal",
              ],
              answer:
                "Surviving peasants could demand higher wages and more freedom",
              hints: [
                "Fewer workers changes the balance of power over wages.",
                "If workers are scarce, who can start to make demands?",
                "Surviving peasants could ask for more pay and freedom.",
              ],
              explanation:
                "The missing step is that **surviving peasants could demand higher wages and more freedom**. With so many workers dead, labour became scarce and valuable, shifting bargaining power towards peasants. Over time this weakened the ties of serfdom — a clear chain from a demographic disaster to social change.",
              skill: "Cause and consequence",
              difficulty: 3,
              misconception:
                "Not seeing that a labour shortage shifted bargaining power towards the surviving workers.",
            },
            {
              id: "plague-q5",
              type: "mcq",
              prompt:
                "After the plague, why did the English government pass the **Statute of Labourers** (1351), trying to cap wages?",
              choices: [
                "To stop peasants demanding higher pay caused by the worker shortage",
                "To give every peasant a large pay rise",
                "To encourage more people to catch the plague",
                "To abolish the monarchy",
              ],
              answer:
                "To stop peasants demanding higher pay caused by the worker shortage",
              hints: [
                "Ask whose interests the lords and government wanted to protect.",
                "Rising wages were bad news for landowners.",
                "The law tried to hold wages down after the shortage.",
              ],
              explanation:
                "The **Statute of Labourers (1351)** tried to cap wages at pre-plague levels because landowners were alarmed that scarce peasants were demanding much higher pay. The law aimed to protect lords' interests, not to help workers. The resentment it caused contributed to later unrest, such as the Peasants' Revolt of 1381.",
              skill: "Cause and consequence",
              difficulty: 2,
              misconception:
                "Reversing the law's purpose and thinking it helped rather than restricted peasants.",
            },
            {
              id: "plague-q6",
              type: "mcq",
              prompt:
                "Many people in the 1300s believed the plague was caused by 'bad air' (*miasma*) or was a punishment from God. What does this best show?",
              choices: [
                "People explained the disease using the limited knowledge and beliefs of their time",
                "People already understood germs and bacteria",
                "The plague was actually caused by bad air",
                "Nobody tried to explain the plague at all",
              ],
              answer:
                "People explained the disease using the limited knowledge and beliefs of their time",
              hints: [
                "Remember they had no knowledge of germs or bacteria.",
                "Judge their ideas by what they could realistically know then.",
                "Their explanations reflect the beliefs and science of the 1300s.",
              ],
              explanation:
                "Explaining the plague as 'bad air' or divine punishment shows that people **used the knowledge and beliefs available in their time** — they had no understanding of bacteria. Historians try to understand past ideas in context rather than mocking them for not knowing modern science. The plague was in fact caused by bacteria carried by fleas.",
              skill: "Perspectives and bias",
              difficulty: 2,
              misconception:
                "Judging people in the past by modern science instead of understanding their context.",
            },
            {
              id: "plague-q7",
              type: "text",
              prompt:
                "What single word describes a *group unfairly blamed* for a problem — as some communities were blamed for the plague?",
              answer: "scapegoat",
              acceptable: ["scapegoats", "scape-goat"],
              hints: [
                "It is a term for someone blamed unfairly for others' troubles.",
                "It comes from an old ritual involving a goat.",
                "Say the single word for an unfairly blamed group.",
              ],
              explanation:
                "A **scapegoat** is a person or group unfairly blamed for a problem. During the plague some communities, especially Jewish communities, were wrongly blamed and persecuted. Recognising scapegoating helps us analyse how fear can lead to injustice.",
              skill: "Perspectives and bias",
              difficulty: 2,
              misconception:
                "Reaching for 'victim' or 'suspect' instead of the specific term for an unfairly blamed group.",
            },
          ],
          vocabulary: [
            {
              term: "Plague",
              definition:
                "A deadly infectious disease; the Black Death was an outbreak of plague spread by fleas on rats.",
            },
            {
              term: "Pandemic",
              definition:
                "An outbreak of disease that spreads across many countries or continents.",
            },
            {
              term: "Labour shortage",
              definition:
                "A situation where there are too few workers for the work that needs doing.",
            },
            {
              term: "Wages",
              definition: "Payment given to workers in return for their labour.",
            },
            {
              term: "Statute of Labourers",
              definition:
                "A 1351 English law that tried to cap wages after the plague-driven labour shortage.",
            },
            {
              term: "Scapegoat",
              definition: "A person or group unfairly blamed for a problem.",
            },
          ],
        },
        {
          id: "medieval-sources-and-bias",
          title: "Thinking Like a Historian: Sources & Bias",
          minutes: 24,
          objectives: [
            "Distinguish between primary and secondary sources.",
            "Use the OPVL framework (Origin, Purpose, Value, Limitation) to evaluate a source.",
            "Identify bias and consider the perspective of a source's author.",
            "Explain why historians corroborate evidence from more than one source.",
          ],
          sections: [
            {
              kind: "concept",
              title: "Primary vs secondary sources",
              body: "A **primary source** is created *at the time* of the events by someone who experienced them — a letter, a chronicle, a coin, a painting or a tax record from the period.\n\nA **secondary source** is made *later*, interpreting earlier evidence — a modern textbook, a documentary or a historian's biography. Knowing which kind you are holding shapes how you use it: primary sources bring you close to the event, while secondary sources offer analysis and hindsight.",
            },
            {
              kind: "concept",
              title: "OPVL: four questions to ask any source",
              body: "Historians evaluate a source using **OPVL**. *Origin* asks who made it, when and where (its **provenance**). *Purpose* asks why it was created — to inform, to persuade, to record? *Value* asks what the source is genuinely useful for. *Limitation* asks what weaknesses reduce its reliability.\n\nAsking these four questions turns you from a reader into an *investigator*, weighing a source instead of simply believing it.",
            },
            {
              kind: "example",
              title: "Reading a monk's chronicle",
              body: "Imagine a chronicle written by a monk who only heard about a distant battle from travellers, weeks after it happened. Its *origin* is a monastery far from the fighting; its *purpose* may be to record God's will. Its *value* is that it shows what people believed and reported.\n\nBut a key *limitation* is that the monk was **not an eyewitness**, so his details may be second-hand or inaccurate. That does not make the source worthless — it makes it a source to weigh carefully.",
            },
            {
              kind: "tip",
              title: "Spot the bias, don't dismiss the source",
              body: "A source shows **bias** when it gives a one-sided view that favours a particular person or idea. But a biased source is not a useless source — a piece of propaganda is superb evidence of what its makers *wanted people to believe*. The skill is to notice the bias and the author's **perspective**, then use the source for what it can honestly tell you.",
            },
            {
              kind: "realworld",
              title: "Why historians cross-check",
              body: "No single source tells the whole truth, so historians **corroborate**: they compare several sources to see whether they agree. When independent sources point to the same conclusion, we can trust it more; when they clash, that tells us something too.\n\nCross-checking evidence is what separates careful history from simply repeating one person's account — and it is a skill you can use with news and social media today.",
            },
          ],
          questions: [
            {
              id: "sources-q1",
              type: "mcq",
              prompt:
                "Which of these is a **primary source** for studying the Black Death?",
              choices: [
                "A letter written by a doctor living through the plague in 1349",
                "A textbook written in 2020 about the plague",
                "A documentary made last year",
                "A modern historian's biography of a medieval king",
              ],
              answer:
                "A letter written by a doctor living through the plague in 1349",
              hints: [
                "Primary sources come from the time being studied.",
                "Rule out anything made years after the events.",
                "Choose the document written by someone living through the plague.",
              ],
              explanation:
                "A **primary source** is created at the time of the events by someone who experienced them — here, a doctor's letter written during the plague in 1349. Textbooks, documentaries and biographies made later are **secondary sources**, because they interpret earlier evidence. Knowing which is which shapes how you weigh a source.",
              skill: "Source analysis (OPVL)",
              difficulty: 1,
              misconception:
                "Confusing primary sources (from the time) with secondary sources (made later).",
            },
            {
              id: "sources-q2",
              type: "mcq",
              prompt:
                "In the OPVL framework used to evaluate sources, what does the **'O'** stand for?",
              choices: ["Origin", "Opinion", "Outcome", "Order"],
              answer: "Origin",
              hints: [
                "Think about where a source comes from.",
                "It asks who made a source, and when and where.",
                "It is the word for a source's beginning or provenance.",
              ],
              explanation:
                "In **OPVL**, the 'O' stands for **Origin** — who created the source, when, where and in what form. Establishing origin (also called provenance) is the first step in judging reliability. The full framework is Origin, Purpose, Value and Limitation.",
              skill: "Source analysis (OPVL)",
              difficulty: 1,
              misconception:
                "Guessing a plausible 'O' word such as 'opinion' instead of recalling the framework.",
            },
            {
              id: "sources-q3",
              type: "text",
              prompt:
                "In OPVL, the letter **'P'** stands for the reason a source was created. What single word is it?",
              answer: "purpose",
              acceptable: ["purposes"],
              hints: [
                "Ask why the author bothered to create the source.",
                "It is the aim or intention behind the writing.",
                "Say the 'p' word meaning the reason something was made.",
              ],
              explanation:
                "The 'P' in OPVL stands for **Purpose** — the reason the source was made, such as to inform, persuade or record. A source written to persuade may exaggerate, so knowing the purpose helps you judge its reliability. Origin and Purpose together reveal a lot before you even weigh the content.",
              skill: "Source analysis (OPVL)",
              difficulty: 2,
              misconception:
                "Guessing another 'p' word, such as 'point', instead of 'purpose'.",
            },
            {
              id: "sources-q4",
              type: "mcq",
              prompt: "A source shows **bias** when it...",
              choices: [
                "presents a one-sided view that favours a particular person or idea",
                "contains only dates and numbers",
                "was written a very long time ago",
                "is written in a foreign language",
              ],
              answer:
                "presents a one-sided view that favours a particular person or idea",
              hints: [
                "Bias is about fairness and balance, not age or language.",
                "A biased source leans towards one side of a story.",
                "Pick the option describing a one-sided, favouring view.",
              ],
              explanation:
                "**Bias** means presenting a one-sided view that favours a particular person, group or idea, often leaving out opposing evidence. A source can be old, factual or foreign without being biased — those features alone say nothing about balance. Spotting bias helps you read a source critically rather than simply reject it.",
              skill: "Perspectives and bias",
              difficulty: 2,
              misconception:
                "Assuming that being old, factual or foreign automatically makes a source biased.",
            },
            {
              id: "sources-q5",
              type: "mcq",
              prompt:
                "A chronicle was written by a monk who only heard about a distant battle from travellers weeks later. Using OPVL, what is the most likely **limitation** of this source?",
              choices: [
                "The monk was not an eyewitness, so details may be second-hand or inaccurate",
                "The monk wrote in ink, which fades over time",
                "Monks were never able to read or write",
                "It is useless simply because it is a primary source",
              ],
              answer:
                "The monk was not an eyewitness, so details may be second-hand or inaccurate",
              hints: [
                "A limitation is a weakness that reduces reliability.",
                "Consider whether the monk actually witnessed the events.",
                "Second-hand, delayed information is the key weakness here.",
              ],
              explanation:
                "The main **limitation** is that the monk was **not an eyewitness**, so his account of the distant battle is second-hand and may contain errors or rumour. That does not make the source worthless — it still has value for showing what people believed — but it does affect its reliability on details. Distinguishing value from limitation is the core skill of OPVL.",
              skill: "Source analysis (OPVL)",
              difficulty: 3,
              misconception:
                "Confusing a source's value with its limitation, or dismissing a primary source as worthless.",
            },
            {
              id: "sources-q6",
              type: "mcq",
              prompt:
                "Why do historians try to **corroborate** a claim using more than one source?",
              choices: [
                "To check whether different sources support the same conclusion",
                "To make their essays longer",
                "Because a single source can never be read",
                "To avoid ever reading primary sources",
              ],
              answer:
                "To check whether different sources support the same conclusion",
              hints: [
                "Corroborate means to confirm something with other evidence.",
                "One source alone might be mistaken or biased.",
                "Choose the option about checking sources against each other.",
              ],
              explanation:
                "Historians **corroborate** by comparing several sources to see whether they agree, because any single source may be mistaken, incomplete or biased. When independent sources point to the same conclusion, we can trust it more. Cross-checking evidence is what separates careful history from simply repeating one account.",
              skill: "Perspectives and bias",
              difficulty: 2,
              misconception:
                "Not understanding corroboration as cross-checking evidence for reliability.",
            },
            {
              id: "sources-q7",
              type: "text",
              prompt:
                "What single word describes the *particular point of view* from which an author writes a source? (Begins with 'p'.)",
              answer: "perspective",
              acceptable: ["perspectives", "point of view", "viewpoint"],
              hints: [
                "It is the angle or viewpoint of the author.",
                "Two people can describe the same event quite differently.",
                "Say the 'p' word for an author's point of view.",
              ],
              explanation:
                "**Perspective** is the particular point of view from which an author writes, shaped by their background, beliefs and situation. Recognising perspective explains why two honest witnesses can describe the same event very differently. It reminds us that every source is written by someone with a viewpoint.",
              skill: "Perspectives and bias",
              difficulty: 2,
              misconception:
                "Confusing perspective (an author's viewpoint) with bias (a deliberate one-sided slant).",
            },
          ],
          vocabulary: [
            {
              term: "Primary source",
              definition:
                "Evidence created at the time of the events by someone who experienced them.",
            },
            {
              term: "Secondary source",
              definition:
                "A later account that interprets or analyses primary evidence, such as a textbook.",
            },
            {
              term: "Bias",
              definition:
                "A one-sided view in a source that favours a particular person, group or idea.",
            },
            {
              term: "Provenance",
              definition:
                "The origin of a source: who made it, when, where and why.",
            },
            {
              term: "Corroborate",
              definition:
                "To confirm a claim by checking it against other independent sources.",
            },
            {
              term: "Perspective",
              definition:
                "The particular point of view from which a person creates a source.",
            },
          ],
        },
      ],
    },
    {
      id: "government-and-citizenship",
      title: "Government & Citizenship",
      description:
        "**Big Inquiry Question: Who should hold power in a society, and what do we owe one another in return?**\n\nIn this unit you become a political thinker. You will compare the different ways societies choose their leaders and make decisions, from democracies to dictatorships, and discover why sharing power between separate institutions helps protect ordinary people. You will then explore the *rights* every human being holds, the **rule of law** that keeps those rights safe, and the *responsibilities* that come with being an active citizen in your school, your community and the wider world.",
      color: "#818cf8",
      band: "g6-8",
      lessons: [
        {
          id: "gov-systems-of-government",
          title: "Systems of Government",
          minutes: 20,
          objectives: [
            "Define government and explain why societies need one.",
            "Compare democracy, monarchy and dictatorship as ways of holding power.",
            "Describe the separation of powers into legislature, executive and judiciary.",
            "Explain how elections and checks and balances protect ordinary people.",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why societies need government",
              body: "A **government** is the group of people and institutions that make and enforce the rules of a society. Whenever many people live together, decisions have to be made: how to settle disputes, how to pay for roads and schools, and how to keep people safe.\n\nGovernments exist to do three main jobs: to *make laws*, to *provide services* such as education and healthcare, and to *keep order* so that people can live together peacefully. Without some form of government there would be no agreed way to solve these problems fairly.\n\nThe big question every society must answer is not *whether* to have a government, but *who* should hold the power and how they should be chosen.",
            },
            {
              kind: "concept",
              title: "Democracy: rule by the people",
              body: "The word **democracy** comes from the Greek for 'rule by the people'. In a democracy, ordinary citizens hold the ultimate power, usually by choosing their leaders in regular, free **elections**.\n\nMost modern democracies are *representative*: instead of everyone voting on every decision, citizens elect representatives to make decisions on their behalf. A *direct* democracy, where people vote on the decisions themselves, is rarer and used mainly for occasional referendums.\n\nA true democracy needs more than just voting. It also depends on freedoms such as free speech, a free press and the protection of people's rights, so that citizens can make an informed choice and criticise their leaders without fear.",
            },
            {
              kind: "example",
              title: "Three systems compared",
              body: "Compare three ways of holding power. In a **democracy**, leaders are elected and can be voted out, and their power is limited by law. In a **monarchy**, a king or queen inherits their position; in an *absolute* monarchy they rule with total power, while in a *constitutional* monarchy their role is mostly ceremonial and elected politicians actually govern.\n\nIn a **dictatorship**, power is held by one person or a single party who is not freely elected and usually cannot be removed by the people. Elections, if they happen at all, are not free, and opposition and criticism are often silenced.\n\nThe sharpest difference between these systems is simple: in a democracy the people can peacefully change their government, while in a dictatorship they cannot.",
            },
            {
              kind: "concept",
              title: "The separation of powers",
              body: "To stop any one person or group becoming too powerful, most democracies divide government into three separate branches — an idea called the **separation of powers**.\n\nThe **legislature** *makes* the laws (for example, a parliament or congress). The **executive** *carries out* the laws (the president or prime minister and their government). The **judiciary** *interprets and applies* the laws (the courts and judges).\n\nBecause each branch can limit the others — a system of **checks and balances** — no single branch can seize total control. If the executive tries to act unlawfully, for instance, the judiciary can rule against it. This division is one of the most important protections against tyranny.",
            },
            {
              kind: "realworld",
              title: "Elections: how your voice counts",
              body: "In a democracy, an **election** is the moment when power returns to the people. The right to vote is called **suffrage** (or the franchise). Over the last two centuries this right has been hard-won: campaigners fought for *universal suffrage* so that it no longer depended on being wealthy, male or of a particular race.\n\nMost democracies now vote by *secret ballot*, so that people can choose freely without pressure, and each vote counts equally — which is why elections are often described as 'one person, one vote'.\n\nEven before you are old enough to vote, you take part in democratic choices — electing a school council, signing a petition or debating an issue. Learning how elections work is preparation for the day your vote helps decide your country's future.",
            },
          ],
          questions: [
            {
              id: "so-gov-q1",
              type: "mcq",
              prompt: "State what the term **democracy** means.",
              choices: [
                "A system in which the people hold power and choose their leaders through elections",
                "A system in which one person inherits total power for life",
                "A system in which the army makes all decisions in secret",
                "A system in which no rules or leaders exist at all",
              ],
              answer:
                "A system in which the people hold power and choose their leaders through elections",
              hints: [
                "Break the word down — it comes from Greek words meaning 'people' and 'rule'.",
                "Look for the option where ordinary citizens, not a single ruler, hold power.",
                "Choose the description in which the people choose their leaders through elections.",
              ],
              explanation:
                "**Democracy** means 'rule by the people': citizens hold the ultimate power and choose their leaders through regular, free **elections**. A single ruler for life describes a monarchy or dictatorship, and a society with no rules at all would be in anarchy, not a democracy.",
              skill: "How democracy works",
              difficulty: 1,
              misconception:
                "Confusing democracy with any system that has a strong leader, rather than one where the people choose and can remove leaders.",
            },
            {
              id: "so-gov-q2",
              type: "mcq",
              prompt: "Which feature is most typical of a **dictatorship**?",
              choices: [
                "Power is held by one person or party who cannot be freely voted out",
                "Leaders are chosen in regular, free and fair elections",
                "The courts can freely overrule the leader",
                "A free press criticises the government openly",
              ],
              answer:
                "Power is held by one person or party who cannot be freely voted out",
              hints: [
                "Think about how much say ordinary people have in a dictatorship.",
                "Three options describe freedoms you would expect in a democracy, not a dictatorship.",
                "Pick the option where power is held tightly by one person or party.",
              ],
              explanation:
                "In a **dictatorship**, power is concentrated in one person or a single party who is not freely elected and usually cannot be removed by the people. Free elections, independent courts and a free press are features of a **democracy** — they limit a leader's power rather than protect it.",
              skill: "Comparing systems of government",
              difficulty: 1,
              misconception:
                "Assuming that holding elections automatically makes a country democratic, even when those elections are not free or fair.",
            },
            {
              id: "so-gov-q3",
              type: "text",
              prompt:
                "What single word means the *right to vote* in an election? (It begins with 's'.)",
              answer: "suffrage",
              acceptable: ["the franchise", "franchise", "sufferage"],
              hints: [
                "Campaigners once marched for this right; one famous movement shares its root.",
                "It is a formal word for the entitlement to cast a vote.",
                "Say the 's' word for the right to vote — think of the 'suffragettes'.",
              ],
              explanation:
                "**Suffrage** (also called the franchise) is the right to vote. Over time, campaigns for *universal suffrage* extended this right to nearly all adults, regardless of wealth, sex or race. A secret ballot then lets people use that right freely.",
              skill: "How democracy works",
              difficulty: 2,
              misconception:
                "Reaching for a vaguer word like 'freedom' instead of the specific term for the right to vote.",
            },
            {
              id: "so-gov-q4",
              type: "mcq",
              prompt:
                "In the separation of powers, which branch of government **makes** the laws?",
              choices: [
                "The legislature",
                "The executive",
                "The judiciary",
                "The monarchy",
              ],
              answer: "The legislature",
              hints: [
                "There are three branches: one makes laws, one carries them out, one judges them.",
                "The word shares a root with 'legislation', which means law-making.",
                "Choose the branch — such as a parliament — whose job is to write the laws.",
              ],
              explanation:
                "The **legislature** (for example a parliament or congress) *makes* the laws. The **executive** carries them out, and the **judiciary** interprets and applies them in the courts. Sharing these jobs between separate branches stops any one of them becoming too powerful.",
              skill: "Separation of powers",
              difficulty: 1,
              misconception:
                "Mixing up the three branches, for example thinking the courts (judiciary) write new laws.",
            },
            {
              id: "so-gov-q5",
              type: "mcq",
              prompt:
                "Explain why powers are divided between a legislature, an executive and a judiciary. Which reason is best?",
              choices: [
                "So that each branch can check the others and no single group gains total control",
                "So that the government can pass laws far more quickly",
                "So that citizens never have to vote in elections",
                "So that the judiciary can rule the country alone",
              ],
              answer:
                "So that each branch can check the others and no single group gains total control",
              hints: [
                "Think about what might happen if one person controlled law-making, enforcement and the courts.",
                "The aim is to limit power, not to speed things up.",
                "Look for the option about branches checking each other to prevent total control.",
              ],
              explanation:
                "Dividing power lets each branch act as a **check** on the others, so no single person or group can seize total control — a system of **checks and balances**. It is not designed to make governing faster; in fact it deliberately slows down anyone trying to grab too much power, which protects citizens from tyranny.",
              skill: "Separation of powers",
              difficulty: 2,
              misconception:
                "Thinking the separation of powers is about efficiency, rather than about limiting and balancing power.",
            },
            {
              id: "so-gov-q6",
              type: "mcq",
              prompt:
                "Describe the difference between an **absolute** monarchy and a **constitutional** monarchy.",
              choices: [
                "In an absolute monarchy the monarch holds real power; in a constitutional monarchy elected politicians govern and the monarch's role is mostly ceremonial",
                "In an absolute monarchy the monarch is elected; in a constitutional monarchy the monarch inherits the throne",
                "There is no difference — both words mean exactly the same thing",
                "In a constitutional monarchy there is no monarch at all",
              ],
              answer:
                "In an absolute monarchy the monarch holds real power; in a constitutional monarchy elected politicians govern and the monarch's role is mostly ceremonial",
              hints: [
                "A constitution is a set of rules that limits what leaders may do.",
                "Ask in which system the monarch's power is limited by law.",
                "Match 'absolute' to full power and 'constitutional' to a limited, mostly ceremonial role.",
              ],
              explanation:
                "In an **absolute** monarchy the monarch holds real, largely unlimited power. In a **constitutional** monarchy a **constitution** limits that power, so elected politicians actually govern and the monarch's role is mostly ceremonial. Both still have a monarch who usually inherits the throne — the key difference is how much power that monarch really holds.",
              skill: "Comparing systems of government",
              difficulty: 2,
              misconception:
                "Assuming all monarchies are the same, and missing that a constitution limits a constitutional monarch's power.",
            },
            {
              id: "so-gov-q7",
              type: "mcq",
              prompt:
                "A president tries to bring in a new rule by themselves, but a court declares it unlawful and blocks it. Analyse what this example best shows.",
              choices: [
                "Checks and balances in action, as the judiciary limits the executive",
                "That the courts have illegally taken over the government",
                "That the separation of powers has completely failed",
                "That the president now controls all three branches",
              ],
              answer:
                "Checks and balances in action, as the judiciary limits the executive",
              hints: [
                "Identify which branch the president belongs to and which branch the court is.",
                "Consider whether one branch stopping another is a fault or the system working as intended.",
                "This is the judiciary limiting the executive — what is that mechanism called?",
              ],
              explanation:
                "This is **checks and balances** working exactly as intended: the **judiciary** (the courts) limits the **executive** (the president) by ruling the action unlawful. Far from a failure, it shows the separation of powers protecting the rule of law, because even the most senior leader must act within the law.",
              skill: "Separation of powers",
              difficulty: 3,
              misconception:
                "Reading one branch limiting another as a breakdown, rather than as the separation of powers doing its job.",
            },
            {
              id: "so-gov-q8",
              type: "mcq",
              prompt:
                "A student says, 'Democracies and dictatorships are basically the same, because both have leaders.' Evaluate this claim.",
              choices: [
                "It is weak, because in a democracy the people can peacefully vote leaders out, while in a dictatorship they cannot",
                "It is correct, because having a leader is all that matters",
                "It is weak, because dictatorships never have any leader at all",
                "It is correct, because no country ever holds elections",
              ],
              answer:
                "It is weak, because in a democracy the people can peacefully vote leaders out, while in a dictatorship they cannot",
              hints: [
                "Having a leader is not the only thing that defines a system of government.",
                "Focus on how each system chooses and removes its leaders.",
                "The strongest point is that democracies let people vote leaders out peacefully.",
              ],
              explanation:
                "The claim is **weak**. Although both systems have leaders, the crucial difference is accountability: in a **democracy** the people can peacefully remove their government through free elections, whereas in a **dictatorship** they cannot. Weighing this evidence before judging is exactly what the command term *evaluate* asks for.",
              skill: "How democracy works",
              difficulty: 3,
              misconception:
                "Focusing on a surface similarity (both have leaders) while ignoring the decisive difference in how leaders gain and lose power.",
            },
          ],
          vocabulary: [
            {
              term: "Government",
              definition:
                "The group of people and institutions that make and enforce the rules of a society.",
            },
            {
              term: "Democracy",
              definition:
                "A system of government in which the people hold power and choose their leaders through free elections.",
            },
            {
              term: "Dictatorship",
              definition:
                "A system in which power is held by one person or party who is not freely elected and cannot easily be removed.",
            },
            {
              term: "Monarchy",
              definition:
                "A system in which a king or queen holds the throne, usually by inheritance; their power may be absolute or limited by a constitution.",
            },
            {
              term: "Separation of powers",
              definition:
                "The division of government into separate branches — legislature, executive and judiciary — so that no one branch holds total power.",
            },
            {
              term: "Suffrage",
              definition:
                "The right to vote in elections, also known as the franchise.",
            },
          ],
        },
        {
          id: "gov-rights-and-responsibilities",
          title: "Rights & Responsibilities",
          minutes: 22,
          objectives: [
            "Define human rights and explain why they belong to every person.",
            "Describe the rule of law and explain how it protects people's rights.",
            "Explain how rights are linked to responsibilities.",
            "Analyse actions that show what it means to be an active citizen.",
          ],
          sections: [
            {
              kind: "concept",
              title: "What are human rights?",
              body: "**Human rights** are the basic freedoms and protections that belong to *every* person, simply because they are human. They do not have to be earned, and no government grants them as a favour — a person holds them whether or not the law of their country respects them.\n\nHuman rights are often described as **universal** (they apply to everyone, everywhere) and *inalienable* (they cannot rightfully be taken away). Examples include the right to education, to a fair trial, to freedom of speech, and to be free from slavery.\n\nIn 1948, after the horrors of the Second World War, the United Nations set out these rights in the **Universal Declaration of Human Rights**, a landmark document that most countries have signed.",
            },
            {
              kind: "concept",
              title: "The rule of law",
              body: "The **rule of law** is the principle that *everyone* — including leaders, police and the wealthy — must obey the law and be treated equally by it. No one is 'above the law'.\n\nFor the rule of law to hold, laws must be *known* in advance, *applied fairly* to all, and enforced by *independent* courts rather than by the whim of a powerful individual. This is what stops a ruler simply punishing enemies and rewarding friends.\n\nThe rule of law and human rights work together: fair, equal laws are exactly what protect a person's rights in practice. Where the rule of law breaks down, rights are usually the first thing to disappear.",
            },
            {
              kind: "example",
              title: "Rights and responsibilities go together",
              body: "Every right you hold implies a **responsibility** to respect the same right in others. Your right to free speech does not include the right to bully, threaten or spread lies about someone else, because they hold rights too.\n\nThink of a simple example: you have a right to an education, and with it comes a responsibility to let your classmates learn as well. Your right to a clean environment comes with a responsibility not to spoil it for everyone else.\n\nRights and responsibilities are therefore two sides of the same coin. A society only works when people claim their own rights *and* accept the responsibilities that protect everyone else's.",
            },
            {
              kind: "concept",
              title: "Being an active citizen",
              body: "A **citizen** is a recognised member of a community or country, holding both rights and responsibilities. An **active citizen** goes further than simply obeying the law — they take part in improving their community.\n\nActive citizenship can be small or large: voting when old enough, volunteering, joining a school council, recycling, standing up against unfair treatment, or peacefully campaigning for a cause they believe in.\n\nThe idea rests on a simple truth: a healthy society is not something that just happens to us — it is something we help to build. Democracies in particular depend on citizens who are willing to take part, not just look on.",
            },
            {
              kind: "realworld",
              title: "Citizenship in your everyday life",
              body: "You are already a citizen of several communities at once — your school, your town, your country and, increasingly, the online world. Each brings its own rights and responsibilities.\n\n**Digital citizenship** is a modern example: online you have a right to be safe and respected, and a responsibility to treat others kindly, protect your privacy and not spread false information. The same principles of respect and fairness apply, whether the community is a classroom or a social network.\n\nActing as a responsible citizen in these everyday settings is practice for the larger role you will play as an adult — as a voter, a worker and a member of the wider global community.",
            },
          ],
          questions: [
            {
              id: "so-rights-q1",
              type: "mcq",
              prompt: "State what is meant by **human rights**.",
              choices: [
                "Basic freedoms and protections that belong to every person simply because they are human",
                "Special privileges given only to citizens who can pay for them",
                "Rewards that a government hands out to its favourite people",
                "Rules that apply only to adults over the age of 18",
              ],
              answer:
                "Basic freedoms and protections that belong to every person simply because they are human",
              hints: [
                "Think about who is entitled to human rights — is it everyone, or only some people?",
                "Rule out any option that limits rights to certain people or requires payment.",
                "Choose the option saying rights belong to every person because they are human.",
              ],
              explanation:
                "**Human rights** are the basic freedoms and protections that belong to *every* person, simply because they are human. They are **universal** and are not earned, bought or granted as a favour. Examples include the rights to education, to a fair trial and to freedom of speech.",
              skill: "Understanding human rights",
              difficulty: 1,
              misconception:
                "Thinking human rights are privileges that must be earned or that apply only to certain groups.",
            },
            {
              id: "so-rights-q2",
              type: "text",
              prompt:
                "Name the 1948 United Nations document that set out a shared list of human rights for all people. (Its short name is often given as four letters.)",
              answer: "Universal Declaration of Human Rights",
              acceptable: [
                "udhr",
                "the universal declaration of human rights",
                "universal declaration",
              ],
              hints: [
                "It was written after the Second World War to protect people everywhere.",
                "The first word means 'applying to everyone'.",
                "Its initials are UDHR — write out what they stand for.",
              ],
              explanation:
                "The **Universal Declaration of Human Rights** (UDHR), adopted by the United Nations in 1948, set out a shared list of rights belonging to all people. It was a response to the atrocities of the Second World War and remains the most important human-rights document in the world.",
              skill: "Understanding human rights",
              difficulty: 2,
              misconception:
                "Confusing the UDHR with one country's own laws, rather than a global declaration.",
            },
            {
              id: "so-rights-q3",
              type: "mcq",
              prompt: "Which statement best describes the **rule of law**?",
              choices: [
                "Everyone, including leaders, must obey the law and is treated equally by it",
                "The most powerful person is allowed to ignore the law",
                "Laws apply only to poor people, not to the rich",
                "Judges may change any verdict to please the government",
              ],
              answer:
                "Everyone, including leaders, must obey the law and is treated equally by it",
              hints: [
                "The key idea is that nobody is 'above the law'.",
                "Rule out options where some people escape the law.",
                "Choose the statement where the law applies equally to everyone, leaders included.",
              ],
              explanation:
                "The **rule of law** means that *everyone* — leaders, police and the wealthy included — must obey the law and be treated equally by it. No one is above the law. Options where the powerful escape the law describe the *opposite*: rule by whoever is strongest.",
              skill: "The rule of law",
              difficulty: 1,
              misconception:
                "Believing the rule of law is about strict punishment, rather than about equal treatment and limits on the powerful.",
            },
            {
              id: "so-rights-q4",
              type: "mcq",
              prompt:
                "A senior politician breaks the law and is put on trial in the same courts as anyone else. Which principle does this best uphold?",
              choices: [
                "The rule of law, because no one is above the law",
                "That the separation of powers has been abolished",
                "That human rights do not apply to politicians",
                "That only ordinary citizens can ever be tried",
              ],
              answer: "The rule of law, because no one is above the law",
              hints: [
                "Ask whether the politician is being treated the same as everyone else.",
                "Think about the principle that no one is 'above the law'.",
                "This is the rule of law being applied — even to a powerful person.",
              ],
              explanation:
                "Trying a powerful politician in the same courts as anyone else upholds the **rule of law**, whose core idea is that *no one is above the law*. This equal treatment is exactly what protects ordinary people's rights, because power alone does not put someone beyond the reach of justice.",
              skill: "The rule of law",
              difficulty: 2,
              misconception:
                "Assuming important or powerful people should be exempt from the laws that apply to everyone else.",
            },
            {
              id: "so-rights-q5",
              type: "mcq",
              prompt: "Which action best shows someone being an **active citizen**?",
              choices: [
                "Volunteering to clean up a local park and joining the school council",
                "Ignoring every problem in the community",
                "Refusing to obey any laws at all",
                "Only ever thinking about their own wishes",
              ],
              answer:
                "Volunteering to clean up a local park and joining the school council",
              hints: [
                "An active citizen takes part in improving their community.",
                "Rule out options about ignoring problems or breaking rules.",
                "Choose the answer showing someone taking positive part in community life.",
              ],
              explanation:
                "Being an **active citizen** means taking part in improving your community — for example, volunteering and joining a school council. Ignoring problems or refusing to follow any laws is the opposite of active, responsible citizenship.",
              skill: "Active citizenship",
              difficulty: 1,
              misconception:
                "Thinking citizenship only means holding a passport, rather than actively taking part in community life.",
            },
            {
              id: "so-rights-q6",
              type: "mcq",
              prompt:
                "Your right to **freedom of speech** comes with a responsibility. Which responsibility fits best?",
              choices: [
                "Not using your words to bully, threaten or spread lies about others",
                "Making sure nobody else is ever allowed to speak",
                "Only speaking when a leader gives you permission",
                "Agreeing with the government about everything",
              ],
              answer:
                "Not using your words to bully, threaten or spread lies about others",
              hints: [
                "Remember that other people hold the same rights you do.",
                "A responsibility protects other people's rights, not just your own freedom.",
                "Pick the option about not using speech to harm or deceive others.",
              ],
              explanation:
                "Rights and responsibilities are two sides of the same coin. Your right to **freedom of speech** carries a responsibility not to bully, threaten or spread lies, because other people hold rights too. Free speech protects the expression of opinions, not the deliberate harming of others.",
              skill: "Understanding human rights",
              difficulty: 2,
              misconception:
                "Treating a right as unlimited, and forgetting the responsibility to respect the same right in others.",
            },
            {
              id: "so-rights-q7",
              type: "mcq",
              prompt:
                "Analyse what is most likely to happen to ordinary people's rights if the rule of law breaks down completely.",
              choices: [
                "Rights become unsafe, because the powerful can act as they please without being challenged",
                "Rights become stronger, because leaders no longer have to follow rules",
                "Nothing changes, because rights have nothing to do with the law",
                "Everyone automatically becomes equal and free",
              ],
              answer:
                "Rights become unsafe, because the powerful can act as they please without being challenged",
              hints: [
                "Remember that the rule of law and human rights work together.",
                "Ask who benefits when there are no fair, equal laws to limit them.",
                "Without the rule of law the powerful face no limits — what does that mean for others' rights?",
              ],
              explanation:
                "If the **rule of law** collapses, the powerful can act as they please without being challenged, so ordinary people's **rights become unsafe** — rights are usually the first thing to disappear. This is why fair, equally applied laws and human rights depend on each other; remove one and the other is quickly at risk.",
              skill: "The rule of law",
              difficulty: 3,
              misconception:
                "Failing to connect the rule of law with the protection of rights, and imagining that fewer laws means more freedom for everyone.",
            },
            {
              id: "so-rights-q8",
              type: "mcq",
              prompt:
                "A town wants to reduce litter in its parks. Evaluate which response best combines a citizen's rights and responsibilities.",
              choices: [
                "Residents use their right to organise and peacefully campaign, while taking responsibility to bin their own litter",
                "Residents demand the council fix everything, yet drop litter themselves",
                "Residents ignore the problem because it is not their job",
                "Residents break the law to make their point",
              ],
              answer:
                "Residents use their right to organise and peacefully campaign, while taking responsibility to bin their own litter",
              hints: [
                "A strong answer shows both a right being used and a responsibility being met.",
                "Rule out options that only demand from others or that break the law.",
                "Look for residents both campaigning peacefully and cleaning up after themselves.",
              ],
              explanation:
                "The best response combines a **right** (to organise and peacefully campaign) with a **responsibility** (to bin their own litter) — exactly the balance active citizenship requires. Demanding others act while dropping litter yourself, or ignoring the problem, fails that balance. Weighing options like this is what the command term *evaluate* asks for.",
              skill: "Active citizenship",
              difficulty: 3,
              misconception:
                "Claiming rights while ignoring the matching responsibilities, or expecting others to solve a shared problem alone.",
            },
          ],
          vocabulary: [
            {
              term: "Human rights",
              definition:
                "Basic freedoms and protections that belong to every person simply because they are human.",
            },
            {
              term: "Universal Declaration of Human Rights",
              definition:
                "A 1948 United Nations document setting out a shared list of human rights for all people.",
            },
            {
              term: "Rule of law",
              definition:
                "The principle that everyone, including leaders, must obey the law and be treated equally by it.",
            },
            {
              term: "Responsibility",
              definition:
                "A duty to act properly, especially to respect the rights of others.",
            },
            {
              term: "Active citizen",
              definition:
                "A member of a community who takes part in improving it, going beyond simply obeying the law.",
            },
            {
              term: "Citizen",
              definition:
                "A recognised member of a community or country, holding both rights and responsibilities.",
            },
          ],
        },
      ],
    },
    {
      id: "economics-and-global-trade",
      title: "Economics & Global Trade",
      description:
        "**Big Inquiry Question: How do our everyday choices connect us to people and markets on the other side of the world?**\n\nIn this unit you become an economist. You will start with the choices every person faces — sorting *needs* from *wants*, weighing *opportunity costs*, and seeing how *supply and demand* set the prices you pay. You will then zoom out to the whole planet, following the goods that cross borders as **imports** and **exports**, weighing the promise and the problems of **globalisation**, and asking what it really means for trade to be *fair*.",
      color: "#34d399",
      band: "g6-8",
      lessons: [
        {
          id: "econ-needs-wants-and-money",
          title: "Needs, Wants & Money",
          minutes: 20,
          objectives: [
            "Distinguish between needs and wants, and between goods and services.",
            "Explain how supply and demand together influence the price of something.",
            "Define opportunity cost and identify it in everyday choices.",
            "Apply simple calculations to decisions about money.",
          ],
          sections: [
            {
              kind: "concept",
              title: "Needs and wants",
              body: "Economics begins with a simple fact: people have almost unlimited *wants* but only limited resources. To make sense of this, economists separate **needs** from **wants**.\n\nA **need** is something essential for survival or basic wellbeing — food, clean water, shelter and clothing. A **want** is something we would *like* to have but could live without, such as a games console, a holiday or the latest trainers.\n\nThe line can shift with circumstances: a warm coat is a want in a hot climate but a need in a freezing winter. Sorting needs from wants is the first step in making sensible choices about how to use limited money and time.",
            },
            {
              kind: "concept",
              title: "Goods and services",
              body: "The things people buy fall into two groups. **Goods** are *physical* items you can touch and own — an apple, a phone, a pair of shoes. **Services** are *actions* that someone performs for you — a haircut, a bus ride, a music lesson.\n\nThe people who make goods or provide services are **producers**; the people who buy and use them are **consumers**. You are a consumer every time you buy a snack, and you become a producer when you do a job for someone else.\n\nMost of the economy is a constant exchange between producers and consumers, with money as the tool that makes the swap easy.",
            },
            {
              kind: "concept",
              title: "Supply and demand",
              body: "Prices are not set at random. They emerge from the balance between **demand** and **supply**. **Demand** is how much of something buyers are willing to buy at a given price; **supply** is how much sellers are willing to offer.\n\nAs a rule, when *demand rises* but supply stays the same, prices tend to *go up*, because buyers compete for a limited amount. When *supply rises* but demand stays the same, prices tend to *fall*. **Scarcity** — when something is in short supply — usually pushes prices higher.\n\nThis is why tickets for a popular band cost far more than tickets for a half-empty hall, and why strawberries are cheaper in summer when they are plentiful.",
            },
            {
              kind: "concept",
              title: "Opportunity cost",
              body: "Because resources are limited, every choice means giving something up. The **opportunity cost** of a decision is the *next best alternative* you did not choose.\n\nImagine you have enough money for either a cinema ticket or a new book, but not both. If you pick the cinema, the opportunity cost is the book you gave up. The cost of a choice is not only the money you spend, but the option you lose.\n\nGovernments face opportunity costs too: money spent on a new road cannot also be spent on a hospital. Thinking about opportunity cost helps people and countries make choices with their eyes open.",
            },
            {
              kind: "realworld",
              title: "Money and everyday choices",
              body: "Money is simply a convenient tool for exchange — it saves us from having to swap a bag of apples for a haircut. But because money is limited, using it well means **budgeting**: planning how much to spend and how much to *save*.\n\nEvery purchase you make is really two decisions at once: what you buy, and what you give up by not spending that money elsewhere. A person who saves part of their pocket money is choosing future options over something today.\n\nUnderstanding needs, wants, supply, demand and opportunity cost turns you into a smarter consumer — someone who spends on purpose rather than by accident.",
            },
          ],
          questions: [
            {
              id: "so-econ-q1",
              type: "mcq",
              prompt: "Which of these is a **need** rather than a want?",
              choices: [
                "Clean drinking water",
                "A games console",
                "A holiday abroad",
                "The latest pair of trainers",
              ],
              answer: "Clean drinking water",
              hints: [
                "A need is something essential for survival or basic wellbeing.",
                "Ask which item a person genuinely could not live without.",
                "Three options are things people desire; choose the one essential for survival.",
              ],
              explanation:
                "A **need** is essential for survival or basic wellbeing, such as **clean drinking water**. A games console, a holiday and new trainers are **wants** — things we would like but could live without. Sorting needs from wants is the first step in using limited money wisely.",
              skill: "Needs, wants and goods",
              difficulty: 1,
              misconception:
                "Treating strongly desired items (like the latest trainers) as needs rather than wants.",
            },
            {
              id: "so-econ-q2",
              type: "mcq",
              prompt:
                "A **good** is a physical item, while a **service** is an action performed for you. Identify the service below.",
              choices: [
                "A haircut, because it is an action performed for you",
                "An apple, because you can eat it",
                "A pair of shoes, because you wear them",
                "A phone, because it is expensive",
              ],
              answer: "A haircut, because it is an action performed for you",
              hints: [
                "A good is a physical item; a service is an action done for you.",
                "Which option is something a person *does* for you rather than an object you own?",
                "A haircut is performed for you — that makes it a service.",
              ],
              explanation:
                "**Goods** are physical items you can own (an apple, shoes, a phone), while **services** are actions performed for you. A **haircut** is a service because it is something a person does for you rather than an object you keep. Notice that price does not decide the difference — it is action versus object.",
              skill: "Needs, wants and goods",
              difficulty: 1,
              misconception:
                "Judging goods and services by price rather than by whether they are a physical item or an action.",
            },
            {
              id: "so-econ-q3",
              type: "text",
              prompt:
                "Fill the gap: the next best alternative you give up when you make a choice is called the ______ cost. (One word.)",
              answer: "opportunity",
              acceptable: ["opportunity cost", "oppurtunity"],
              hints: [
                "It is the option you missed out on by choosing something else.",
                "The phrase describes the chance, or 'opportunity', you passed up.",
                "The full term is 'opportunity cost' — give the missing first word.",
              ],
              explanation:
                "The **opportunity cost** of a choice is the *next best alternative* you gave up. If you spend your money on a cinema ticket instead of a book, the book is your opportunity cost. Every choice has one, because resources are limited.",
              skill: "Opportunity cost",
              difficulty: 2,
              misconception:
                "Thinking the cost of a choice is only the money spent, and ignoring the alternative given up.",
            },
            {
              id: "so-econ-q4",
              type: "mcq",
              prompt:
                "A new trainer becomes very popular, so demand rises sharply while the number made stays the same. Explain what is most likely to happen to the price.",
              choices: [
                "The price rises, because buyers compete for a limited supply",
                "The price falls, because more people want it",
                "The price stays exactly the same forever",
                "The trainers become free",
              ],
              answer: "The price rises, because buyers compete for a limited supply",
              hints: [
                "Think about buyers competing when there is not enough to go round.",
                "When demand goes up but supply does not, which way does price move?",
                "More demand chasing the same supply usually pushes the price up.",
              ],
              explanation:
                "When **demand rises** but **supply** stays the same, the price tends to **go up**, because buyers compete for a limited number of items. This is the basic law of supply and demand, and it explains why popular, scarce products often become expensive.",
              skill: "Supply and demand",
              difficulty: 2,
              misconception:
                "Assuming more demand lowers the price, or that price never responds to demand.",
            },
            {
              id: "so-econ-q5",
              type: "mcq",
              prompt:
                "Strawberries are cheap and plentiful in summer but expensive in winter. Which idea best explains this?",
              choices: [
                "Greater supply in summer tends to lower the price",
                "Strawberries stop being a fruit in winter",
                "Shops simply forget to charge for them in summer",
                "Demand is always exactly the same all year",
              ],
              answer: "Greater supply in summer tends to lower the price",
              hints: [
                "Think about how many strawberries are available in each season.",
                "When something is plentiful, what happens to its price?",
                "Plenty of supply in summer pushes the price down.",
              ],
              explanation:
                "In summer, strawberries are in season, so **supply is high**, which tends to **lower the price**. In winter they are scarce and costly to grow or import, so supply falls and the price rises. Changes in supply, not just demand, help set the prices we pay.",
              skill: "Supply and demand",
              difficulty: 1,
              misconception:
                "Overlooking supply and assuming only demand or shop decisions affect price.",
            },
            {
              id: "so-econ-q6",
              type: "numeric",
              prompt:
                "You have £20 of pocket money. You spend £14 on a video game. How much money is left for everything else? Give your answer in £.",
              answer: "6",
              acceptable: ["£6", "6 pounds"],
              hints: [
                "You start with a fixed amount and take away what you spend.",
                "Decide whether to add or subtract the £14.",
                "Subtract 14 from 20.",
              ],
              explanation:
                "Start with the total and subtract what you spend: £20 − £14 = **£6** left. The £14 game also has an *opportunity cost* — the other things that £14 could have bought. Budgeting means keeping track of both the money spent and the options given up.",
              skill: "Opportunity cost",
              difficulty: 2,
              misconception:
                "Adding the numbers, or forgetting that spending on one thing leaves less for everything else.",
            },
            {
              id: "so-econ-q7",
              type: "mcq",
              prompt:
                "A frost destroys half of a country's coffee crop. Analyse the most likely effect on the price of coffee, and why.",
              choices: [
                "The price rises, because supply has fallen while demand stays similar",
                "The price falls, because coffee is now rarer",
                "The price is unaffected, because weather cannot change prices",
                "The price falls, because farmers simply grow more to make up for it",
              ],
              answer:
                "The price rises, because supply has fallen while demand stays similar",
              hints: [
                "Work out what has happened to the *supply* of coffee.",
                "Less supply meeting the same demand pushes prices which way?",
                "A smaller crop means scarcity, and scarcity tends to raise prices.",
              ],
              explanation:
                "A frost cuts the **supply** of coffee while **demand** stays similar, so the price is likely to **rise**. Scarcity pushes prices up as buyers compete for less coffee. This shows how an event in one place can ripple out to shoppers around the world through supply and demand.",
              skill: "Supply and demand",
              difficulty: 3,
              misconception:
                "Confusing 'rarer' with 'cheaper', when reduced supply of a wanted good usually raises the price.",
            },
            {
              id: "so-econ-q8",
              type: "mcq",
              prompt:
                "A government can spend a fixed budget on either a new hospital or a new motorway, but not both. Evaluate what the opportunity cost of building the hospital is.",
              choices: [
                "The motorway that could have been built with the same money",
                "Nothing, because governments have unlimited money",
                "The cost of the hospital's electricity bills only",
                "The number of doctors already employed",
              ],
              answer: "The motorway that could have been built with the same money",
              hints: [
                "Opportunity cost is the *next best alternative* given up.",
                "If the money builds a hospital, what other project is lost?",
                "The opportunity cost is the motorway the government did not build.",
              ],
              explanation:
                "The **opportunity cost** of building the hospital is the **motorway that could have been built instead** — the next best use of the same limited money. Governments face opportunity costs just as individuals do, which is why public spending choices are always trade-offs, not free decisions.",
              skill: "Opportunity cost",
              difficulty: 3,
              misconception:
                "Believing governments have unlimited money, or confusing opportunity cost with the running costs of the chosen option.",
            },
          ],
          vocabulary: [
            {
              term: "Need",
              definition:
                "Something essential for survival or basic wellbeing, such as food, water or shelter.",
            },
            {
              term: "Want",
              definition:
                "Something a person would like to have but could live without, such as a games console.",
            },
            {
              term: "Goods",
              definition:
                "Physical items that can be owned and used, such as food, clothing or a phone.",
            },
            {
              term: "Services",
              definition:
                "Actions performed for someone, such as a haircut, a bus ride or a lesson.",
            },
            {
              term: "Supply and demand",
              definition:
                "The balance between how much sellers offer and how much buyers want, which helps set the price.",
            },
            {
              term: "Opportunity cost",
              definition:
                "The next best alternative given up when a choice is made.",
            },
          ],
        },
        {
          id: "econ-a-connected-world",
          title: "A Connected World",
          minutes: 22,
          objectives: [
            "Define globalisation and give examples of how the world is connected.",
            "Distinguish between imports and exports and explain why countries trade.",
            "Explain the aim of fair trade.",
            "Evaluate the benefits and drawbacks of global trade from different perspectives.",
          ],
          sections: [
            {
              kind: "concept",
              title: "Globalisation: a connected world",
              body: "**Globalisation** is the process by which countries and their economies become increasingly *connected and interdependent*. Faster transport, cheaper communication and the internet mean that goods, money, people and ideas now move around the planet more easily than ever before.\n\nBecause of globalisation, a phone might be designed in one country, built from parts made in several others, and sold everywhere. The clothes you wear and the food you eat have often travelled thousands of kilometres to reach you.\n\nThis interconnection brings both opportunities and problems, which is why globalisation is one of the most debated ideas in modern economics.",
            },
            {
              kind: "concept",
              title: "Imports and exports",
              body: "Countries trade because no country can produce everything it needs, and each is better at making some things than others. **Exports** are goods and services a country *sells* to other countries. **Imports** are goods and services a country *buys* from abroad.\n\nA simple way to remember it: **ex**ports **ex**it the country. A country's **trade balance** compares the two — selling more than it buys is a *surplus*, buying more than it sells is a *deficit*.\n\nBy trading, a country can enjoy goods it cannot make well itself — bananas in a cold country, or machinery in a farming one — while selling what it produces best. This exchange is the engine of the global economy.",
            },
            {
              kind: "concept",
              title: "Fair trade",
              body: "Global trade does not always share its rewards fairly. Farmers and workers in poorer countries, who grow crops such as cocoa, coffee and cotton, are sometimes paid so little that they cannot escape poverty, even though the finished products sell for high prices elsewhere.\n\n**Fair trade** is a movement that tries to correct this. Products carrying a *Fairtrade* label guarantee producers a fairer, more stable price and better working conditions, and often fund community projects such as schools and clean water.\n\nWhen a shopper chooses a Fairtrade chocolate bar, a little more of the price reaches the farmer who grew the cocoa. It is one way consumers can use their everyday choices to make trade more just.",
            },
            {
              kind: "example",
              title: "The journey of a chocolate bar",
              body: "Trace a single chocolate bar to see globalisation at work. The **cocoa** beans may be grown by a farmer in Ghana or Côte d'Ivoire, then *exported* to a factory in Europe, where they are processed with sugar and milk.\n\nThe finished bars are packaged, shipped and sold in shops across many countries — perhaps even *imported* back into the region where the cocoa was grown. Along the way, growers, shippers, factory workers, shopkeepers and consumers are all linked in one **supply chain**.\n\nThis journey shows both the wonder and the unfairness of global trade: many hands share the work, but they do not always share the rewards equally.",
            },
            {
              kind: "realworld",
              title: "The pros and cons of global trade",
              body: "Global trade is neither all good nor all bad, so a strong economist weighs **multiple perspectives**. On the positive side, it can lower prices, widen choice, create jobs, and help poorer countries grow by selling to the world.\n\nOn the negative side, it can lead to workers being paid very little, damage the environment through long-distance transport, and put local businesses out of work when cheaper imports arrive. Countries can also become over-*dependent* on trade with others.\n\nThere is rarely a simple answer. Whether a particular trade deal is 'good' depends on *who* you ask — a shopper, a factory worker, a farmer or the environment — which is exactly why the command term *evaluate* asks you to weigh both sides.",
            },
          ],
          questions: [
            {
              id: "so-trade-q1",
              type: "mcq",
              prompt: "State what **globalisation** means.",
              choices: [
                "The process by which countries and economies become increasingly connected and interdependent",
                "The process of a country cutting off all trade with others",
                "A type of local shop that sells only home-made goods",
                "A law banning goods from crossing borders",
              ],
              answer:
                "The process by which countries and economies become increasingly connected and interdependent",
              hints: [
                "The word is built from 'globe' — think worldwide connection.",
                "Rule out options about cutting off or banning trade.",
                "Choose the option about countries becoming more connected and interdependent.",
              ],
              explanation:
                "**Globalisation** is the process by which countries and their economies become increasingly *connected and interdependent*, as goods, money, people and ideas move more freely around the world. It is driven by faster transport, cheaper communication and the internet.",
              skill: "Understanding globalisation",
              difficulty: 1,
              misconception:
                "Confusing globalisation (increasing connection) with cutting off or banning trade.",
            },
            {
              id: "so-trade-q2",
              type: "mcq",
              prompt:
                "A country **sells** wheat to other countries. Identify what these sales are called.",
              choices: ["Exports", "Imports", "Taxes", "Wages"],
              answer: "Exports",
              hints: [
                "Think about which word means goods leaving the country to be sold.",
                "A memory trick: exports exit the country.",
                "Goods sold abroad are called exports.",
              ],
              explanation:
                "Goods a country **sells** to other countries are **exports** — a handy reminder is that *exports exit* the country. Goods a country *buys* from abroad are **imports**. Wheat sold overseas is therefore an export.",
              skill: "Imports and exports",
              difficulty: 1,
              misconception:
                "Swapping imports and exports, which is a very common mix-up.",
            },
            {
              id: "so-trade-q3",
              type: "text",
              prompt:
                "What single word describes goods that a country **buys** from abroad? (It begins with 'i'.)",
              answer: "imports",
              acceptable: ["import"],
              hints: [
                "It is the opposite of an export.",
                "Think of goods coming *in* to the country.",
                "Say the 'i' word for goods bought from other countries.",
              ],
              explanation:
                "**Imports** are goods (and services) a country buys from abroad, coming *in* to the country. They are the opposite of **exports**, which are sold to other countries. Most countries both import and export at the same time.",
              skill: "Imports and exports",
              difficulty: 1,
              misconception:
                "Confusing imports (bought in) with exports (sold out).",
            },
            {
              id: "so-trade-q4",
              type: "mcq",
              prompt: "Explain the main aim of **fair trade**.",
              choices: [
                "To guarantee producers in poorer countries a fairer price and better working conditions",
                "To make all goods as cheap as possible for shoppers",
                "To stop poorer countries from trading at all",
                "To ensure only rich countries can sell goods",
              ],
              answer:
                "To guarantee producers in poorer countries a fairer price and better working conditions",
              hints: [
                "Fair trade is about fairness to the people who grow or make things.",
                "Rule out options focused only on the lowest price or on blocking trade.",
                "Choose the option about a fairer price and better conditions for producers.",
              ],
              explanation:
                "**Fair trade** aims to give producers in poorer countries — such as cocoa and coffee farmers — a *fairer, more stable price* and *better working conditions*, so that more of a product's value reaches the people who grew or made it. It is about justice in trade, not simply the lowest possible price.",
              skill: "Evaluating global trade",
              difficulty: 2,
              misconception:
                "Assuming fair trade just means cheaper goods, rather than a fairer deal for producers.",
            },
            {
              id: "so-trade-q5",
              type: "mcq",
              prompt:
                "Explain why a cold country such as Iceland imports bananas instead of growing its own.",
              choices: [
                "Its cold climate makes growing bananas impractical, so trade lets it obtain them from warmer countries",
                "Bananas are illegal to grow anywhere",
                "It could easily grow bananas but chooses not to for fun",
                "No country anywhere can grow bananas",
              ],
              answer:
                "Its cold climate makes growing bananas impractical, so trade lets it obtain them from warmer countries",
              hints: [
                "Think about what climate bananas need and what Iceland's climate is like.",
                "Countries trade for goods they cannot produce well themselves.",
                "A cold climate makes home-grown bananas impractical, so it trades for them.",
              ],
              explanation:
                "No country can produce everything, and each is suited to different goods. Iceland's cold climate makes growing bananas impractical, so **trade** lets it import them from warmer countries while exporting what it produces well, such as fish. This exchange of different strengths is why countries trade.",
              skill: "Understanding globalisation",
              difficulty: 2,
              misconception:
                "Missing that countries trade because climates and resources differ, not by random choice.",
            },
            {
              id: "so-trade-q6",
              type: "numeric",
              prompt:
                "In a year, a country exports £500 million of goods and imports £300 million of goods. Calculate its trade balance (exports − imports). Give your answer in £ million.",
              answer: "200",
              acceptable: ["£200 million", "200 million", "+200"],
              hints: [
                "The trade balance compares what a country sells with what it buys.",
                "Subtract the imports from the exports.",
                "Work out 500 − 300.",
              ],
              explanation:
                "The **trade balance** is exports minus imports: £500m − £300m = **£200 million**. Because exports are greater than imports, this is a trade *surplus*. If imports had been larger, the country would have a trade *deficit*.",
              skill: "Imports and exports",
              difficulty: 2,
              misconception:
                "Adding the two figures instead of subtracting, or muddling which figure is exports.",
            },
            {
              id: "so-trade-q7",
              type: "mcq",
              prompt:
                "Evaluate this claim: 'Global trade is always good for everyone.' Which response is strongest?",
              choices: [
                "It is too simple: trade can lower prices and create jobs, but it can also underpay workers and harm the environment",
                "It is completely correct, because trade has no downsides",
                "It is completely wrong, because trade never helps anyone",
                "It cannot be judged, because trade affects no one",
              ],
              answer:
                "It is too simple: trade can lower prices and create jobs, but it can also underpay workers and harm the environment",
              hints: [
                "A strong evaluation weighs both benefits and drawbacks.",
                "Rule out the 'always' and 'never' options as too extreme.",
                "Look for the answer that names benefits *and* problems of global trade.",
              ],
              explanation:
                "The claim is **too simple**. Global trade brings real benefits — lower prices, wider choice and jobs — but also real drawbacks, such as underpaid workers and environmental harm from long-distance transport. Weighing both sides, rather than accepting an 'always' or 'never', is exactly what the command term *evaluate* requires.",
              skill: "Evaluating global trade",
              difficulty: 3,
              misconception:
                "Accepting a sweeping 'always' or 'never' claim instead of weighing the different perspectives.",
            },
            {
              id: "so-trade-q8",
              type: "mcq",
              prompt:
                "Cheap imported clothes arrive in a country and undercut local clothes-makers. Analyse one likely benefit and one likely drawback of this.",
              choices: [
                "Benefit: shoppers pay less; drawback: some local clothes-makers may lose their jobs",
                "Benefit: local makers earn more; drawback: shoppers pay more",
                "There are no effects at all on anyone",
                "Both shoppers and local makers are certain to be better off",
              ],
              answer:
                "Benefit: shoppers pay less; drawback: some local clothes-makers may lose their jobs",
              hints: [
                "Think separately about shoppers and about local producers.",
                "Cheaper imports help buyers but can threaten local sellers.",
                "Choose the option pairing cheaper prices for shoppers with lost jobs for local makers.",
              ],
              explanation:
                "This shows the two sides of global trade at once. A **benefit** is that shoppers pay less for clothes; a **drawback** is that some local clothes-makers may be undercut and lose their jobs. Because the same event helps one group and harms another, its overall value depends on *whose* perspective you take.",
              skill: "Evaluating global trade",
              difficulty: 3,
              misconception:
                "Assuming a change in trade affects everyone the same way, rather than helping some and harming others.",
            },
          ],
          vocabulary: [
            {
              term: "Globalisation",
              definition:
                "The process by which countries and economies become increasingly connected and interdependent.",
            },
            {
              term: "Import",
              definition: "A good or service that a country buys from abroad.",
            },
            {
              term: "Export",
              definition:
                "A good or service that a country sells to other countries.",
            },
            {
              term: "Fair trade",
              definition:
                "A movement that guarantees producers in poorer countries a fairer price and better working conditions.",
            },
            {
              term: "Interdependence",
              definition:
                "A situation in which countries rely on one another, for example through trade.",
            },
            {
              term: "Supply chain",
              definition:
                "The full sequence of people and steps that bring a product from raw material to the consumer.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT — NATIONALISM & THE MODERN WORLD (Grades 9–10)
    // ------------------------------------------------------------------
    {
      id: "nationalism-modern-world",
      title: "Nationalism & the Modern World",
      description: "How the idea of the nation reshaped Europe and powered India's freedom struggle.",
      color: "#f43f5e",
      band: "g9-10",
      lessons: [
        {
          id: "nationalism-rise",
          title: "The Rise of Nationalism in Europe",
          minutes: 28,
          objectives: [
            "Explain how the French Revolution spread the idea of the nation",
            "Describe the roles of Mazzini, Cavour and Garibaldi in unifying Italy",
            "Explain how Bismarck unified Germany through 'blood and iron'",
            "Define key terms: nationalism, nation-state, liberalism",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Nation Is Born",
              body:
                "Before the 1800s, most Europeans lived in kingdoms and empires ruled by monarchs. The **French Revolution of 1789** changed everything: it declared that sovereignty — supreme power — belonged to the **people** (*la nation*), not the king.\n\nRevolutionary France created shared symbols of the nation: a **tricolour flag**, a national anthem (the *Marseillaise*), a single language and legal system. The idea that a people sharing a common history and culture should govern themselves is called **nationalism**, and it spread across Europe like wildfire.",
            },
            {
              kind: "concept",
              title: "The Unification of Italy",
              body:
                "In the early 1800s 'Italy' was just a patchwork of seven states. Three men changed that. **Giuseppe Mazzini** inspired the dream through his secret society *Young Italy*. **Count Cavour**, chief minister of Sardinia-Piedmont, used clever diplomacy and a war with Austria. **Giuseppe Garibaldi** and his volunteer 'Red Shirts' conquered the south.\n\nIn **1861**, **Victor Emmanuel II** was proclaimed King of a united Italy.",
            },
            {
              kind: "example",
              title: "Bismarck's 'Blood and Iron'",
              body:
                "Germany was unified not by revolutionaries but by the powerful state of **Prussia** and its chief minister **Otto von Bismarck**. He famously said the great questions of the day would be settled by *'blood and iron'* — meaning war, not speeches.\n\nBismarck engineered three quick wars (against Denmark, Austria and France). After defeating France, the German Empire was proclaimed in **1871**, with the Prussian king **William I** as its Kaiser (emperor).",
            },
            {
              kind: "tip",
              title: "Liberalism ≠ 'being liberal' today",
              body:
                "In the 19th century, **liberalism** meant freedom for the individual and **equality before the law** — and, for the middle classes, the freedom of markets and an end to state restrictions on trade. It did **not** yet mean votes for everyone: early liberals often wanted voting rights only for property-owning men.",
            },
          ],
          vocabulary: [
            { term: "nationalism", definition: "The belief that a people sharing a common culture and history should form their own self-governing nation." },
            { term: "nation-state", definition: "A state whose people share a common identity — the dominant political form of modern Europe." },
            { term: "liberalism", definition: "A 19th-century movement for individual freedom, equality before the law and (for the middle class) free markets." },
            { term: "plebiscite", definition: "A direct vote by which people accept or reject a proposal, e.g. joining a nation." },
            { term: "conservatism", definition: "A belief in preserving traditional institutions like the monarchy, church and family." },
            { term: "the Marseillaise", definition: "A revolutionary song composed in France that became a symbol of the nation and later its anthem." },
          ],
          questions: [
            {
              id: "so-nat-1",
              type: "mcq",
              prompt: "Which event first spread the modern idea that sovereignty belongs to the people?",
              choices: ["The unification of Germany", "The French Revolution of 1789", "The Greek war of independence", "The Napoleonic Wars"],
              answer: "The French Revolution of 1789",
              hints: ["It happened before the others.", "It replaced a king's power with the nation's.", "France, 1789."],
              explanation: "The **French Revolution of 1789** transferred sovereignty from the monarch to the people (*la nation*) and created national symbols that inspired the rest of Europe.",
              skill: "Rise of nationalism",
              difficulty: 1,
            },
            {
              id: "so-nat-2",
              type: "mcq",
              prompt: "Who inspired Italian unification through the secret society 'Young Italy'?",
              choices: ["Count Cavour", "Giuseppe Garibaldi", "Giuseppe Mazzini", "Victor Emmanuel II"],
              answer: "Giuseppe Mazzini",
              hints: ["He was the dreamer/ideologue, not the soldier or diplomat.", "He founded 'Young Italy'.", "Mazzini."],
              explanation: "**Giuseppe Mazzini** founded *Young Italy* and inspired the movement; Cavour supplied diplomacy and Garibaldi the military campaign in the south.",
              skill: "Unification of Italy",
              difficulty: 2,
              misconception: "Confusing the three figures — Mazzini (ideas), Cavour (diplomacy), Garibaldi (military).",
            },
            {
              id: "so-nat-3",
              type: "numeric",
              prompt: "In which year was the German Empire proclaimed after the defeat of France?",
              answer: "1871",
              hints: ["It was in the early 1870s.", "Right after the Franco-Prussian War.", "18 _ 1."],
              explanation: "The **German Empire was proclaimed in 1871**, with Prussian king William I as Kaiser, completing unification under Bismarck.",
              skill: "Unification of Germany",
              difficulty: 2,
            },
            {
              id: "so-nat-4",
              type: "text",
              prompt: "Complete Bismarck's famous phrase: German unity would be settled by 'blood and ____'.",
              answer: "iron",
              acceptable: ["Iron"],
              hints: ["It means military might, not speeches.", "A hard metal used for weapons.", "Blood and…"],
              explanation: "Bismarck's policy of **'blood and iron'** meant unification through war and industrial-military power rather than liberal debate.",
              skill: "Unification of Germany",
              difficulty: 2,
            },
            {
              id: "so-nat-5",
              type: "mcq",
              prompt: "In the 19th century, what did 'liberalism' mainly stand for?",
              choices: [
                "Votes for every adult, including women",
                "Individual freedom and equality before the law",
                "Preserving the power of kings and the church",
                "State ownership of all industry",
              ],
              answer: "Individual freedom and equality before the law",
              hints: ["The word comes from Latin *liber*, 'free'.", "It was opposed to conservatism.", "Early liberals still limited the vote to property owners."],
              explanation: "**Liberalism** meant individual liberty and equality before the law (and free markets for the middle class) — but early liberals usually restricted voting to property-owning men.",
              skill: "Key concepts",
              difficulty: 3,
              misconception: "Reading 19th-century 'liberalism' with its present-day meaning.",
            },
            {
              id: "so-nat-6",
              type: "mcq",
              prompt: "Which leader's volunteer 'Red Shirts' conquered southern Italy?",
              choices: ["Otto von Bismarck", "Giuseppe Garibaldi", "Count Cavour", "William I"],
              answer: "Giuseppe Garibaldi",
              hints: ["The military campaigner of Italian unity.", "His volunteers wore red shirts.", "Garibaldi."],
              explanation: "**Garibaldi** led the volunteer *Red Shirts* to take the south, then handed his conquests to Victor Emmanuel II, helping complete unification in 1861.",
              skill: "Unification of Italy",
              difficulty: 1,
            },
            {
              id: "so-nat-7",
              type: "text",
              prompt: "What one-word term describes a state whose people share a common culture and identity — the model that spread across 19th-century Europe?",
              answer: "nation-state",
              acceptable: ["nation state", "nationstate"],
              hints: ["It joins two words with a hyphen.", "'Nation' + a word for an organised political community.", "nation-…"],
              explanation: "The **nation-state** — a self-governing state built around a shared national identity — became the dominant political form of modern Europe.",
              skill: "Key concepts",
              difficulty: 2,
            },
          ],
        },
        {
          id: "nationalism-india",
          title: "Nationalism in India",
          minutes: 28,
          objectives: [
            "Explain the causes and course of the Non-Cooperation Movement",
            "Describe the significance of the Salt March and Civil Disobedience",
            "Analyse how Gandhi turned nationalism into a mass movement",
            "Evaluate key turning points in the freedom struggle",
          ],
          sections: [
            {
              kind: "concept",
              title: "A Movement Becomes a Mass Movement",
              body:
                "After the First World War, anger at British rule grew. The **Rowlatt Act (1919)** let the government jail Indians without trial. When people protested peacefully at Amritsar, General Dyer's troops opened fire in the enclosed **Jallianwala Bagh (April 1919)**, killing hundreds. The massacre outraged the nation.\n\n**Mahatma Gandhi** channelled this anger into **satyagraha** — non-violent resistance — turning nationalism from an elite debate into a movement of millions.",
            },
            {
              kind: "example",
              title: "Non-Cooperation (1920–22)",
              body:
                "Gandhi's plan was simple but radical: if Indians **refused to cooperate**, British rule would collapse. People boycotted British schools, courts, titles and foreign cloth; *khadi* (hand-spun cloth) became a symbol of self-reliance.\n\nThe movement was called off in **1922** after protesters at **Chauri Chaura** burned a police station, killing policemen. Gandhi, committed to non-violence, halted the whole campaign — a decision many found hard to accept.",
            },
            {
              kind: "example",
              title: "The Salt March (1930)",
              body:
                "In 1930 Gandhi launched **Civil Disobedience** by attacking the hated **salt tax**. He walked about 240 miles from Sabarmati to the coastal village of **Dandi** and made salt from seawater, breaking the law in full view of the world.\n\nThe **Salt March** electrified India and drew global attention. Millions broke colonial laws; the British jailed tens of thousands, including Gandhi himself.",
            },
            {
              kind: "realworld",
              title: "Why Non-Violence Was Powerful",
              body:
                "Non-violent protest put the British in an impossible position: crushing peaceful, unarmed people made the empire look brutal and lost it moral authority at home and abroad. **Satyagraha** turned the British claim to be a 'civilising' ruler against itself.",
            },
          ],
          vocabulary: [
            { term: "satyagraha", definition: "Gandhi's method of non-violent resistance — literally 'insistence on truth'." },
            { term: "boycott", definition: "Refusing to buy goods or take part in institutions as a form of protest." },
            { term: "khadi", definition: "Hand-spun, hand-woven Indian cloth, a symbol of self-reliance (*swadeshi*)." },
            { term: "Civil Disobedience", definition: "Deliberately, peacefully breaking unjust laws to protest them (launched 1930)." },
            { term: "Rowlatt Act", definition: "A 1919 law letting the British jail Indians without trial, sparking mass protest." },
          ],
          questions: [
            {
              id: "so-india-1",
              type: "mcq",
              prompt: "What word describes Gandhi's method of non-violent resistance?",
              choices: ["Swaraj", "Satyagraha", "Khadi", "Boycott"],
              answer: "Satyagraha",
              hints: ["It literally means 'insistence on truth'.", "It is the method, not the goal (swaraj was the goal).", "Satya… ('truth')."],
              explanation: "**Satyagraha** — 'insistence on truth' — was Gandhi's philosophy of non-violent resistance to injustice.",
              skill: "Gandhian methods",
              difficulty: 1,
            },
            {
              id: "so-india-2",
              type: "mcq",
              prompt: "Why did Gandhi call off the Non-Cooperation Movement in 1922?",
              choices: [
                "India had won independence",
                "A violent incident at Chauri Chaura",
                "The British repealed the Rowlatt Act",
                "He was elected to government",
              ],
              answer: "A violent incident at Chauri Chaura",
              hints: ["It relates to his commitment to non-violence.", "Protesters burned a police station.", "Chauri Chaura, 1922."],
              explanation: "After protesters at **Chauri Chaura** turned violent and killed policemen, Gandhi — committed to non-violence — called off the entire movement.",
              skill: "Non-Cooperation Movement",
              difficulty: 2,
              misconception: "Thinking the movement was called off because it failed, rather than on principle after violence.",
            },
            {
              id: "so-india-3",
              type: "text",
              prompt: "Which coastal village did Gandhi reach on the 1930 march to break the salt law?",
              answer: "Dandi",
              acceptable: ["dandi"],
              hints: ["It's on the coast of Gujarat.", "The march is named after it.", "D _ _ _ i."],
              explanation: "Gandhi marched ~240 miles to **Dandi** and made salt from seawater, launching the Civil Disobedience Movement.",
              skill: "Salt March",
              difficulty: 2,
            },
            {
              id: "so-india-4",
              type: "mcq",
              prompt: "The 1919 massacre that outraged India and boosted the freedom movement took place at:",
              choices: ["Chauri Chaura", "Jallianwala Bagh, Amritsar", "Dandi", "Champaran"],
              answer: "Jallianwala Bagh, Amritsar",
              hints: ["It happened in an enclosed garden.", "General Dyer ordered the firing.", "Amritsar, April 1919."],
              explanation: "At **Jallianwala Bagh** in Amritsar (April 1919), troops fired on a peaceful gathering trapped in an enclosed space, killing hundreds.",
              skill: "Freedom struggle",
              difficulty: 1,
            },
            {
              id: "so-india-5",
              type: "mcq",
              prompt: "Which tax did the Salt March directly protest against?",
              choices: ["Income tax", "The salt tax", "The land revenue tax", "Import duties on cloth"],
              answer: "The salt tax",
              hints: ["The march's name is a clue.", "Salt is something everyone must use.", "It was a British monopoly."],
              explanation: "The **salt tax** and British monopoly on salt affected every Indian, making it a brilliant symbol of unjust colonial rule to protest.",
              skill: "Civil Disobedience",
              difficulty: 1,
            },
            {
              id: "so-india-6",
              type: "text",
              prompt: "What is the name for hand-spun, hand-woven Indian cloth that became a symbol of self-reliance?",
              answer: "khadi",
              acceptable: ["khaddar"],
              hints: ["Gandhi promoted spinning it on a *charkha*.", "It symbolised *swadeshi* (self-reliance).", "Starts with 'kha'."],
              explanation: "**Khadi** (hand-spun cloth) symbolised *swadeshi* — rejecting British factory cloth and reviving Indian self-reliance.",
              skill: "Non-Cooperation Movement",
              difficulty: 2,
            },
            {
              id: "so-india-7",
              type: "mcq",
              prompt: "Evaluate: why was non-violent resistance so effective against British rule?",
              choices: [
                "It was cheaper than an armed rebellion",
                "It made repression of peaceful people look brutal, costing Britain moral authority",
                "The British had no army in India",
                "It was legal under colonial law",
              ],
              answer: "It made repression of peaceful people look brutal, costing Britain moral authority",
              hints: ["Think about how the world viewed the British response.", "It weaponised the empire's own image.", "Moral pressure, not military force."],
              explanation: "By staying non-violent, Indians forced the British to either concede or be seen brutally crushing peaceful people — **destroying Britain's moral claim** to rule at home and abroad.",
              skill: "Analysing the freedom struggle",
              difficulty: 3,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — ECONOMICS & THE COLD WAR · CBSE / ISC / IB DP / A LEVEL · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "economics-coldwar-senior",
      title: "Economics & the Cold War",
      description:
        "Senior social science: how prices are set by demand and supply in a market, and how the world split into two hostile blocs after 1945.",
      color: "#eab308",
      band: "g11-12",
      boards: ["cbse", "icse", "ib", "igcse"],
      lessons: [
        {
          id: "demand-supply-markets",
          title: "Demand, Supply & Markets",
          minutes: 30,
          objectives: [
            "State the laws of demand and supply and the reasoning behind them",
            "Explain how a market reaches equilibrium",
            "Distinguish a surplus from a shortage",
            "Tell a shift of a curve apart from a movement along it",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Law of Demand",
              body:
                "**Demand** is the quantity of a good buyers are willing and able to purchase at each price. The **law of demand** states that, all else equal, *as the price rises, the quantity demanded falls* — an **inverse** relationship. Plotted with price on the vertical axis, the demand curve slopes **downward**.\n\nThe logic is twofold. As something gets dearer, people feel poorer and buy less (the income effect), and they switch to cheaper substitutes (the substitution effect). A rise in the price of coffee sends some drinkers to tea.\n\nThe phrase 'all else equal' (*ceteris paribus*) matters: the law isolates the effect of price alone, holding income, tastes and other prices constant so we can study one force at a time.",
            },
            {
              kind: "concept",
              title: "The Law of Supply",
              body:
                "**Supply** is the quantity producers are willing to offer at each price. The **law of supply** states that, all else equal, *as the price rises, the quantity supplied rises* — a **direct** relationship, so the supply curve slopes **upward**.\n\nThe reason is profit: a higher price makes producing more worthwhile, covers the rising cost of extra output, and draws new firms into the market. When wheat prices climb, farmers plant more and new growers enter.\n\nDemand and supply pull in opposite directions on price — buyers want it low, sellers want it high. A market is the arena where these two forces meet, and where they balance sets the price.",
            },
            {
              kind: "example",
              title: "Market Equilibrium",
              body:
                "**Equilibrium** is the price at which the quantity demanded exactly equals the quantity supplied — where the two curves cross. This is the **market-clearing price**: everyone willing to buy or sell at that price can do so, with nothing left over and no one turned away.\n\nMarkets tend toward equilibrium automatically. If the price is **too high**, sellers offer more than buyers want — a **surplus** — so sellers cut prices to shift stock, pushing the price down. If the price is **too low**, buyers want more than is offered — a **shortage** — so competition among buyers bids the price up.\n\nThis self-correcting pull is what Adam Smith called the 'invisible hand': no one plans the equilibrium, yet the market gravitates to it.",
            },
            {
              kind: "tip",
              title: "Shifts vs Movements",
              body:
                "A crucial exam distinction. A **movement *along*** a curve is caused *only* by a change in the good's **own price** — you slide to a new point on the *same* curve. A **shift *of*** the whole curve is caused by a change in something *else* (a 'determinant'): income, tastes, the price of substitutes, the number of buyers, or — for supply — costs, technology and the number of sellers.\n\nSo a rise in coffee's price causes a *movement* along its demand curve. But a health scare that makes people want less coffee at *every* price *shifts* the whole demand curve left. Mixing these up is the most common error in this topic — always ask: *was it the good's own price, or something else?*",
            },
            {
              kind: "realworld",
              title: "Prices Are Signals",
              body:
                "Demand and supply explain the prices you meet every day. **Surge pricing** on ride apps is supply and demand in real time: when demand spikes, the price rises until enough drivers appear to clear the shortage. **Concert tickets** for a star sell out because the fixed supply meets huge demand at the set price, creating a shortage — and a resale market.\n\nGovernments intervene when they dislike the equilibrium: a **rent cap** (a price ceiling) below equilibrium creates a housing shortage; a **minimum wage** (a price floor) above equilibrium can create unemployment. Understanding these forces turns the economy from a mystery into a readable system of signals — which is exactly why economics begins here.",
            },
          ],
          vocabulary: [
            { term: "demand", definition: "The quantity of a good buyers are willing and able to buy at each price." },
            { term: "law of demand", definition: "As price rises, quantity demanded falls (an inverse relationship), all else equal." },
            { term: "law of supply", definition: "As price rises, quantity supplied rises (a direct relationship), all else equal." },
            { term: "equilibrium", definition: "The price where quantity demanded equals quantity supplied; the market clears." },
            { term: "surplus", definition: "Excess supply when the price is above equilibrium." },
            { term: "shortage", definition: "Excess demand when the price is below equilibrium." },
          ],
          questions: [
            {
              id: "so-econ-q1",
              type: "mcq",
              prompt: "According to the law of demand, when the price of a good rises (all else equal), the quantity demanded:",
              choices: ["Rises", "Falls", "Stays the same", "Rises then falls"],
              answer: "Falls",
              hints: [
                "The law of demand describes an inverse relationship.",
                "Dearer goods are bought in smaller amounts.",
                "Buyers switch to cheaper substitutes.",
              ],
              explanation:
                "By the **law of demand**, a higher price means a *lower* quantity demanded — an inverse relationship, which is why the demand curve slopes downward.",
              skill: "Law of demand",
              difficulty: 1,
              misconception: "Confusing demand with supply — it is supply, not demand, that rises with price.",
            },
            {
              id: "so-econ-q2",
              type: "mcq",
              prompt: "The supply curve slopes upward because, as price rises:",
              choices: [
                "Producers are willing to supply more",
                "Consumers demand more",
                "Costs disappear",
                "The government forces more production",
              ],
              answer: "Producers are willing to supply more",
              hints: [
                "Think about profit motive.",
                "A higher price makes producing extra worthwhile.",
                "It also attracts new firms into the market.",
              ],
              explanation:
                "The **law of supply**: a higher price makes production more profitable, so producers offer more and new firms enter — a direct relationship, giving an upward-sloping curve.",
              skill: "Law of supply",
              difficulty: 2,
              misconception: "Applying demand reasoning (consumers) to the supply curve, which is about producers.",
            },
            {
              id: "so-econ-q3",
              type: "text",
              prompt:
                "The price at which quantity demanded equals quantity supplied is called the market ______ price. (one word)",
              answer: "equilibrium",
              acceptable: ["equilibrium", "equilibrium price", "clearing", "market-clearing"],
              hints: [
                "It is where the demand and supply curves cross.",
                "At this price the market 'clears' — nothing left over.",
                "It starts with 'equi-', meaning equal.",
              ],
              explanation:
                "At the **equilibrium** (market-clearing) price, quantity demanded equals quantity supplied — everyone willing to trade at that price can, with no surplus or shortage.",
              skill: "Equilibrium",
              difficulty: 2,
              misconception: "Thinking equilibrium is where the curves are highest, rather than where they intersect.",
            },
            {
              id: "so-econ-q4",
              type: "mcq",
              prompt: "If the price is set ABOVE the equilibrium price, what happens in the market?",
              choices: [
                "A shortage (excess demand)",
                "A surplus (excess supply)",
                "The market clears perfectly",
                "Demand becomes zero",
              ],
              answer: "A surplus (excess supply)",
              hints: [
                "Above equilibrium, sellers want to sell a lot but buyers want little.",
                "Which side of the market has the excess?",
                "Too high a price leaves goods unsold.",
              ],
              explanation:
                "Above equilibrium, quantity supplied exceeds quantity demanded, leaving unsold goods — a **surplus** (excess supply). Sellers then cut prices, pushing the market back toward equilibrium.",
              skill: "Surplus and shortage",
              difficulty: 2,
              misconception: "Reversing the terms — a shortage happens below equilibrium, not above it.",
            },
            {
              id: "so-econ-q5",
              type: "mcq",
              prompt:
                "A health scare makes people want less sugar at EVERY price. On a demand-supply diagram this is best described as:",
              choices: [
                "A movement along the demand curve",
                "A leftward shift of the demand curve",
                "A movement along the supply curve",
                "A rightward shift of the supply curve",
              ],
              answer: "A leftward shift of the demand curve",
              hints: [
                "The change is caused by tastes, not by sugar's own price.",
                "'At every price' signals the whole curve moves.",
                "Less demanded means the curve moves left.",
              ],
              explanation:
                "Because the cause is a change in *tastes* (not sugar's own price) and it affects demand *at every price*, the whole **demand curve shifts left**. Only a change in the good's own price causes a *movement along* the curve.",
              skill: "Shifts vs movements",
              difficulty: 3,
              misconception: "Calling any change in demand a 'movement'; a determinant other than own-price shifts the entire curve.",
            },
            {
              id: "so-econ-q6",
              type: "mcq",
              prompt: "Below the equilibrium price, competition among buyers for scarce goods will tend to:",
              choices: [
                "Push the price up toward equilibrium",
                "Push the price down further",
                "Have no effect on price",
                "Eliminate supply entirely",
              ],
              answer: "Push the price up toward equilibrium",
              hints: [
                "Below equilibrium there is a shortage.",
                "Buyers compete for too few goods.",
                "That competition bids the price upward.",
              ],
              explanation:
                "Below equilibrium there is a **shortage**, so buyers compete and bid the price **up** toward equilibrium. This self-correcting pressure is the market's 'invisible hand' at work.",
              skill: "Market mechanism",
              difficulty: 3,
              misconception: "Assuming a low price stays low; the resulting shortage actually drives it back up.",
            },
          ],
        },
        {
          id: "the-cold-war",
          title: "The Cold War",
          minutes: 30,
          objectives: [
            "Explain the ideological divide between the superpowers after 1945",
            "Understand why the conflict is called 'cold'",
            "Identify key flashpoints such as Berlin and Cuba",
            "Describe how the Cold War ended",
          ],
          sections: [
            {
              kind: "concept",
              title: "Two Superpowers, Two Ideologies",
              body:
                "After the Second World War ended in 1945, the wartime allies split into two hostile camps. On one side stood the **United States**, championing **capitalism** and liberal democracy; on the other, the **Soviet Union (USSR)**, championing **communism** and one-party rule. Each believed its system should shape the world, and each feared the other.\n\nThis rivalry, lasting roughly **1945 to 1991**, became known as the **Cold War**. Europe was divided by what Churchill in 1946 called an **'Iron Curtain'** — the line between the Soviet-controlled east and the democratic west.\n\nThe two sides built rival alliances: **NATO** (the West, 1949) and the **Warsaw Pact** (the Soviet bloc, 1955), turning a rivalry of ideas into two armed blocs facing each other across a divided continent.",
            },
            {
              kind: "concept",
              title: "Why 'Cold'?",
              body:
                "It is called the Cold War because the two superpowers **never fought each other directly** in open, large-scale war. A direct clash was too dangerous: both sides possessed **nuclear weapons**, and an all-out war risked destroying both — a standoff later called **Mutually Assured Destruction (MAD)**.\n\nInstead, the conflict was fought through other means: an **arms race** and **space race**, **espionage**, propaganda, economic pressure, and **proxy wars** in which the superpowers backed opposite sides in *other* countries' conflicts — as in **Korea** and **Vietnam**.\n\nSo 'cold' does not mean quiet: millions died in proxy conflicts. It means the two principals avoided firing directly on each other, held back by the terror of nuclear annihilation.",
            },
            {
              kind: "example",
              title: "Flashpoints: Berlin and Cuba",
              body:
                "Two crises show how close the world came to catastrophe. **Berlin**, deep inside Soviet-controlled East Germany, was itself split west and east. In 1961 the Soviets built the **Berlin Wall** to stop East Germans fleeing to the free West — it became the physical symbol of the whole Cold War.\n\nThe most dangerous moment was the **Cuban Missile Crisis of 1962**. The USSR began placing nuclear missiles in Cuba, 150 km from the US coast. For thirteen days the world stood on the brink of nuclear war until the Soviets agreed to withdraw the missiles in exchange for US assurances.\n\nThese flashpoints show the pattern: repeated confrontations that flared hot, then were pulled back from the edge because neither side dared start a nuclear war.",
            },
            {
              kind: "tip",
              title: "How It Ended",
              body:
                "The Cold War ended not with a battle but with the **collapse of the Soviet system**. By the 1980s the USSR's economy was failing, and reformist leader **Mikhail Gorbachev** introduced openness (*glasnost*) and restructuring (*perestroika*).\n\nSoviet control over Eastern Europe crumbled, and in **1989 the Berlin Wall fell** — East and West Germans tearing it down together. Communist governments across Eastern Europe collapsed, and in **1991 the Soviet Union itself dissolved** into separate nations.\n\nThe key dates to anchor: **1945** (start), **1961** (Berlin Wall built), **1962** (Cuban Missile Crisis), **1989** (Wall falls), **1991** (USSR dissolves). The United States emerged as the world's sole superpower.",
            },
            {
              kind: "realworld",
              title: "The Cold War's Long Shadow",
              body:
                "The Cold War still shapes today's world. Its **nuclear arsenals** and arms-control treaties remain central to global security. Its **proxy wars** left lasting divisions — a still-divided **Korea**, tensions across the Middle East and Latin America. The competition even drove the **space race**, putting humans on the Moon in 1969.\n\nMany current rivalries — between Russia and NATO, or debates over spheres of influence — are read through a Cold War lens. Understanding this period explains why certain alliances exist, why some borders sit where they do, and why the fear of great-power confrontation never entirely went away. It is recent enough that its consequences are still unfolding in the headlines.",
            },
          ],
          vocabulary: [
            { term: "Cold War", definition: "The rivalry between the US and USSR (c. 1945–1991) fought without direct large-scale war between them." },
            { term: "capitalism", definition: "An economic system based on private ownership and market exchange, championed by the US." },
            { term: "communism", definition: "A system of collective ownership and one-party rule, championed by the USSR." },
            { term: "Iron Curtain", definition: "The ideological and physical divide between the Soviet-controlled east and the democratic west of Europe." },
            { term: "proxy war", definition: "A conflict where rival powers back opposing sides in another country rather than fighting directly." },
            { term: "NATO", definition: "The Western military alliance formed in 1949, opposed by the Soviet Warsaw Pact (1955)." },
          ],
          questions: [
            {
              id: "so-cw-q1",
              type: "mcq",
              prompt: "The Cold War was primarily an ideological struggle between which two systems?",
              choices: [
                "Feudalism and capitalism",
                "Capitalism (USA) and communism (USSR)",
                "Fascism and democracy",
                "Monarchy and republic",
              ],
              answer: "Capitalism (USA) and communism (USSR)",
              hints: [
                "Think about the two superpowers after 1945.",
                "One championed private markets, the other collective ownership.",
                "The USA versus the USSR.",
              ],
              explanation:
                "The Cold War pitted the **capitalist United States** against the **communist Soviet Union** — a clash of economic and political systems, each seeking to shape the postwar world.",
              skill: "Cold War ideology",
              difficulty: 1,
              misconception: "Confusing the Cold War (capitalism vs communism) with WWII (democracy/communism vs fascism).",
            },
            {
              id: "so-cw-q2",
              type: "mcq",
              prompt: "Why is the Cold War described as 'cold'?",
              choices: [
                "It was fought in cold, northern countries",
                "The superpowers never fought each other directly in open war",
                "No one died in it",
                "It happened during an ice age",
              ],
              answer: "The superpowers never fought each other directly in open war",
              hints: [
                "It is about how the two main powers related to each other.",
                "Nuclear weapons made a direct war too dangerous.",
                "They fought through proxies instead.",
              ],
              explanation:
                "It is 'cold' because the US and USSR **never fought each other directly** in large-scale war — the risk of nuclear destruction held them back. The conflict ran through arms races, espionage and proxy wars instead.",
              skill: "Nature of the Cold War",
              difficulty: 2,
              misconception: "Taking 'cold' literally (climate) or assuming it means the conflict was bloodless — proxy wars killed millions.",
            },
            {
              id: "so-cw-q3",
              type: "numeric",
              prompt:
                "In which year was the Berlin Wall built, dividing East and West Berlin?",
              answer: "1961",
              hints: [
                "It was built in the early 1960s.",
                "It came before the Cuban Missile Crisis of 1962.",
                "The year is 196-.",
              ],
              explanation:
                "The **Berlin Wall was built in 1961** to stop East Germans fleeing to the West. It became the enduring physical symbol of the divided Cold War world until it fell in 1989.",
              skill: "Key dates",
              difficulty: 2,
              misconception: "Confusing the year it was built (1961) with the year it fell (1989).",
            },
            {
              id: "so-cw-q4",
              type: "mcq",
              prompt: "The 1962 Cuban Missile Crisis was so dangerous because:",
              choices: [
                "It nearly triggered a direct nuclear war between the superpowers",
                "Cuba invaded the United States",
                "It started the Second World War",
                "It ended the Cold War",
              ],
              answer: "It nearly triggered a direct nuclear war between the superpowers",
              hints: [
                "The USSR was placing nuclear missiles close to the US.",
                "For thirteen days the world was on the brink.",
                "It was the closest the Cold War came to going 'hot'.",
              ],
              explanation:
                "The **Cuban Missile Crisis** brought the US and USSR to the edge of **direct nuclear war** when the Soviets placed missiles in Cuba. It was resolved when the USSR withdrew them — the closest the Cold War came to catastrophe.",
              skill: "Flashpoints",
              difficulty: 2,
              misconception: "Thinking Cuba itself was the aggressor, rather than it being a US–USSR nuclear standoff.",
            },
            {
              id: "so-cw-q5",
              type: "numeric",
              prompt: "In which year did the Berlin Wall fall, signalling the end of the Cold War era?",
              answer: "1989",
              hints: [
                "It fell late in the 1980s.",
                "It came two years before the USSR dissolved in 1991.",
                "The year is 198-.",
              ],
              explanation:
                "The **Berlin Wall fell in 1989**, as Soviet control of Eastern Europe collapsed. The USSR itself dissolved in 1991, ending the Cold War.",
              skill: "Key dates",
              difficulty: 2,
              misconception: "Mixing up 1989 (Wall falls) with 1991 (USSR dissolves) — both matter, in that order.",
            },
            {
              id: "so-cw-q6",
              type: "text",
              prompt:
                "A conflict where rival superpowers back opposing sides in another country, rather than fighting each other directly, is called a ______ war. (one word)",
              answer: "proxy",
              acceptable: ["proxy", "proxy war"],
              hints: [
                "Korea and Vietnam are the classic examples.",
                "The superpowers fight 'by proxy' through others.",
                "It starts with 'prox-'.",
              ],
              explanation:
                "A **proxy** war is one where rival powers support opposite sides in another country's conflict — as in Korea and Vietnam — instead of fighting each other directly, a defining feature of the Cold War.",
              skill: "Proxy wars",
              difficulty: 2,
              misconception: "Thinking the superpowers fought each other in Korea/Vietnam, rather than backing local sides.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — MY WORLD & COMMUNITY · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "my-world-community-primary",
      title: "My World & Community",
      description:
        "Discover your place in the world! Read maps and follow directions, and learn about the community helpers and rules that keep everyone safe.",
      color: "#f97316",
      band: "g3-5",
      lessons: [
        {
          id: "maps-and-directions",
          title: "Maps & Directions",
          minutes: 18,
          objectives: [
            "Understand that a map is a view from above",
            "Name the four main compass directions",
            "Use a map key to read symbols",
            "Give simple directions from one place to another",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is a Map?",
              body:
                "A **map** is a drawing of a place seen **from above**, like a bird flying overhead would see it. It shows where things are and how to get from one place to another.\n\nMaps make big places small enough to fit on paper or a screen. A map of your school shows the classrooms, the playground and the gates — all drawn from a **bird's-eye view** looking straight down.",
            },
            {
              kind: "concept",
              title: "The Four Directions",
              body:
                "To describe which way to go, we use **compass directions**: **North, South, East and West**. On most maps, **North** is at the **top**, South at the bottom, East to the right, and West to the left.\n\nA fun way to remember the order going clockwise (N, E, S, W) is **'Never Eat Soggy Weetabix'**. A **compass** is a tool that always points North, so travellers never get lost.",
            },
            {
              kind: "example",
              title: "Reading a Map Key",
              body:
                "Maps use small pictures called **symbols** to show things — a little tree for a park, a blue line for a river, a cross for a hospital. A **map key** (or legend) is the box that explains what each symbol means.\n\nSo if the key shows that a blue line means 'river', you know every blue line on the map is water. Always check the key first — it unlocks the whole map.",
            },
            {
              kind: "tip",
              title: "Giving Good Directions",
              body:
                "To help someone find their way, give clear **directions** step by step. Use direction words like 'go **North**', 'turn **left**', 'go **straight** past the shop', and 'it is **next to** the school'.\n\nGood directions go in order and use landmarks — things easy to spot, like a big tree or a bridge. One step at a time keeps the person from getting lost.",
            },
            {
              kind: "realworld",
              title: "Maps Help Us Every Day",
              body:
                "People use maps all the time — to find a new place, to plan a journey, or to explore a park. The map app on a phone is just a very clever map that even talks to you!\n\nSailors, pilots, hikers and delivery drivers all depend on maps and directions. Learning to read a map means you can find your way anywhere in the world.",
            },
          ],
          vocabulary: [
            { term: "map", definition: "A drawing of a place seen from above." },
            { term: "compass directions", definition: "North, South, East and West — the four main ways to point." },
            { term: "symbol", definition: "A small picture on a map that stands for a real thing." },
            { term: "map key", definition: "The box that explains what the map's symbols mean." },
          ],
          questions: [
            {
              id: "so-p35-map-q1",
              type: "mcq",
              prompt: "A map shows a place from which view?",
              choices: ["From the side", "From above (bird's-eye view)", "From underground", "From inside a room"],
              answer: "From above (bird's-eye view)",
              hints: ["Imagine a bird flying overhead.", "You look straight down.", "It is the view from the sky."],
              explanation: "A **map** shows a place **from above**, like a bird looking straight down — this is called a bird's-eye view.",
              skill: "Understanding maps",
              difficulty: 1,
              misconception: "Thinking a map shows a place from the side like a photo.",
            },
            {
              id: "so-p35-map-q2",
              type: "text",
              prompt: "On most maps, which direction is at the TOP? (one word)",
              answer: "North",
              acceptable: ["north", "North", "n"],
              hints: ["It is one of the four compass directions.", "'Never Eat Soggy Weetabix' starts with it.", "A compass needle points this way."],
              explanation: "On most maps, **North** is at the top. From there, South is at the bottom, East is right, and West is left.",
              skill: "Compass directions",
              difficulty: 1,
              misconception: "Thinking East or 'up' has a different name at the top of a map.",
            },
            {
              id: "so-p35-map-q3",
              type: "text",
              prompt: "What do we call the box on a map that explains what the symbols mean? (two words: map k__)",
              answer: "map key",
              acceptable: ["map key", "key", "legend", "the key"],
              hints: ["It 'unlocks' the map.", "It tells you what each little picture means.", "It is also called a legend."],
              explanation: "The **map key** (or legend) explains what each symbol means. Always check it first so you can read the whole map.",
              skill: "Using a map key",
              difficulty: 2,
              misconception: "Ignoring the key and guessing what symbols mean.",
            },
            {
              id: "so-p35-map-q4",
              type: "mcq",
              prompt: "Going clockwise from North, which direction comes next?",
              choices: ["West", "South", "East", "North again"],
              answer: "East",
              hints: ["Remember 'Never Eat Soggy Weetabix'.", "N, then E…", "It is to the right on a map."],
              explanation: "Going clockwise the order is **North, East, South, West** — so after North comes **East**. ('Never Eat Soggy Weetabix' helps you remember!)",
              skill: "Compass directions",
              difficulty: 2,
              misconception: "Going anticlockwise (North to West) instead of clockwise.",
            },
            {
              id: "so-p35-map-q5",
              type: "mcq",
              prompt: "On a map, a small tree picture that stands for a park is an example of a:",
              choices: ["Symbol", "Sentence", "Number", "Compass"],
              answer: "Symbol",
              hints: ["It is a small picture standing for a real thing.", "The key explains these.", "It represents something bigger."],
              explanation: "A small picture like a tree standing for a park is a **symbol**. The map key tells you what each symbol means.",
              skill: "Map symbols",
              difficulty: 1,
              misconception: "Confusing a symbol (a picture) with the key (the explanation box).",
            },
          ],
        },
        {
          id: "community-and-rules",
          title: "Community & Rules",
          minutes: 18,
          objectives: [
            "Explain what a community is",
            "Name community helpers and what they do",
            "Understand why rules and laws matter",
            "Describe how to be a good citizen",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is a Community?",
              body:
                "A **community** is a group of people who live or work in the same place and help one another. Your **neighbourhood**, your **school**, and your **town** are all communities.\n\nIn a community, people **share** spaces like parks and roads, and they rely on each other. When people work together and are kind, the whole community becomes a better place to live.",
            },
            {
              kind: "concept",
              title: "Community Helpers",
              body:
                "**Community helpers** are people whose jobs keep everyone safe, healthy and happy. **Doctors** and **nurses** help us when we are ill. **Teachers** help us learn. **Firefighters** put out fires, and **police officers** keep us safe.\n\nOther helpers include **farmers** who grow food, **shopkeepers**, **bus drivers** and **rubbish collectors**. Every helper does an important job, and together they keep the community running.",
            },
            {
              kind: "example",
              title: "Why We Have Rules",
              body:
                "**Rules** are instructions that tell us how to behave so everyone is safe and treated fairly. At school, 'walk in the corridor' is a rule that stops people bumping and getting hurt.\n\nBigger rules made by the government are called **laws** — like 'cars must stop at a red light'. Imagine if no one stopped at red lights! Rules and laws keep us all safe and let us live together peacefully.",
            },
            {
              kind: "tip",
              title: "Being a Good Citizen",
              body:
                "A **citizen** is a member of a community or country. A **good citizen** follows the rules, is kind and helpful, and looks after shared spaces.\n\nSimple things count: putting litter in the bin, helping someone who is stuck, taking turns, and being honest. When everyone tries to be a good citizen, the community is happier and fairer for all.",
            },
            {
              kind: "realworld",
              title: "Your Part in the Community",
              body:
                "You are already part of many communities — your family, class and neighbourhood. You can help by being kind, sharing, and caring for the places around you.\n\nAs you grow, you will find more ways to help your community, from volunteering to voting one day. Every person, big or small, can make their community a better place.",
            },
          ],
          vocabulary: [
            { term: "community", definition: "A group of people who live or work in the same place and help each other." },
            { term: "community helper", definition: "Someone whose job keeps people safe, healthy or happy, like a doctor or teacher." },
            { term: "rule", definition: "An instruction for how to behave so everyone is safe and fair." },
            { term: "law", definition: "An important rule made by the government that everyone must follow." },
            { term: "citizen", definition: "A member of a community or country." },
          ],
          questions: [
            {
              id: "so-p35-com-q1",
              type: "mcq",
              prompt: "What is a community?",
              choices: [
                "A single person on their own",
                "A group of people who live or work together and help each other",
                "A type of map",
                "A kind of animal",
              ],
              answer: "A group of people who live or work together and help each other",
              hints: ["Think about your neighbourhood or school.", "It is about people together.", "They share spaces and help one another."],
              explanation: "A **community** is a group of people who live or work in the same place and help each other — like your neighbourhood, school or town.",
              skill: "Understanding community",
              difficulty: 1,
              misconception: "Thinking a community is just one person or a place with no people.",
            },
            {
              id: "so-p35-com-q2",
              type: "mcq",
              prompt: "Which of these is a community helper who keeps us safe from fires?",
              choices: ["Firefighter", "Farmer", "Painter", "Singer"],
              answer: "Firefighter",
              hints: ["Their job is about fires.", "They wear special safety gear.", "They put fires out."],
              explanation: "A **firefighter** is a community helper who puts out fires and keeps us safe. Different helpers do different important jobs.",
              skill: "Community helpers",
              difficulty: 1,
              misconception: "Not matching the helper to the correct job.",
            },
            {
              id: "so-p35-com-q3",
              type: "mcq",
              prompt: "Why do we have a rule like 'cars must stop at a red light'?",
              choices: [
                "To make journeys slower for fun",
                "To keep everyone safe",
                "To use up electricity",
                "There is no reason",
              ],
              answer: "To keep everyone safe",
              hints: ["Imagine if no one stopped.", "Rules protect people.", "Red lights stop crashes."],
              explanation: "The rule 'stop at a red light' keeps everyone **safe** by stopping crashes. Rules and laws help us live together without harm.",
              skill: "Why rules matter",
              difficulty: 2,
              misconception: "Thinking rules exist just to be annoying, not to keep people safe.",
            },
            {
              id: "so-p35-com-q4",
              type: "text",
              prompt: "An important rule made by the government that everyone must follow is called a ______. (one word)",
              answer: "law",
              acceptable: ["law", "a law", "laws"],
              hints: ["It is a big, official kind of rule.", "The government makes them.", "It starts with 'l'."],
              explanation: "A **law** is an important rule made by the government that everyone must follow, like stopping at red lights. Laws keep the whole country safe and fair.",
              skill: "Rules and laws",
              difficulty: 2,
              misconception: "Confusing a small school rule with a law made by the government.",
            },
            {
              id: "so-p35-com-q5",
              type: "mcq",
              prompt: "Which action shows you are being a GOOD citizen?",
              choices: [
                "Dropping litter on the ground",
                "Putting litter in the bin and helping others",
                "Pushing in the queue",
                "Being unkind to a neighbour",
              ],
              answer: "Putting litter in the bin and helping others",
              hints: ["A good citizen is kind and helpful.", "They look after shared spaces.", "Which choice helps the community?"],
              explanation: "**Putting litter in the bin and helping others** shows good citizenship — following rules, being kind, and caring for shared spaces makes the community better for everyone.",
              skill: "Being a good citizen",
              difficulty: 2,
              misconception: "Thinking being a good citizen is only about big actions, not everyday kindness.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — ME & MY WORLD · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "me-and-my-world-primary",
      title: "Me & My World",
      description:
        "Learn about yourself and the world close to you! Find out about families, the people who help us, and how day turns to night and season to season.",
      color: "#fbbf24",
      band: "g1-2",
      lessons: [
        {
          id: "my-family-and-helpers",
          title: "My Family & Helpers",
          minutes: 12,
          objectives: [
            "Say what a family is",
            "Name different people in a family",
            "Know some people who help us",
            "Understand how we care for each other",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is a Family?",
              body:
                "A **family** is a group of people who love and care for each other. Families come in many shapes and sizes — some are big and some are small, and that is perfectly fine.\n\nA family might have a **mother**, **father**, **brothers**, **sisters**, **grandparents**, aunts, uncles and cousins. Some children live with one parent, or with grandparents, or with people who adopted them. Every family is special.",
            },
            {
              kind: "concept",
              title: "Families Help Each Other",
              body:
                "In a family, people **help** and look after one another. Grown-ups cook food, keep everyone safe, and give hugs. Children can help too — tidying toys, being kind, and saying thank you.\n\nWhen everyone in a family shares jobs and is kind, home is a happy place. Helping each other is what families do best.",
            },
            {
              kind: "example",
              title: "People Who Help Us",
              body:
                "Outside our family, many people help us in our town. A **doctor** helps us feel better when we are sick. A **teacher** helps us learn. A **firefighter** keeps us safe from fires, and a **police officer** helps keep everyone safe.\n\nA **shopkeeper** sells us food, and a **bus driver** takes us places. These helpers all have important jobs that make our lives better.",
            },
            {
              kind: "tip",
              title: "Saying Thank You",
              body:
                "It is kind to say **thank you** to the people who help us — our family and the helpers in our town.\n\nBeing polite, sharing, and taking turns makes everyone feel good. Little kind words like 'please' and 'thank you' show we care about others.",
            },
            {
              kind: "realworld",
              title: "You Belong",
              body:
                "You are part of a **family** and a **community** full of people who care about you. You matter, and you can care for others too.\n\nBy being kind, helpful and thankful, you make your family and your neighbourhood happier places. Everyone, big and small, has a part to play.",
            },
          ],
          vocabulary: [
            { term: "family", definition: "A group of people who love and care for each other." },
            { term: "helper", definition: "A person whose job is to help others, like a doctor or teacher." },
            { term: "grandparents", definition: "The parents of your mother or father." },
            { term: "community", definition: "The people who live near you and share your neighbourhood." },
          ],
          questions: [
            {
              id: "so-p12-fam-q1",
              type: "mcq",
              prompt: "What is a family?",
              choices: [
                "A group of people who love and care for each other",
                "A type of food",
                "A big building",
                "A kind of car",
              ],
              answer: "A group of people who love and care for each other",
              hints: ["Think about the people you live with.", "They look after each other.", "It is about love and care."],
              explanation: "A **family** is a group of people who love and care for each other. Families come in all shapes and sizes.",
              skill: "Understanding family",
              difficulty: 1,
              misconception: "Thinking a family must look exactly one way.",
            },
            {
              id: "so-p12-fam-q2",
              type: "text",
              prompt: "What do we call the parents of your mother or father? (one word)",
              answer: "grandparents",
              acceptable: ["grandparents", "grandparent", "grandma and grandpa", "grandmother and grandfather"],
              hints: ["They are your mum or dad's parents.", "You might call them grandma and grandpa.", "The word starts with 'grand'."],
              explanation: "Your **grandparents** are the parents of your mother or father — often called grandma and grandpa.",
              skill: "Family members",
              difficulty: 2,
              misconception: "Confusing grandparents with aunts and uncles.",
            },
            {
              id: "so-p12-fam-q3",
              type: "mcq",
              prompt: "Which helper would you go to if you felt very sick?",
              choices: ["A doctor", "A bus driver", "A shopkeeper", "A painter"],
              answer: "A doctor",
              hints: ["Think who helps sick people.", "They work in a clinic or hospital.", "They help you feel better."],
              explanation: "A **doctor** helps us feel better when we are sick. Different helpers do different important jobs.",
              skill: "Community helpers",
              difficulty: 1,
              misconception: "Not matching the helper to the right kind of help.",
            },
            {
              id: "so-p12-fam-q4",
              type: "mcq",
              prompt: "How can a child help at home?",
              choices: ["By tidying toys and being kind", "By making a big mess", "By never helping", "By hiding"],
              answer: "By tidying toys and being kind",
              hints: ["Think of a helpful, kind action.", "Families share jobs.", "Which choice makes home happier?"],
              explanation: "Children can help at home by **tidying toys and being kind**. When everyone shares jobs, home is a happier place.",
              skill: "Helping at home",
              difficulty: 1,
              misconception: "Thinking only grown-ups can help, not children.",
            },
            {
              id: "so-p12-fam-q5",
              type: "text",
              prompt: "What are two polite words we say to show we care and are thankful? Type one of them.",
              answer: "thank you",
              acceptable: ["thank you", "please", "thankyou", "thanks"],
              hints: ["We say it when someone helps us.", "'Please' and '____ ____'.", "It shows we are grateful."],
              explanation: "Saying **thank you** (and please) shows we are polite and thankful to the people who help us.",
              skill: "Being kind",
              difficulty: 1,
              misconception: "Forgetting that kind words matter as much as kind actions.",
            },
          ],
        },
        {
          id: "day-night-seasons",
          title: "Day, Night & Seasons",
          minutes: 12,
          objectives: [
            "Know what we see in the sky by day and by night",
            "Understand that day and night take turns",
            "Name the seasons of the year",
            "Match clothes and weather to the seasons",
          ],
          sections: [
            {
              kind: "concept",
              title: "Day and Night",
              body:
                "In the **daytime** the **Sun** is up and it is light outside. We can see clearly, and most people are awake, playing and working.\n\nAt **night** it is dark. We often see the **Moon** and twinkling **stars** in the sky. Night is when most people sleep and rest. Day and night take **turns**, one after the other, all the time.",
            },
            {
              kind: "concept",
              title: "Why We Have Day and Night",
              body:
                "The **Sun** gives us light in the day. As the Earth slowly turns, our part of the world faces the Sun (daytime) and then turns away from it (night-time).\n\nSo day and night happen because the Earth is always gently spinning. When it is day for us, it is night for people on the other side of the world!",
            },
            {
              kind: "example",
              title: "The Four Seasons",
              body:
                "A year has **seasons** that change the weather. In many places there are four: **spring** (plants grow), **summer** (hot and sunny), **autumn** (leaves fall), and **winter** (cold, sometimes snow).\n\nIn some places, like parts of India, the seasons are more like **summer**, the **rainy season** (monsoon), and **winter**. Seasons come back around every year in the same order.",
            },
            {
              kind: "tip",
              title: "Dressing for the Weather",
              body:
                "We choose our clothes to match the **season** and weather. In **summer** we wear light clothes and sun hats to stay cool. In **winter** we wear warm coats, hats and gloves to stay cosy.\n\nWhen it rains, we use an umbrella and boots. Looking at the weather helps us pick the right clothes each day.",
            },
            {
              kind: "realworld",
              title: "Time and Nature",
              body:
                "Day, night and the seasons help us understand **time**. We wake in the day, sleep at night, and know a year has passed when the seasons come all the way around.\n\nAnimals and plants follow the seasons too — some flowers bloom in spring, and some animals sleep through winter. Nature has its own gentle clock!",
            },
          ],
          vocabulary: [
            { term: "day", definition: "The light time when the Sun is up." },
            { term: "night", definition: "The dark time when we see the Moon and stars." },
            { term: "season", definition: "A time of year with its own weather, like summer or winter." },
            { term: "Sun", definition: "The bright star that gives us light and warmth in the day." },
          ],
          questions: [
            {
              id: "so-p12-dns-q1",
              type: "text",
              prompt: "What do we see in the sky that gives us light in the DAYTIME? (one word)",
              answer: "sun",
              acceptable: ["sun", "the sun"],
              hints: ["It is big and bright.", "It makes the sky light and warm.", "It starts with 's'."],
              explanation: "The **Sun** gives us light in the daytime, making the sky bright and warm.",
              skill: "Day and night",
              difficulty: 1,
              misconception: "Confusing the Sun (day) with the Moon (night).",
            },
            {
              id: "so-p12-dns-q2",
              type: "mcq",
              prompt: "What do we often see in the sky at NIGHT?",
              choices: ["The Sun", "The Moon and stars", "Rainbows only", "Nothing ever"],
              answer: "The Moon and stars",
              hints: ["It is dark at night.", "One is round and glows; the others twinkle.", "Think what you see when you look up at bedtime."],
              explanation: "At night we often see the **Moon and stars** in the dark sky. The Sun has gone down.",
              skill: "Day and night",
              difficulty: 1,
              misconception: "Thinking the Sun is out at night.",
            },
            {
              id: "so-p12-dns-q3",
              type: "numeric",
              prompt: "Many places have how many seasons: spring, summer, autumn and winter?",
              answer: "4",
              hints: ["Count them: spring, summer…", "…autumn, winter.", "It is more than 3."],
              explanation: "There are **4** seasons in many places: spring, summer, autumn and winter. They come back around every year.",
              skill: "The seasons",
              difficulty: 2,
              misconception: "Miscounting the seasons.",
            },
            {
              id: "so-p12-dns-q4",
              type: "mcq",
              prompt: "Which clothes are best for a hot, sunny SUMMER day?",
              choices: ["Light clothes and a sun hat", "A thick winter coat and gloves", "A raincoat and boots", "A snow suit"],
              answer: "Light clothes and a sun hat",
              hints: ["Summer is hot and sunny.", "You want to stay cool.", "Which clothes keep you cool, not warm?"],
              explanation: "On a hot summer day we wear **light clothes and a sun hat** to stay cool. We match our clothes to the season.",
              skill: "Seasons and weather",
              difficulty: 2,
              misconception: "Choosing warm winter clothes for hot weather.",
            },
            {
              id: "so-p12-dns-q5",
              type: "mcq",
              prompt: "Why do we have day and night?",
              choices: [
                "The Earth slowly turns, facing the Sun then away from it",
                "The Sun switches off",
                "Someone turns off the lights",
                "The Moon eats the Sun",
              ],
              answer: "The Earth slowly turns, facing the Sun then away from it",
              hints: ["The Earth is always gently spinning.", "One side faces the Sun, the other faces away.", "The Sun does not really switch off."],
              explanation: "We have day and night because the **Earth slowly turns** — our side faces the Sun (day), then turns away (night).",
              skill: "Why day and night happen",
              difficulty: 3,
              misconception: "Thinking the Sun switches off, rather than the Earth turning.",
            },
          ],
        },
      ],
    },
  ],
};
