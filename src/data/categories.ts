import { categorySchema } from "@/types/catalog";
export const categories = categorySchema.array().parse([
  {
    id: "watts",
    slug: "alan-watts-philosophy",
    name: "Alan Watts & Philosophy",
    description:
      "Explore reversed effort, insecurity, identity, Daoist responsiveness and Zen through Alan Watts’s books and original thought experiments.",
  },
  {
    id: "mathematics",
    slug: "mathematics-and-numerical-methods",
    name: "Mathematics & Numerical Methods",
    description:
      "Explore derivatives, numerical integration, approximation and equation solving.",
  },
  {
    id: "music",
    slug: "music-and-acoustics",
    name: "Music & Acoustics",
    description:
      "Compare pitch, physical frequency, tuning ratios and the timing of musical patterns.",
  },
  {
    id: "energy",
    slug: "energy-and-electricity",
    name: "Energy & Electricity",
    description:
      "Explore electricity demand, generation, storage, financing and engineering trade-offs.",
  },
  {
    id: "demography",
    slug: "demography-and-population",
    name: "Demography & Population",
    description:
      "Compare cohort sizes, age structure, migration and how rates depend on who is counted.",
  },
  {
    id: "chemistry",
    slug: "chemistry-and-materials",
    name: "Chemistry & Materials",
    description:
      "Explore molecular concentrations, reaction rates, solutions and chemical equilibrium.",
  },
  {
    id: "astronomy",
    slug: "astronomy-and-space",
    name: "Astronomy & Space",
    description:
      "Infer orbital periods, planet sizes and distances from simple physical measurements.",
  },
  {
    id: "earth",
    slug: "earth-and-water-science",
    name: "Earth & Water Science",
    description:
      "Trace rain, water storage, atmospheric differences and energy across natural systems.",
  },
  {
    id: "linguistics",
    slug: "linguistics-and-language",
    name: "Linguistics & Language",
    description:
      "Explore text, vocabulary, language probabilities and the cost of transforming a sequence.",
  },
  {
    id: "creativity",
    slug: "creativity-and-problem-solving",
    name: "Creativity & Problem Solving",
    description:
      "Reframe a problem, repurpose a tool and explore alternatives beyond a familiar solution.",
  },
  {
    id: "collective",
    slug: "collective-decisions",
    name: "Collective Decisions",
    description:
      "Explore shared beliefs, voting power, coalition value and rules for making decisions together.",
  },
  {
    id: "causality",
    slug: "causality-and-research",
    name: "Causality & Research",
    description:
      "Separate association from intervention, examine assumptions and make better use of evidence.",
  },
  {
    id: "evolution",
    slug: "evolution-and-genetics",
    name: "Evolution & Genetics",
    description:
      "Explore inheritance, selection, chance and competition in changing populations.",
  },
  {
    id: "physics",
    slug: "physics-and-engineering",
    name: "Physics & Engineering",
    description:
      "Discover how energy, motion, feedback and constraints shape the systems we build.",
  },
  {
    id: "philosophy",
    slug: "philosophy-and-ethics",
    name: "Philosophy & Ethics",
    description:
      "Play with thought experiments about agency, knowledge, identity, justice, and what makes a life go well.",
  },
  {
    id: "finance",
    slug: "personal-finance-and-investing",
    name: "Finance & Investing",
    description:
      "Returns, cash flows, debt, investor behaviour, and the tradeoffs behind building wealth.",
  },
  {
    id: "algorithms",
    slug: "algorithms-and-society",
    name: "Algorithms & Society",
    description:
      "Matching, privacy, fairness, and the feedback created when algorithms shape people's choices.",
  },
  {
    id: "perception",
    slug: "perception-and-design",
    name: "Perception & Design",
    description:
      "Attention, pointing and choice: how small design decisions affect the tasks we perform.",
  },
  {
    id: "risk",
    slug: "risk-and-uncertainty",
    name: "Risk & Uncertainty",
    description:
      "Thinking clearly about what we cannot know, and what we stand to lose.",
  },
  {
    id: "decisions",
    slug: "decision-making",
    name: "Decision Making",
    description:
      "Better choices in an uncertain world. Trade-offs, judgment, and the cost of being wrong.",
  },
  {
    id: "probability",
    slug: "probability",
    name: "Probability",
    description:
      "The surprising patterns behind chance, variation, and repeated experiments.",
  },
  {
    id: "markets",
    slug: "markets-and-economics",
    name: "Markets & Economics",
    description:
      "How value, incentives, and exchange shape the systems we live in.",
  },
  {
    id: "complexity",
    slug: "complex-systems",
    name: "Complex Systems",
    description:
      "When many simple interactions create something larger, stranger, and harder to predict.",
  },
  {
    id: "behavior",
    slug: "behavioral-psychology",
    name: "Behavioral Psychology",
    description:
      "The shortcuts and blind spots that shape how we see the world.",
  },
  {
    id: "games",
    slug: "game-theory",
    name: "Game Theory",
    description:
      "What happens when the best choice depends on what everyone else does.",
  },
  {
    id: "information",
    slug: "information-and-signals",
    name: "Information & Signals",
    description:
      "How clues, uncertainty and communication shape what we can know.",
  },
  {
    id: "operations",
    slug: "operations-and-systems",
    name: "Operations & Systems",
    description: "Queues, bottlenecks and feedback in the systems we build.",
  },
  {
    id: "ecology",
    slug: "ecology-and-growth",
    name: "Ecology & Growth",
    description: "Population, resources and interaction in living systems.",
  },
  {
    id: "social",
    slug: "social-dynamics",
    name: "Social Dynamics",
    description: "How many individual choices add up to group patterns.",
  },
  {
    id: "learning",
    slug: "learning-and-memory",
    name: "Learning & Memory",
    description:
      "How experience, repetition and evidence change what we remember and do.",
  },
]);
