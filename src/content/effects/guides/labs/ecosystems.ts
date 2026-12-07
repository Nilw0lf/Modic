import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/ecosystems";
export const sources = [
  {
    title: "OpenStax Biology, Population and Community Ecology",
    url: "https://openstax.org/books/biology-2e/pages/45-introduction",
  },
  {
    title: "OpenStax Biology 2e",
    url: "https://openstax.org/details/books/biology-2e",
  },
];
export const context = {
  category: "ecology",
  title: "Follow energy and resources in ecosystems",
  description:
    "Compare transfer, decomposition, occupancy edges and biomass allocation.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "trophic-transfer-efficiency",
    "Trophic Transfer Efficiency",
    "Trophic transfer efficiency is the fraction of production at one food-web level converted into production at the next.",
    "Multiplying production by the efficiency at each transfer compounds losses along the teaching chain.",
    "Compare how much modeled production reaches a higher trophic level.",
    "Producer production is 1000 energy units. All links use the same chosen efficiency and no detrital loop.",
    "The next-level value is production after one transfer. Top-level production includes the same fractional conversion repeatedly.",
    [
      "Compare three transfers at different efficiencies",
      "Start with three steps and a 10% efficiency per step.",
      20,
      "Doubling transfer efficiency increases production at the third step eightfold, from one to eight model units.",
    ],
    [
      "Ten percent is a fixed law for every ecosystem.",
      "Efficiency varies with consumption, assimilation and production. The input represents a teaching assumption.",
    ],
    [
      "Why are energy losses compounded across levels?",
      "Each transfer acts on what remains after the prior transfer, so the efficiency is multiplied rather than subtracted once.",
    ],
    "How would changing one particularly inefficient link alter what reaches the top?",
    models["trophic-transfer-efficiency"],
    sources[0],
  ),
  lesson(
    "exponential-decomposition",
    "Exponential Decomposition",
    "First-order decomposition models a stock losing a constant fraction of its remaining mass per unit time.",
    "With no new input, remaining mass is 100e⁻ᵏᵗ for first-order rate k. Loss in absolute units slows as less material remains.",
    "Compare hypothetical litter samples with different decomposition rates.",
    "One homogeneous pool and constant rate are assumed. Temperature, organisms and distinct chemical pools are not separately modeled.",
    "Read both remaining and decomposed mass. Equal increments make equal fractions disappear, not equal masses.",
    [
      "Follow a litter sample over twelve months",
      "Start at six months with decay rate 0.1 per month.",
      12,
      "The fraction after twelve months is the square of the fraction after six months.",
    ],
    [
      "A fixed decay rate removes the same mass each month.",
      "It removes the same fraction of what is still present. Later months start with smaller stocks.",
    ],
    [
      "What determines the half-life in this model?",
      "The half-life is log(2) divided by the rate. It stays fixed within the single-pool assumption.",
    ],
    "What real residue might make the curve flatten sooner than the model predicts?",
    models["exponential-decomposition"],
    sources[0],
  ),
  lesson(
    "species-evenness",
    "Shannon Species Evenness",
    "Shannon evenness compares a community’s observed abundance entropy to the entropy of equal abundances at the same richness.",
    "Three known species share a total. The unassigned proportion is split equally between species two and three, and entropy is normalized by log(3).",
    "Distinguish a change in dominance from a change in how many species are present.",
    "Only three species are modeled, with exact positive shares. Sampling, rare species and functional differences are omitted.",
    "An evenness value close to one indicates equal shares in this index. Richness remains three across the slider.",
    [
      "Let one species dominate",
      "Begin with dominant share 34% and equal shares for the other two species.",
      80,
      "The richness stays three but evenness declines as one species accounts for more of the community.",
    ],
    [
      "Higher richness and higher evenness are the same claim.",
      "Richness counts types, while evenness reflects the distribution of individuals among them.",
    ],
    [
      "Can two communities have the same evenness yet different species?",
      "The index uses shares, so replacing species identities while preserving shares leaves the value unchanged.",
    ],
    "What would you inspect alongside an evenness score when comparing two sites?",
    models["species-evenness"],
    sources[0],
  ),
  lesson(
    "habitat-edge-effect",
    "Habitat Edge and Core Area",
    "A habitat edge effect is a change in ecological conditions associated with proximity to a habitat boundary.",
    "The toy square classifies every point within an assigned distance of the edge as edge habitat. The inner square is the remaining core.",
    "Compare how a fixed edge depth changes the core fraction of square reserves.",
    "Geometry is square and edge depth is supplied. The board does not estimate biological responses or a universal penetration distance.",
    "Check both absolute core area and its share. Small squares lose a greater share for the same edge distance.",
    [
      "Double one reserve’s side length",
      "Start with a 200 m side and 40 m of edge depth.",
      400,
      "Core share increases from 36% to 64% as the larger square has proportionally less edge.",
    ],
    [
      "A 20% setback from one side leaves 80% of a square as core.",
      "You must subtract from both sides along both dimensions, then square the remaining side length.",
    ],
    [
      "Can differently shaped reserves with equal areas have different core areas?",
      "Yes. Narrow or irregular shapes can place more area near an edge even when total areas match.",
    ],
    "What real observations could justify, or contradict, the chosen edge depth?",
    models["habitat-edge-effect"],
    sources[0],
  ),
  lesson(
    "root-shoot-ratio",
    "Root-to-Shoot Ratio",
    "The root-to-shoot ratio compares belowground biomass to aboveground biomass on a common measurement basis.",
    "At fixed total dry mass, ratio r allocates r/(1+r) of mass to roots and 1/(1+r) to shoots.",
    "Translate a reported biomass ratio into component masses before comparing hypothetical samples.",
    "Biomass is fixed and ratio is chosen. No causal claim about plant growth in particular conditions is modeled.",
    "A ratio of two means roots weigh twice shoots. The corresponding fraction of total mass is two thirds.",
    [
      "Allocate more of a measured plant mass to roots",
      "Start with 30 g total dry biomass and ratio 0.5.",
      2,
      "Root mass grows from 10 to 20 g while total biomass remains 30 g.",
    ],
    [
      "A root-to-shoot ratio of two means roots are 200% of total mass.",
      "The denominator is shoot mass rather than total mass. The root fraction must lie between zero and one.",
    ],
    [
      "Can a plant increase total mass without changing its ratio?",
      "Yes. Increasing both root and shoot mass proportionally leaves their ratio fixed.",
    ],
    "Which comparison answers your question better, root grams or share of total biomass?",
    models["root-shoot-ratio"],
    sources[1],
  ),
];
