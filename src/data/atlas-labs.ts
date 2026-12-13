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
import {
  labs as calculus,
  context as calculusContext,
} from "@/content/effects/guides/labs/calculus";
import {
  labs as signals,
  context as signalsContext,
} from "@/content/effects/guides/labs/signals";
import {
  labs as structures,
  context as structuresContext,
} from "@/content/effects/guides/labs/structures";
import {
  labs as thermal,
  context as thermalContext,
} from "@/content/effects/guides/labs/thermal";
import {
  labs as geology,
  context as geologyContext,
} from "@/content/effects/guides/labs/geology";
import {
  labs as oceans,
  context as oceansContext,
} from "@/content/effects/guides/labs/oceans";
import {
  labs as orbital,
  context as orbitalContext,
} from "@/content/effects/guides/labs/orbital";
import {
  labs as chemstates,
  context as chemstatesContext,
} from "@/content/effects/guides/labs/chemstates";
import {
  labs as statistics,
  context as statisticsContext,
} from "@/content/effects/guides/labs/statistics";
import {
  labs as modelevaluation,
  context as modelevaluationContext,
} from "@/content/effects/guides/labs/model-evaluation";
import {
  labs as algorithms2,
  context as algorithms2Context,
} from "@/content/effects/guides/labs/algorithms2";
import {
  labs as macro2,
  context as macro2Context,
} from "@/content/effects/guides/labs/macro2";
import {
  labs as bonds2,
  context as bonds2Context,
} from "@/content/effects/guides/labs/bonds2";
import {
  labs as grid,
  context as gridContext,
} from "@/content/effects/guides/labs/grid";
import {
  labs as demography,
  context as demographyContext,
} from "@/content/effects/guides/labs/demography";
import {
  labs as music,
  context as musicContext,
} from "@/content/effects/guides/labs/music";
import {
  labs as geometry,
  context as geometryContext,
} from "@/content/effects/guides/labs/geometry";
import {
  labs as queues2,
  context as queues2Context,
} from "@/content/effects/guides/labs/queues2";
import {
  labs as trade2,
  context as trade2Context,
} from "@/content/effects/guides/labs/trade2";
import {
  labs as storage,
  context as storageContext,
} from "@/content/effects/guides/labs/storage";
const groups = [
  { key: "calculus", context: calculusContext, labs: calculus },
  { key: "signals", context: signalsContext, labs: signals },
  { key: "structures", context: structuresContext, labs: structures },
  { key: "thermal", context: thermalContext, labs: thermal },
  { key: "geology", context: geologyContext, labs: geology },
  { key: "oceans", context: oceansContext, labs: oceans },
  { key: "orbital", context: orbitalContext, labs: orbital },
  { key: "chemstates", context: chemstatesContext, labs: chemstates },
  { key: "statistics", context: statisticsContext, labs: statistics },
  {
    key: "model-evaluation",
    context: modelevaluationContext,
    labs: modelevaluation,
  },
  { key: "algorithms2", context: algorithms2Context, labs: algorithms2 },
  { key: "macro2", context: macro2Context, labs: macro2 },
  { key: "bonds2", context: bonds2Context, labs: bonds2 },
  { key: "grid", context: gridContext, labs: grid },
  { key: "demography", context: demographyContext, labs: demography },
  { key: "music", context: musicContext, labs: music },
  { key: "geometry", context: geometryContext, labs: geometry },
  { key: "queues2", context: queues2Context, labs: queues2 },
  { key: "trade2", context: trade2Context, labs: trade2 },
  { key: "storage", context: storageContext, labs: storage },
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
  "surface-area-volume-scaling":
    "Double the cube’s side and compare the three changes.",
  "polygon-circle-approximation":
    "Double the number of sides and compare the remaining area shortfall.",
  "vector-projection":
    "Cross 90° and watch the signed component change direction.",
  "manhattan-vs-euclidean-distance":
    "Pin an axis-aligned trip and add a displacement on the other axis.",
  "parabola-curvature":
    "Move away from the vertex and compare slope with curvature.",
  "mm1-queue":
    "Bring arrivals close to service capacity and compare two waits.",
  "erlang-b-blocking":
    "Add a channel at fixed traffic and compare the fraction turned away.",
  "erlang-c-delay": "Add servers without changing the arrival rate.",
  "waiting-time-utilization-deterministic":
    "Hold utilization fixed and compare fixed and variable service times.",
  "takt-time":
    "Change demand until the required pace overtakes the workstation.",
  "terms-of-trade-index":
    "Raise import and export prices by the same proportion and compare the ratio.",
  "purchasing-power-parity":
    "Find the basket price where the market and basket rates agree.",
  "real-exchange-rate":
    "Compare a currency move with a change in the domestic basket price.",
  "trade-balance-accounting":
    "Keep new exports fixed and change their share of imported inputs.",
  "simple-tariff-wedge":
    "Increase the tariff past the peak and observe what happens to revenue.",
  "b-tree-fanout": "Watch for the fan-out that removes a level from the index.",
  "bandwidth-delay-product":
    "Pin a link and double its latency without changing its speed.",
  "transfer-fixed-overhead":
    "Compare a small and a large payload on the same link.",
  "storage-block-fragmentation":
    "Add one KiB to a file that already fills a block.",
  "decimal-vs-binary-storage":
    "Compare both units for the same number of raw bytes.",
  "difference-quotient": "Bring the two samples closer and check what remains.",
  "riemann-sums": "Increase resolution and compare both area estimates.",
  "taylor-approximation-error":
    "Compare linear and quadratic errors away from zero.",
  "newtons-method": "Compare two starts and inspect the first residual.",
  "euler-method-error":
    "Refine a time step and inspect both the multiplier and endpoint.",
  "nyquist-aliasing":
    "Find a higher tone that appears at a lower sampled frequency.",
  "decibels-power-ratio":
    "Compare zero decibels with a tenfold power increase.",
  "quantization-error": "Compare eight-bit and ten-bit step sizes.",
  "moving-average-filter":
    "Compare the noise–delay tradeoff at two window lengths.",
  "fourier-series-square-wave":
    "Add harmonics and compare different phase angles.",
  "bending-beam-deflection":
    "Double the span and compare moment and deflection.",
  "youngs-modulus": "Hold stress fixed and double the modulus.",
  "bending-section-depth": "Compare both axes of the same section.",
  "ideal-lever-balance": "Use the same load with two effort arms.",
  "euler-buckling": "Increase unsupported length and compare thresholds.",
  "newtons-law-of-cooling": "Compare equal intervals near the start and later.",
  "thermal-mixing": "Compare equal amounts with a hotter-water majority.",
  "latent-heat-melting": "Supply heat through and past a phase-change plateau.",
  "heat-pump-cop":
    "Raise delivery temperature and inspect the ideal COP ceiling.",
  "thermal-diffusion-timescale":
    "Double length and measure the square-law time change.",
  "radiometric-half-life": "Compare after one and three half-lives.",
  "earthquake-magnitude-ratios":
    "Compare amplitude and energy across the same magnitude gap.",
  "seismic-p-s-arrival":
    "Double an arrival-time gap without changing assumed speeds.",
  "apparent-dip": "Rotate an oblique section to the direction of true dip.",
  "map-scale-ground-distance":
    "Compare what four centimetres means at two scales.",
  "spring-neap-tides":
    "Move the ideal components from alignment to opposition.",
  "coriolis-parameter": "Compare two latitudes equally far from the equator.",
  "shallow-water-wave-speed": "Quadruple depth and compare propagation speed.",
  "mixed-layer-warming": "Increase the mixed depth at a fixed net heat flux.",
  "conservative-salinity-mixing":
    "Mix endmembers at a new mass ratio and read salinity.",
  "escape-velocity":
    "Double orbital radius and compare circular and escape speeds.",
  "orbital-specific-energy":
    "Vary speed through the bound-orbit energy boundary.",
  "lunar-phase-illumination":
    "Set the phase angle to 90 degrees and read lit fraction.",
  "angular-diameter": "Compare exact and small-angle size at two distances.",
  "diffraction-grating-equation":
    "Increase wavelength and compare angle and available orders.",
  "solution-dilution": "Keep the stock amount and vary total volume.",
  "limiting-reagent": "Cross the boundary where extra A stops helping.",
  "first-order-reaction":
    "Compare equal intervals using the same rate constant.",
  "reaction-quotient": "Find the sign change at the equilibrium ratio.",
  "raoults-law": "Compare the two phase compositions at equal liquid shares.",
  "standardized-mean-difference":
    "Change spread while keeping the raw gap fixed.",
  "weighted-mean": "Shift the group balance without changing means.",
  "rmse-vs-mae": "Increase one error and compare both scores.",
  "effective-sample-size-weights":
    "Increase one record’s influence and inspect effective size.",
  "missing-data-bounds":
    "Add unresolved records and inspect the widening interval.",
  "data-leakage-split":
    "Add leaked rows and compare clean with headline accuracy.",
  "ridge-shrinkage": "Increase regularization and measure the retained slope.",
  "class-imbalance-baseline":
    "Lower prevalence and see why recall remains zero.",
  "binary-log-loss":
    "Push both probabilities away from one half and compare losses.",
  "calibration-gap":
    "Bring the forecast to the observed rate and inspect the sign.",
  "euclidean-algorithm": "Change one input and compare GCD and division count.",
  "two-pointer-pair-count":
    "Change the target and compare work with a full pair scan.",
  "run-length-encoding": "Raise run count and find when encoding expands.",
  "binary-heap-height": "Compare just below and at a power of two.",
  "nested-loop-triangular-work":
    "Double records and measure the increase in comparison work.",
  "consumer-price-index":
    "Change a basket weight and isolate its contribution.",
  "gdp-deflator": "Keep real output fixed and test the implied price index.",
  "real-wage-index":
    "Cross the price-growth threshold and compare both outputs.",
  "unemployment-participation-rate":
    "Move job seekers outside the force and compare all three rates.",
  "quantity-equation": "Change money under a stated fixed-output scenario.",
  "perpetuity-present-value": "Halve the discount rate with the same payment.",
  "growing-perpetuity": "Narrow the rate spread and inspect value sensitivity.",
  "bond-current-yield":
    "Move below par and compare current yield with coupon rate.",
  "annuity-payment-timing": "Compare the two payment-date conventions.",
  "discount-factor-term-structure":
    "Move the two-year rate and identify the unchanged payment.",
  "power-vs-energy": "Change runtime and watch energy rather than rate.",
  "capacity-factor": "Compare nameplate-relative output and average power.",
  "battery-round-trip-efficiency":
    "Increase charge input and compare the delivered share.",
  "grid-load-factor": "Increase peak demand while holding daily energy fixed.",
  "levelized-cost-energy":
    "Raise discount rate and read the cost per discounted output.",
  "demographic-balancing-equation":
    "Offset natural increase by changing only migration.",
  "age-dependency-ratio": "Change older share and inspect both denominators.",
  "direct-age-standardization":
    "Change observed age mix and compare crude with standardized rates.",
  "cohort-projection": "Hold the survival rate and compare cohort counts.",
  "cohort-size-echo":
    "Change age composition and track births at the same replacement setting.",
  "equal-temperament": "Find the pitch after twelve steps.",
  "musical-beats": "Set the frequency gap to zero and compare both outputs.",
  "cents-pitch-ratio": "Compare unison with a three-to-two frequency ratio.",
  "polyrhythm-alignment":
    "Change one pulse count and find recurring shared attacks.",
  "rhythmic-swing-ratio":
    "Change timing feel while keeping total beat duration fixed.",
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
