import { playbookCollections } from "@/content/effects/guides/playbooks";
import { challengeCollections } from "@/content/effects/guides/challenges";
import { catalogExperiments } from "./expansion";
import { prismRows } from "./prism-expansion";
import { labCollections } from "./atlas-labs";
import { wattsCollections } from "@/content/effects/guides/watts";

export const learningCollections = [
  ...playbookCollections,
  ...challengeCollections,
  ...labCollections,
  ...wattsCollections,
  ...[
    [
      "Follow light and waves",
      "Change motion, media, distance and energy to separate wave mechanisms.",
    ],
    [
      "Build physical intuition",
      "Inspect circuits, flows, collisions and buoyancy through conservation.",
    ],
    [
      "Explore changing ecosystems",
      "Trace colonisation, patch occupancy, food webs and evolutionary incentives.",
    ],
    [
      "Play with efficient computation",
      "Search, sort, encode and distribute keys with visible guarantees.",
    ],
    [
      "Audit an evidence pipeline",
      "Separate who was sampled, what was published and what a summary supports.",
    ],
    [
      "Make randomness precise",
      "Generate events, condition on waiting and compare different random constructions.",
    ],
    [
      "Test a learning routine",
      "Practise recall, representation, spacing and remembering to act.",
    ],
    [
      "Inspect a difficult choice",
      "Reflect on commitments, freedom, comparison, attention and effort.",
    ],
    [
      "Design messages and exchanges",
      "Coordinate, persuade, communicate, trade and eliminate inferior actions.",
    ],
    [
      "Trace market mechanisms",
      "Compare capital, spending, tax burdens, buyer power and money rules.",
    ],
    [
      "Read a financial ledger",
      "Match cash flows, price retained risk and trace liquidity and drawdowns.",
    ],
    [
      "Manage stock, time and experience",
      "Balance shortages, batches, queues, learning and scheduling.",
    ],
    [
      "Watch opinions move through networks",
      "Change bridges, confidence, copying, trust and group mixing.",
    ],
    [
      "Question knowledge and value",
      "Explore reference, skepticism, future people, aggregation and induction.",
    ],
  ].map(([title, description], group) => ({
    title,
    description,
    slugs: prismRows.slice(group * 5, group * 5 + 5).map((row) => row[0]),
  })),
  {
    title: "See context change perception",
    description:
      "Match size, length and brightness, then inspect figure–ground cues.",
    slugs: [
      "flanker-effect",
      "ebbinghaus-illusion",
      "muller-lyer-illusion",
      "simultaneous-contrast",
      "figure-ground",
    ],
  },
  {
    title: "Make memory and plans inspectable",
    description:
      "Separate suggestions, assumptions, knowledge locations and action cues.",
    slugs: [
      "misinformation-effect",
      "false-consensus-effect",
      "fundamental-attribution-error",
      "transactive-memory",
      "implementation-intentions",
    ],
  },
  {
    title: "Look behind statistical summaries",
    description:
      "Compare coverage, power, sequential evidence, resampling and raw plots.",
    slugs: [
      "confidence-intervals",
      "statistical-power",
      "sequential-probability-ratio-test",
      "bootstrap-resampling",
      "anscombes-quartet",
    ],
  },
  {
    title: "Inspect financial tradeoffs",
    description:
      "Trace payments, repayment priorities, bond curvature, payouts and portfolio risk.",
    slugs: [
      "loan-amortization",
      "debt-snowball-avalanche",
      "bond-convexity",
      "dividend-irrelevance",
      "efficient-frontier",
    ],
  },
  {
    title: "Play with information and incentives",
    description: "Bid, infer, design menus and compare the costs of moving.",
    slugs: [
      "dutch-auction",
      "all-pay-auction",
      "common-knowledge",
      "screening-contracts",
      "tiebout-sorting",
    ],
  },
  {
    title: "Perturb a natural system",
    description:
      "Explore conservation, limiting resources, feedback, locking and ecological stability.",
    slugs: [
      "le-chatelier-principle",
      "law-of-the-minimum",
      "ice-albedo-feedback",
      "synchronization",
      "paradox-of-enrichment",
    ],
  },
  {
    title: "Trace the algorithm’s decisions",
    description:
      "Inspect weighted routes, heuristics, caches, objective families and district maps.",
    slugs: [
      "dijkstras-algorithm",
      "a-star-search",
      "beladys-anomaly",
      "no-free-lunch",
      "gerrymandering",
    ],
  },
  {
    title: "Question what the result establishes",
    description:
      "Explore ties, experience, epistemic luck, understanding and population ethics.",
    slugs: [
      "buridans-ass",
      "marys-room",
      "gettier-problem",
      "chinese-room",
      "repugnant-conclusion",
    ],
  },
  {
    title: "Explore Zajonc beyond familiarity",
    description:
      "Distinguish exposure, affective context, recognition and dominant responses.",
    slugs: [
      "mere-exposure-effect",
      "social-facilitation",
      "affective-priming",
      "liking-and-recognition",
      "affect-heuristic",
    ],
  },
  {
    title: "Make private information visible",
    description:
      "Explore hidden preferences, apparent agreement and independent judgment.",
    slugs: [
      "pluralistic-ignorance",
      "abilene-paradox",
      "information-cascade",
      "condorcet-jury-theorem",
      "strategic-voting",
    ],
  },
  {
    title: "Try another representation",
    description:
      "Repurpose objects, question a routine and inspect perceptual organisation.",
    slugs: [
      "einstellung-effect",
      "functional-fixedness",
      "gestalt-closure",
      "gestalt-proximity",
      "webers-law",
    ],
  },
  {
    title: "Design cooperation rules",
    description:
      "Compare coalition credit, pivotal power, commitment and incentive-compatible payments.",
    slugs: [
      "shapley-value",
      "banzhaf-power-index",
      "credible-commitment",
      "moral-hazard",
      "vcg-public-project",
    ],
  },
  {
    title: "Inspect economic tradeoffs",
    description: "Follow resource use, external costs and uneven productivity.",
    slugs: [
      "comparative-advantage",
      "pigouvian-tax",
      "coase-bargaining",
      "hotelling-rule",
      "baumol-cost-disease",
    ],
  },
  {
    title: "Trace a changing information system",
    description:
      "Explore state dependence, rank flow, network growth and error correction.",
    slugs: [
      "parrondos-paradox",
      "pagerank",
      "preferential-attachment",
      "condorcet-jury-theorem",
      "hamming-code",
    ],
  },
  {
    title: "Choose when to switch or commit",
    description:
      "Compare diminishing returns, regret, flexibility, curvature and search.",
    slugs: [
      "marginal-value-theorem",
      "minimax-regret",
      "real-options",
      "jensens-inequality",
      "simulated-annealing",
    ],
  },
  {
    title: "Ask what caused the change",
    description: "Separate selection, thresholds, trends and discovery errors.",
    slugs: [
      "confounding",
      "instrumental-variables",
      "regression-discontinuity",
      "difference-in-differences",
      "false-discovery-rate",
    ],
  },
  {
    title: "Follow a changing population",
    description: "Distinguish reproduction, sampling, pairing and competition.",
    slugs: [
      "natural-selection",
      "genetic-drift",
      "hardy-weinberg",
      "mutation-selection-balance",
      "competitive-exclusion",
    ],
  },
  {
    title: "Inspect strategic incentives",
    description:
      "Try auction rules, ballots, credentials, investment and bargaining.",
    slugs: [
      "revenue-equivalence",
      "strategic-voting",
      "costly-signaling",
      "hold-up-problem",
      "alternating-offer-bargaining",
    ],
  },
  {
    title: "Build within physical constraints",
    description: "Investigate oscillation, control, timing, motion and energy.",
    slugs: [
      "resonance",
      "feedback-delay",
      "critical-path",
      "brachistochrone",
      "carnot-limit",
    ],
  },
  {
    title: "Read a noisy result",
    description:
      "Examine averages, sample sizes, measurement, retrieval and forecasts.",
    slugs: [
      "central-limit-theorem",
      "law-of-small-numbers",
      "regression-dilution",
      "precision-recall",
      "brier-score",
    ],
  },
  {
    title: "Practise learning deliberately",
    description:
      "Mix problems, produce answers, manage demands and explore generalisation.",
    slugs: [
      "interleaving",
      "generation-effect",
      "cognitive-load",
      "satisficing",
      "peak-shift",
    ],
  },
  {
    title: "Choose a fair rule",
    description:
      "Compare outcomes, duties, opportunities, and the position you might occupy.",
    slugs: [
      "veil-of-ignorance",
      "utilitarianism",
      "categorical-imperative",
      "capability-approach",
      "trolley-problem",
    ],
  },
  {
    title: "Question what you know",
    description:
      "Test explanations, inspect who is heard, and explore identity and vague boundaries.",
    slugs: [
      "occams-razor",
      "falsifiability",
      "epistemic-injustice",
      "ship-of-theseus",
      "sorites-paradox",
    ],
  },
  {
    title: "Examine the good life",
    description:
      "Separate choice from luck, pleasant experience from reality, and novelty from durable value.",
    slugs: [
      "dichotomy-of-control",
      "moral-luck",
      "hedonic-adaptation",
      "experience-machine",
      "zenos-paradox",
    ],
  },
  {
    title: "Follow the money",
    description:
      "Separate growth, costs, purchasing power, and the order in which withdrawals happen.",
    slugs: [
      "compound-growth",
      "volatility-drag",
      "fee-drag",
      "real-return",
      "sequence-of-returns",
      "dollar-cost-averaging",
    ],
  },
  {
    title: "Run the finance desk",
    description:
      "Price cash flows, manage exposure, and inspect financing before a difficult market round.",
    slugs: [
      "discounted-cash-flow",
      "bond-duration",
      "portfolio-rebalancing",
      "margin-calls",
      "minsky-financing",
    ],
  },
  {
    title: "Build and judge",
    description:
      "Combine useful skills, distribute reusable work, and test the stories shaping your decisions.",
    slugs: [
      "permissionless-leverage",
      "specific-knowledge",
      "circle-of-competence",
      "disposition-effect",
      "house-money-effect",
    ],
  },
  {
    title: "Play the strategic tradeoff",
    description:
      "Match partners, allocate a budget, and compare the costs of waiting and competing.",
    slugs: [
      "stable-matching",
      "battle-of-the-sexes",
      "colonel-blotto",
      "war-of-attrition",
      "cournot-competition",
      "stackelberg-competition",
      "bertrand-competition",
    ],
  },
  {
    title: "Question the algorithm",
    description:
      "Investigate fairness, privacy, and feedback before calling a system smart or efficient.",
    slugs: [
      "algorithmic-fairness",
      "differential-privacy",
      "performative-prediction",
      "price-of-anarchy",
      "complex-contagion",
    ],
  },
  {
    title: "Notice what attention misses",
    description:
      "Count, compare, and rate your own experience without turning a game into a diagnosis.",
    slugs: [
      "inattentional-blindness",
      "change-blindness",
      "mere-exposure-effect",
    ],
  },
  {
    title: "Play the surprising odds",
    description: "Race patterns, compare dice and trace the shape of chance.",
    slugs: [
      "penneys-game",
      "nontransitive-dice",
      "st-petersburg-paradox",
      "galton-board",
      "polya-urn",
    ],
  },
  {
    title: "Check the tempting answer",
    description:
      "Test rules and separate first impressions from relevant evidence.",
    slugs: [
      "wason-selection",
      "cognitive-reflection",
      "recognition-heuristic",
      "affect-heuristic",
      "scope-insensitivity",
    ],
  },
  {
    title: "Learn by trying",
    description: "Explore memory, retrieval, attachment and perceived control.",
    slugs: [
      "serial-position-effect",
      "testing-effect",
      "ikea-effect",
      "barnum-effect",
      "illusion-of-control",
    ],
  },
  {
    title: "Think a move ahead",
    description: "Inspect incentives, predictions and strategic positions.",
    slugs: [
      "nim",
      "dollar-auction",
      "travelers-dilemma",
      "newcomb-problem",
      "hawk-dove",
    ],
  },
  {
    title: "Connect the moving parts",
    description:
      "Build routes, spread a concentration and compare resilient arrangements.",
    slugs: [
      "percolation",
      "small-world-shortcuts",
      "diffusion",
      "series-parallel-reliability",
      "hysteresis",
    ],
  },
  {
    title: "Read a changing result",
    description:
      "Investigate collective choices, unequal shares, feedback and evidence.",
    slugs: [
      "condorcet-cycle",
      "alabama-paradox",
      "gini-coefficient",
      "cobweb-model",
      "bayesian-updating",
    ],
  },
  {
    title: "Notice the hidden nudge",
    description:
      "Explore attention, first impressions and the way choices are presented.",
    slugs: [
      "stroop-effect",
      "fitts-law",
      "hicks-law",
      "halo-effect",
      "default-effect",
    ],
  },
  {
    title: "Check your judgment",
    description:
      "Test stories, headlines, budgets and confidence with short decision games.",
    slugs: [
      "conjunction-fallacy",
      "availability-heuristic",
      "mental-accounting",
      "zero-risk-bias",
      "dunning-kruger-effect",
    ],
  },
  {
    title: "Look at the whole system",
    description:
      "Separate selection, accumulation and shared errors from the headline result.",
    slugs: [
      "berksons-paradox",
      "friendship-paradox",
      "wisdom-of-crowds",
      "random-walk",
      "stocks-and-flows",
    ],
  },
  {
    title: "Choose with other people",
    description:
      "Buy useful information, combine risks and find where other choices affect yours.",
    slugs: [
      "value-of-information",
      "diversification",
      "tragedy-of-the-anticommons",
      "minority-game",
      "rock-paper-scissors",
    ],
  },
  {
    title: "Play with uncertainty",
    description:
      "Search, experiment, collect, and test your intuition about chance.",
    slugs: [
      "secretary-problem",
      "multi-armed-bandit",
      "coupon-collector",
      "gamblers-fallacy",
      "inspection-paradox",
    ],
  },
  {
    title: "Decode a message",
    description:
      "Guess digits, detect signals, and see what noise does to information.",
    slugs: [
      "benfords-law",
      "signal-detection",
      "shannon-entropy",
      "noisy-channel",
      "zipfs-law",
    ],
  },
  {
    title: "Fix the system",
    description:
      "Route traffic, add processors, clear queues and follow supply-chain feedback.",
    slugs: [
      "braess-paradox",
      "amdahls-law",
      "littles-law",
      "bullwhip-effect",
      "jevons-paradox",
    ],
  },
  {
    title: "Watch life grow",
    description:
      "Compare unequal shares, epidemic spread and interacting populations.",
    slugs: [
      "pareto-concentration",
      "sir-epidemic",
      "logistic-growth",
      "predator-prey",
      "allee-effect",
    ],
  },
  {
    title: "Choose with context",
    description:
      "Test how wording, ownership, alternatives and memory shape choices.",
    slugs: [
      "framing-effect",
      "endowment-effect",
      "decoy-effect",
      "peak-end-rule",
      "planning-fallacy",
    ],
  },
  {
    title: "Move with the crowd",
    description:
      "See how thresholds, imitation and competition change a group outcome.",
    slugs: [
      "social-tipping",
      "bass-diffusion",
      "median-voter",
      "el-farol-bar",
      "tullock-contest",
    ],
  },
  {
    title: "Read the evidence",
    description:
      "Reveal the hidden groups, ambiguous odds and signals behind a crowd's choices.",
    slugs: [
      "simpsons-paradox",
      "ellsberg-urn",
      "allais-paradox",
      "information-cascade",
      "beauty-contest",
    ],
  },
  {
    title: "Play it together",
    description:
      "Try trust, shared funding, waiting for help, strategic patience and competing locations.",
    slugs: [
      "trust-game",
      "threshold-public-good",
      "volunteers-dilemma",
      "centipede-game",
      "hotelling-location",
    ],
  },
  {
    title: "Think with Taleb",
    description:
      "Stress the assumptions, cap the downside and ask who bears the cost.",
    slugs: [
      "antifragility",
      "barbell-strategy",
      "optionality",
      "skin-in-the-game",
      "turkey-problem",
    ],
  },
  {
    title: "Play the incentives",
    description:
      "Explore trust, conflict, unpredictability, conventions and collective action.",
    slugs: [
      "stag-hunt",
      "chicken-game",
      "matching-pennies",
      "coordination-game",
      "public-goods",
    ],
  },
  {
    title: "Negotiate and design markets",
    description:
      "Test offers, outside options, auction rules and hidden information.",
    slugs: [
      "ultimatum-game",
      "nash-bargaining",
      "vickrey-auction",
      "winners-curse",
      "market-for-lemons",
    ],
  },
  {
    title: "Start with a surprise",
    description:
      "Three accessible probability puzzles, then two everyday trade-offs.",
    slugs: [
      "monty-hall",
      "birthday-paradox",
      "law-of-large-numbers",
      "compound-growth",
      "opportunity-cost",
    ],
  },
  {
    title: "Understand your decisions",
    description:
      "Test assumptions about prices, projects, patience, evidence and memory.",
    slugs: [
      "anchoring-bias",
      "sunk-cost-fallacy",
      "present-bias",
      "confirmation-bias",
      "forgetting-curve",
    ],
  },
  {
    title: "See the bigger system",
    description:
      "Explore how local choices, incentives and feedback shape collective outcomes.",
    slugs: [
      "diminishing-returns",
      "prisoners-dilemma",
      "tragedy-of-the-commons",
      "schelling-segregation",
      "butterfly-effect",
    ],
  },
];

