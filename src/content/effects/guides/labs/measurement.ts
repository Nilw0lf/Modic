import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/measurement";
export const sources = [
  {
    title: "NIST Engineering Statistics Handbook",
    url: "https://www.itl.nist.gov/div898/handbook/",
  },
  {
    title:
      "Kaplan and Meier, Nonparametric Estimation from Incomplete Observations",
    url: "https://doi.org/10.1080/01621459.1958.10501452",
  },
  {
    title: "Cohen, A Coefficient of Agreement for Nominal Scales",
    url: "https://doi.org/10.1177/001316446002000104",
  },
];
export const context = {
  category: "causality",
  title: "Evaluate measurements and agreement",
  description:
    "Separate chance agreement, repeatability, detection effort and time-to-event information.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "cohens-kappa",
    "Cohen’s Kappa",
    "Cohen’s kappa measures categorical agreement beyond the amount expected from separate raters’ marginal distributions.",
    "Kappa divides observed-minus-expected agreement by one-minus-expected agreement. Both raters here have the same positive rate.",
    "Review a labeling project in which annotators frequently agree on a dominant label.",
    "Only binary labels with matched marginals are shown. Agreement is a chosen fraction of the feasible range from minimum to perfect.",
    "Check how expected agreement changes as the positive label becomes rarer, then compare raw agreement and κ.",
    [
      "Inspect how prevalence changes the agreement baseline",
      "Use a 10% positive label share and halfway between minimum and perfect agreement.",
      50,
      "At 50% prevalence the chance baseline is lower. Compare the agreement and κ readouts instead of assuming that raw agreement is directly comparable.",
    ],
    [
      "High raw agreement always means high chance-corrected agreement.",
      "A common label can produce high expected agreement. Kappa considers the remaining room for improvement.",
    ],
    [
      "Does kappa reveal which rater is correct?",
      "Kappa measures agreement. An external reference or study design is needed to assess accuracy.",
    ],
    "What confusion table would tell you more than one agreement score?",
    models["cohens-kappa"],
    sources[2],
  ),
  lesson(
    "coefficient-of-variation",
    "Coefficient of Variation",
    "The coefficient of variation expresses standard deviation relative to a positive mean.",
    "Dividing the spread by the mean makes a dimensionless relative measure on a ratio scale.",
    "Compare relative variability of manufacturing measurements with different target sizes.",
    "The board assumes known positive means and standard deviations on a ratio scale. It does not estimate sampling error.",
    "If spread is fixed, raising the mean reduces relative variation. The absolute spread remains stated separately.",
    [
      "Compare equally variable objects with different sizes",
      "Begin with mean 20 units and standard deviation 4 units.",
      40,
      "The same standard deviation changes from one fifth to one tenth of the mean.",
    ],
    [
      "Subtracting a constant from all observations leaves CV unchanged.",
      "Shifts change the mean while keeping the spread. CV is invariant under positive unit rescaling, not an arbitrary origin shift.",
    ],
    [
      "Why is Celsius a poor scale for this ratio?",
      "Changing to Fahrenheit changes the zero point as well as the unit, making relative variation depend on the choice of scale.",
    ],
    "Where would an absolute tolerance be more relevant than relative spread?",
    models["coefficient-of-variation"],
    sources[0],
  ),
  lesson(
    "standard-error-of-measurement",
    "Standard Error of Measurement",
    "The classical test-theory standard error of measurement describes typical absolute error on an observed score scale under its assumptions.",
    "For observed score standard deviation s and reliability r, the error standard deviation is s√(1−r).",
    "Compare instruments that report scores on the same scale with different reliability.",
    "Reliability and score spread are hypothetical constants. No score-specific uncertainty or diagnosis is inferred.",
    "The output is score units, not percent agreement or a confidence interval by itself.",
    [
      "Improve reliability on the same score scale",
      "Start at 64% reliability and observed spread of 10 points.",
      91,
      "The error spread falls from six to three points because the residual variance fraction drops by a factor of four.",
    ],
    [
      "Reliability 0.91 means nine percent of a person’s score is wrong.",
      "Reliability refers to variance across a defined population and measurement process, not a fixed error share of each score.",
    ],
    [
      "Does reliable measurement guarantee validity?",
      "A repeatable instrument can systematically capture the wrong construct. Validity needs evidence beyond repeatability.",
    ],
    "When would comparing reliability across populations be misleading?",
    models["standard-error-of-measurement"],
    sources[0],
  ),
  lesson(
    "kaplan-meier-estimator",
    "Kaplan–Meier Estimator",
    "The Kaplan–Meier estimator multiplies observed conditional survival fractions across event times using the current risk set.",
    "The first risk set has ten subjects and two events. Censoring between times removes subjects from the second risk set without registering an event.",
    "Compare how a censored record affects the denominator at a later event time.",
    "Two event times and between-time censoring are stipulated. No extrapolation or causal interpretation is included.",
    "The curve step is adjusted by the risk set present just before the event time. Censoring changes later steps, not earlier survival.",
    [
      "Move records out of the second risk set",
      "Begin with two censored subjects between times and one second-time event.",
      4,
      "The second event is divided by a smaller risk set, so the second survival step drops further.",
    ],
    [
      "A censored subject is counted as an event on their censoring date.",
      "Censoring means the event time beyond that point is unknown. The estimator removes that subject from subsequent risk sets.",
    ],
    [
      "Why is informative censoring a concern?",
      "If those censored differ systematically in unobserved event risk, treating remaining subjects as representative can bias the estimate.",
    ],
    "What extra follow-up would help separate lost records from low event risk?",
    models["kaplan-meier-estimator"],
    sources[1],
  ),
  lesson(
    "detection-probability-repeated-surveys",
    "Repeated-Survey Detection Probability",
    "Repeated-survey detection probability is the chance of observing an existing target at least once over multiple surveys.",
    "Independent visits each detect with probability p, so all-miss probability is (1−p) raised to the number of visits.",
    "Compare field effort when failing to see a species does not prove it is absent.",
    "Presence is stipulated, visits are independent and detection is constant with no false positives.",
    "Every additional visit reduces all-miss probability by the same factor, but it yields a smaller absolute improvement.",
    [
      "Increase survey effort at modest detectability",
      "Start with two visits and independent 30% detection at each.",
      5,
      "The cumulative chance increases from 51% to about 83.2%, conditional on presence.",
    ],
    [
      "No detections establishes that nothing was present.",
      "An existing target can be missed repeatedly. To infer absence probability you also need prior presence information and an observation model.",
    ],
    [
      "What if bad weather persists across the visits?",
      "Shared conditions can make misses dependent. The product of independent miss chances can then be optimistic.",
    ],
    "How would you redesign visits to reduce a common source of missed detections?",
    models["detection-probability-repeated-surveys"],
    sources[0],
  ),
];
