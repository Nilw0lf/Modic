import {
  labs as motion,
  context as motionContext,
} from "@/content/effects/guides/labs/motion";
import {
  labs as electricity,
  context as electricityContext,
} from "@/content/effects/guides/labs/electricity";
import {
  labs as fluids,
  context as fluidsContext,
} from "@/content/effects/guides/labs/fluids";
import {
  labs as optics,
  context as opticsContext,
} from "@/content/effects/guides/labs/optics";
import {
  labs as chemistry,
  context as chemistryContext,
} from "@/content/effects/guides/labs/chemistry";
import {
  labs as astronomy,
  context as astronomyContext,
} from "@/content/effects/guides/labs/astronomy";
import {
  labs as water,
  context as waterContext,
} from "@/content/effects/guides/labs/water";
import {
  labs as atmosphere,
  context as atmosphereContext,
} from "@/content/effects/guides/labs/atmosphere";
import {
  labs as inheritance,
  context as inheritanceContext,
} from "@/content/effects/guides/labs/inheritance";
import {
  labs as ecosystems,
  context as ecosystemsContext,
} from "@/content/effects/guides/labs/ecosystems";
import {
  labs as distributions,
  context as distributionsContext,
} from "@/content/effects/guides/labs/distributions";
import {
  labs as measurement,
  context as measurementContext,
} from "@/content/effects/guides/labs/measurement";
import {
  labs as computing,
  context as computingContext,
} from "@/content/effects/guides/labs/computing";
import {
  labs as retrieval,
  context as retrievalContext,
} from "@/content/effects/guides/labs/retrieval";
import {
  labs as networks,
  context as networksContext,
} from "@/content/effects/guides/labs/networks";
import {
  labs as linguistics,
  context as linguisticsContext,
} from "@/content/effects/guides/labs/linguistics";
import {
  labs as microeconomics,
  context as microeconomicsContext,
} from "@/content/effects/guides/labs/microeconomics";
import {
  labs as finance,
  context as financeContext,
} from "@/content/effects/guides/labs/finance";
import {
  labs as operations,
  context as operationsContext,
} from "@/content/effects/guides/labs/operations";
import {
  labs as voting,
  context as votingContext,
} from "@/content/effects/guides/labs/voting";
import type { Entry } from "./expansion";
const groups = [
  { context: motionContext, labs: motion, key: "motion" },
  { context: electricityContext, labs: electricity, key: "electricity" },
  { context: fluidsContext, labs: fluids, key: "fluids" },
  { context: opticsContext, labs: optics, key: "optics" },
  { context: chemistryContext, labs: chemistry, key: "chemistry" },
  { context: astronomyContext, labs: astronomy, key: "astronomy" },
  { context: waterContext, labs: water, key: "water" },
  { context: atmosphereContext, labs: atmosphere, key: "atmosphere" },
  { context: inheritanceContext, labs: inheritance, key: "inheritance" },
  { context: ecosystemsContext, labs: ecosystems, key: "ecosystems" },
  { context: distributionsContext, labs: distributions, key: "distributions" },
  { context: measurementContext, labs: measurement, key: "measurement" },
  { context: computingContext, labs: computing, key: "computing" },
  { context: retrievalContext, labs: retrieval, key: "retrieval" },
  { context: networksContext, labs: networks, key: "networks" },
  { context: linguisticsContext, labs: linguistics, key: "linguistics" },
  {
    context: microeconomicsContext,
    labs: microeconomics,
    key: "microeconomics",
  },
  { context: financeContext, labs: finance, key: "finance" },
  { context: operationsContext, labs: operations, key: "operations" },
  { context: votingContext, labs: voting, key: "voting" },
];
export const labCollections = groups.map(({ context, labs }) => ({
  title: context.title,
  description: context.description,
  slugs: labs.map((lab) => lab.id),
}));
export const labGuides = Object.fromEntries(
  groups.flatMap((group) => group.labs.map((lab) => [lab.id, lab.readerGuide])),
);
export const labRoutes = groups.flatMap(({ key, labs }) =>
  labs.map((lab) => ({ key, id: lab.id, interpretation: lab.interpretation })),
);
const tasks = {
  "hookes-law": "Double the extension and compare force with stored energy.",
  "simple-pendulum":
    "Quadruple length and measure the model’s change in period.",
  "centripetal-acceleration": "Compare 10 and 20 m/s at the same radius.",
  "angular-momentum-conservation":
    "Reduce inertia at fixed angular momentum and compare both outputs.",
  "terminal-velocity": "Compare steady-state speed for a fourfold mass change.",
  "rc-time-constant": "Compare one time constant with two.",
  "transformer-turns-ratio": "Check the trade between voltage and current.",
  "magnetic-lorentz-force": "Find the angle of peak magnetic force.",
  "fourier-heat-conduction":
    "Double thickness at fixed temperature difference.",
  "stefan-boltzmann-law": "Compare net exchange and emission at 300 and 600 K.",
  "hydrostatic-pressure":
    "Compare the pressure readings in gauge and absolute units.",
  "poiseuilles-law": "Widen a tube and test the fourth-power scaling.",
  "reynolds-number":
    "Match a previous Reynolds number with different speed and diameter.",
  "pascals-principle":
    "Verify force times distance stays fixed as area changes.",
  "darcys-law": "Explore flux while holding soil conductivity fixed.",
  "thin-lens-equation":
    "Move the object to twice focal length and check its image size.",
  "single-slit-diffraction":
    "Record how aperture size changes the central bright width.",
  "malus-law": "Rotate from aligned to diagonal and inspect transmission.",
  "rayleigh-criterion": "Compare the diffraction limit at two apertures.",
  "wiens-displacement-law":
    "Compare the peak shift with the change in total radiation.",
  "boyles-law": "Halve volume and check which quantity stays constant.",
  "beer-lambert-law":
    "Compare absorbance and percent transmission after doubling concentration.",
  "arrhenius-equation":
    "Vary temperature and compare sensitivity at two activation energies.",
  "henderson-hasselbalch-equation":
    "Set equal and ten-to-one mixtures and compare model pH.",
  "henrys-law":
    "Drop partial pressure and inspect how much equilibrium concentration changes.",
  "keplers-third-law": "Use the period result to compare two orbital sizes.",
  "exoplanet-transit-depth":
    "Increase radius ratio and compare the blocked light.",
  "stellar-parallax": "Try two parallax angles and read the inverse distance.",
  "distance-modulus":
    "Compare magnitude and relative flux at ten and one hundred parsecs.",
  "hubble-lemaitre-law":
    "Change the expansion slope and compare nearby recession velocities.",
  "runoff-coefficient": "Change runoff fraction while holding the storm fixed.",
  "rational-method-runoff":
    "Compare peak flow estimates at two storm intensities.",
  "stream-mass-balance":
    "Compare mixed concentration and total transported mass.",
  "stream-discharge":
    "Match one discharge with two different area–speed combinations.",
  "reservoir-residence-time":
    "Compare turnover time and daily exchange fraction.",
  "dry-adiabatic-lapse-rate":
    "Lift a parcel and compare its cooling with the environment.",
  "barometric-formula":
    "Find a height near one scale height and read pressure.",
  "relative-humidity":
    "Compare humidity at two temperatures with a fixed dew point.",
  "solar-incidence-angle":
    "Rotate a surface by 60 degrees and compare direct irradiance.",
  "simple-surface-energy-balance":
    "Find a value where absorbed and outgoing energy match.",
  "mendelian-monohybrid-cross":
    "Compare two carriers with a carrier crossed to a recessive homozygote.",
  "incomplete-dominance":
    "Check how one parental change redistributes the two extremes.",
  "independent-assortment":
    "Separate inheritance of both markers from inheritance of either.",
  "genetic-linkage":
    "Move to the independent-assortment boundary and compare all four classes.",
  "x-linked-recessive-inheritance":
    "Compare conditional outcomes before and after changing one parent.",
  "trophic-transfer-efficiency":
    "Double efficiency and inspect how the difference grows with chain length.",
  "exponential-decomposition":
    "Compare equal time intervals on a first-order decay path.",
  "species-evenness":
    "Hold richness fixed and change the share of the dominant species.",
  "habitat-edge-effect":
    "Compare core fractions for two square reserves at fixed edge depth.",
  "root-shoot-ratio":
    "Translate a biomass ratio into a root fraction and grams.",
  "hypergeometric-distribution":
    "Compare audit detection with and without replacement.",
  "negative-binomial-distribution":
    "Double the goal and compare mean attempts with variability.",
  "poisson-binomial-distribution":
    "Compare zero-hit risk with the equal-rate benchmark.",
  "chebyshevs-inequality":
    "Read a conservative inside-share guarantee at two thresholds.",
  "union-bound": "Compare the worst-case cap with an independence benchmark.",
  "cohens-kappa":
    "Try different annotation mixes and inspect observed versus expected agreement.",
  "coefficient-of-variation":
    "Hold standard deviation fixed while changing average size.",
  "standard-error-of-measurement":
    "Compare error spread at 64% and 91% reliability.",
  "kaplan-meier-estimator":
    "Keep later events fixed and vary the number of censored records.",
  "detection-probability-repeated-surveys":
    "Compare detection from two visits and five visits.",
  "hash-table-load-factor":
    "Raise load past one and compare occupancy and collision crowding.",
  "dynamic-array-amortization":
    "Cross an array growth boundary and compare average and last-append work.",
  "cache-hit-rate": "Pin 80% hits and compare the mean at 98%.",
  "round-robin-scheduling":
    "Trade first-response time against useful processor time.",
  "linear-search-early-exit":
    "Vary the miss share and compare expected with worst-case work.",
  "jaccard-similarity": "Raise overlap while keeping both set sizes fixed.",
  "cosine-similarity":
    "Change direction, then scale both coordinates and compare.",
  "tf-idf":
    "Increase global term frequency while holding its local count fixed.",
  "mean-reciprocal-rank":
    "Move the first useful answer upward and inspect the average across queries.",
  "discounted-cumulative-gain":
    "Move a high-gain result to the top and check ideal normalization.",
  "network-density":
    "Enlarge the vertex roster without changing the edge count.",
  "local-clustering-coefficient":
    "Add contacts and compare clustering with degree.",
  "network-betweenness":
    "Increase spokes and compare raw and normalized hub scores.",
  "network-diameter":
    "Compare the maximum shortest route in a chain and a ring.",
  "cycle-space-rank": "Compare tree links and independent cycle additions.",
  "type-token-ratio":
    "Add repetitions and see which part of the ratio changes.",
  "weighted-edit-distance":
    "Raise substitution cost past the tie and find the cheaper route.",
  "bigram-smoothing":
    "Start from an unseen bigram and vary vocabulary and observed counts.",
  "surprisal-perplexity":
    "Reduce one probability and inspect its effect on sequence perplexity.",
  "herfindahl-word-concentration":
    "Increase one word’s usage while all four types remain.",
  "price-elasticity-of-demand":
    "Compare demand response and revenue after a price change.",
  "price-ceiling-shortage":
    "Move a cap through equilibrium and inspect demand in excess of supply.",
  "lerner-index":
    "Change marginal cost and compare currency markup with its price share.",
  "two-part-tariff":
    "Pass the participation threshold without changing per-use price.",
  "cross-price-elasticity":
    "Switch the elasticity sign and inspect opposite demand responses.",
  "bond-yield-to-maturity":
    "Compare the implied price at the coupon rate and a higher yield.",
  "option-delta-basic":
    "Cross the strike and compare payoff and its forward slope.",
  "futures-hedge-basis-risk":
    "Keep the full hedge and vary the settlement basis.",
  "operating-leverage":
    "Compare profit sensitivity close to and farther from break-even.",
  "cash-conversion-cycle":
    "Change inventory time with collections and suppliers held fixed.",
  "bottleneck-throughput":
    "Raise the middle capacity through the bottleneck handoff.",
  "rolled-throughput-yield":
    "Improve one stage and see what downstream defects still cost.",
  "parallel-redundancy-common-cause":
    "Reduce conditional channel risk and look for the common-cause floor.",
  "three-sigma-control-limits":
    "Keep the reading fixed and see when the process-monitoring signal changes.",
  "safety-stock-service-level":
    "Compare a zero buffer and one equal to one standard deviation.",
  "approval-voting":
    "Give B cross-bloc support and compare it with first-choice counts.",
  "borda-count":
    "Transfer voters between A and C and see why B’s points stay fixed.",
  "score-voting": "Increase B’s score without changing anyone’s favorite.",
  "malapportionment-vote-weight":
    "Hold seats fixed and compare representation at unequal populations.",
  "supermajority-threshold":
    "Raise the rule and inspect the smaller coalition that can block passage.",
};
export const labEntries: Entry[] = groups.flatMap(({ labs }) =>
  labs.map((lab) => ({
    id: lab.id,
    name: lab.name,
    description: lab.application,
    categories: [lab.category],
    title: lab.name,
    question: tasks[lab.id as keyof typeof tasks],
    controls: [],
    preset: {},
    challenge: "Pin the reference result and change one input",
    idea: lab.definition,
    mechanism: lab.mechanism,
    example: lab.application,
    limitation: lab.limitation,
    source: lab.source,
    format: "simulation",
    related: labs
      .filter((other) => other.id !== lab.id)
      .slice(0, 3)
      .map((other) => other.id),
  })),
);