export const learningPath = [
  {
    slug: "base-rate-neglect",
    title: "Start with the odds",
    question: "What did you believe before seeing the signal?",
    task: "Raise the spam base rate to 50%. Explain why the same flag becomes more informative.",
    minutes: 4,
  },
  {
    slug: "regression-to-the-mean",
    title: "Separate signal from luck",
    question: "Will an extraordinary result happen again?",
    task: "Remove measurement noise. Notice what happens to the selected group’s second score.",
    minutes: 4,
  },
  {
    slug: "lindy-effect",
    title: "Think in distributions",
    question: "What can the past tell us about possible futures?",
    task: "Compare low and high uncertainty at the same age. Read the interval as well as the median.",
    minutes: 5,
  },
  {
    slug: "power-laws",
    title: "Look beyond the average",
    question: "How much can a small minority account for?",
    task: "Compare exponent 0 with exponent 2. Watch the share going to the top tenth.",
    minutes: 4,
  },
  {
    slug: "network-effects",
    title: "Connect the pieces",
    question: "Does a bigger network always mean more useful connections?",
    task: "Grow the network with connection chance at 0%, then at 100%. Separate potential from use.",
    minutes: 4,
  },
  {
    slug: "gamblers-ruin",
    title: "Protect the ability to continue",
    question: "Can a favorable game still end your journey?",
    task: "Compare small and large stakes across many lives. Read the ruin rate, not just mean wealth.",
    minutes: 6,
  },
];
export const glossary = [
  ...catalogExperiments.map((e) => ({
    term: e.name,
    definition: e.description,
    slug: e.id,
  })),
  {
    term: "Base rate",
    definition: "How common something is before you observe new evidence.",
    slug: "base-rate-neglect",
  },
  {
    term: "Conditional probability",
    definition:
      "The probability of an event after restricting attention to cases where another event happened.",
    slug: "base-rate-neglect",
  },
  {
    term: "False positive",
    definition: "A flag raised when the thing being sought is absent.",
    slug: "base-rate-neglect",
  },
  {
    term: "Signal and noise",
    definition:
      "The underlying quantity you care about, and the variation that obscures it.",
    slug: "regression-to-the-mean",
  },
  {
    term: "Regression to the mean",
    definition:
      "When selecting an extreme noisy measurement is followed, on average, by a less extreme one.",
    slug: "regression-to-the-mean",
  },
  {
    term: "Distribution",
    definition:
      "A description of possible values and how probability is spread among them.",
    slug: "lindy-effect",
  },
  {
    term: "Median",
    definition:
      "A middle value: at least half of the observations lie on either side of it.",
    slug: "lindy-effect",
  },
  {
    term: "Percentile",
    definition:
      "A cutoff describing where a value sits in an ordered distribution; the 75th percentile has roughly three quarters of observations below it.",
    slug: "lindy-effect",
  },
  {
    term: "Uncertainty",
    definition:
      "The range of possibilities left open by what you know and by the assumptions you make.",
    slug: "lindy-effect",
  },
  {
    term: "Power law",
    definition:
      "A relationship where one quantity varies as a fixed power of another. In this experiment, attention falls as rank rises.",
    slug: "power-laws",
  },
  {
    term: "Concentration",
    definition: "How much of a total is accounted for by a small subset.",
    slug: "power-laws",
  },
  {
    term: "Network effect",
    definition:
      "A change in the benefit of using something as other people use it. More connections are one possible mechanism.",
    slug: "network-effects",
  },
  {
    term: "Expected value",
    definition:
      "An average weighted by probabilities. It need not describe a typical individual outcome.",
    slug: "gamblers-ruin",
  },
  {
    term: "Compounding",
    definition:
      "Repeated changes applied to a quantity that has already changed.",
    slug: "gamblers-ruin",
  },
  {
    term: "Ruin threshold",
    definition:
      "A boundary at which this model stops a journey because its resources are too low.",
    slug: "gamblers-ruin",
  },
  {
    term: "Survivorship bias",
    definition:
      "Drawing conclusions from visible survivors while missing those that disappeared.",
    slug: "survivorship-bias",
  },
].sort((a, b) => a.term.localeCompare(b.term));
