import type { SubjectSyllabus } from "@/lib/syllabus";

/** Physical & Health Education scope & sequence per board (research §4.7). Movement
 *  skills → fitness & training → health/nutrition → sport science, deepening by band.
 *  IB = PYP PSPE / MYP PHE criteria A–D / DP SEHS; IGCSE = Cambridge Primary → Lower
 *  Secondary → 0413 → 9396; CBSE = NCERT HPE / NCF "PE & Well-being"; ICSE/ISC = CISCE. */
export const pheSyllabus: SubjectSyllabus = {
  subject: "phe",
  name: "Physical & Health Education",
  icon: "⚽",
  map: {
    cbse: {
      "g1-2": ["Fundamental motor & movement skills", "Active play & simple games", "Personal hygiene & cleanliness", "Healthy food habits", "Safety & body awareness"],
      "g3-5": ["Locomotor & manipulative skills", "Minor & lead-up games", "Simple yoga asanas & breathing", "Physical fitness activities", "Nutrition, health & hygiene", "Safety & basic first aid"],
      "g6-8": ["Games & sports skills, athletics & gymnastics", "Yoga & pranayama", "Physical fitness & wellness", "Food, nutrition & balanced diet", "Growth, development & adolescence", "Safety, first aid & social health"],
      "g9-10": ["Physical education & its importance", "Physical fitness, wellness & lifestyle", "Games & sports — skills, rules & tactics", "Athletics & rhythmic activities", "Yoga for healthy living", "Diet, nutrition & adolescent health", "Safety, first aid & common injuries"],
      "g11-12": ["Changing trends & career in physical education", "Olympism value education", "Yoga & lifestyle diseases", "Physical education for children with special needs", "Physical fitness, wellness & test/measurement", "Anatomy, physiology & kinesiology", "Biomechanics in sports", "Psychology & sports", "Sports & nutrition", "Training, doping & sports injuries — Physical Education (048)"],
    },
    icse: {
      "g1-2": ["Fundamental movement & motor skills", "Active play & simple games", "Rhythmic movement & coordination", "Health, hygiene & cleanliness"],
      "g3-5": ["Locomotor & ball-handling skills", "Lead-up & team games", "Gymnastics, dance & athletics", "Fitness activities & yoga", "Nutrition, health & safety"],
      "g6-8": ["Games & sports skills", "Athletics, gymnastics & swimming", "Yoga & physical fitness", "Health, nutrition & hygiene", "First aid & safety education"],
      "g9-10": ["Physical fitness & its components", "Skills, rules & terminology of selected games", "Health, hygiene & balanced diet", "Common sports injuries & first aid", "Yoga & the Olympic movement — ICSE Physical Education"],
      "g11-12": ["Anatomy & physiology in sport", "Physical fitness & training methods", "Sports psychology", "Yoga, first aid & sports injuries", "Sociological aspects & career avenues", "Competition & event management — ISC Physical Education"],
    },
    ib: {
      "g1-2": ["Fundamental movement skills (locomotor & control)", "Body & spatial awareness", "Active play & cooperative games", "Healthy habits & personal hygiene — PYP PSPE 'active living' inquiry"],
      "g3-5": ["Refining locomotor & manipulative skills", "Gymnastics, dance & rhythmic movement", "Invasion & net games — cooperation & fair play", "Water safety & adventure challenges", "Nutrition, wellbeing & identity — PYP PSPE strands"],
      "g6-8": ["Components of fitness & training principles", "Aesthetic & composition movement (gymnastics, dance)", "Team & individual sports — tactics & fair play", "Health education — nutrition & lifestyle — MYP Years 1–3, criteria A–D, key concepts change, communication & relationships"],
      "g9-10": ["Exercise physiology & body systems", "Biomechanics & movement analysis", "Designing & evaluating training programmes", "Leadership, strategy & tactics in performance", "Issues in sport — ethics & doping — MYP Years 4–5, assessed on criteria A–D"],
      "g11-12": ["Anatomy & the musculoskeletal system", "Exercise physiology & energy systems", "Biomechanics of movement", "Skill in sport & motor learning", "Psychology of sport", "Nutrition, training & performance — DP Sports, Exercise & Health Science (HL/SL)"],
    },
    igcse: {
      "g1-2": ["Fundamental movement skills", "Simple games — throwing & catching", "Gymnastics & dance movement", "Active, healthy participation — Cambridge Primary PE (Stages 1–2)"],
      "g3-5": ["Invasion, net & striking games", "Gymnastics, dance & athletics", "Swimming & water safety", "Movement concepts & fair play", "Healthy lifestyles & wellbeing — Cambridge Primary PE (Stages 3–6)"],
      "g6-8": ["Games & sport-specific skills", "Gymnastics, dance & athletics", "Outdoor & adventurous activities", "Fitness & healthy lifestyles", "Evaluating & improving performance — Cambridge Lower Secondary PE (Stages 7–9)"],
      "g9-10": ["Anatomy & physiology", "Health, fitness & training", "Skill acquisition & psychology", "Social, cultural & ethical influences", "Practical performance in selected activities — IGCSE Physical Education (0413)"],
      "g11-12": ["Applied anatomy & physiology", "Exercise physiology & biomechanics", "Acquiring & performing movement skills", "Psychology of sport performance", "Contemporary studies — Olympic movement & ethics — Cambridge AS & A Level PE (9396)"],
    },
  },
};
