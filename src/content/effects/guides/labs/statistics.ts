import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/statistics";
export const sources = [
  {
    title: "NIST Engineering Statistics Handbook",
    url: "https://www.itl.nist.gov/div898/handbook/",
  },
  {
    title: "James and colleagues, An Introduction to Statistical Learning",
    url: "https://www.statlearning.com/",
  },
];
export const context = {
  title: "Quantify group comparisons",
  description: "Compare pooled evidence, imbalance, error and missing records.",
  category: "causality",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "standardized-mean-difference",
    "Standardized Mean Difference",
    "A standardized mean difference divides a contrast between group means by a chosen reference standard deviation.",
    "The board uses a common known within-group SD, so a fixed raw difference appears smaller when observations are more spread out.",
    "Compare a difference on a common scale when measurement units are hard to interpret.",
    "Equal within-group spread and synthetic means are assumed. Sampling uncertainty and unequal-spread conventions are omitted.",
    "The standardized value is a spread-unit contrast, not a test statistic or probability.",
    [
      "Compare two spreads for the same difference",
      "Begin with SD ten and mean gap five.",
      20,
      "The same five-unit gap falls from half a standard deviation to a quarter.",
    ],
    [
      "A standardized gap of 0.5 means one group is fifty percent higher.",
      "The denominator is a standard deviation, not the baseline group mean or a percent scale.",
    ],
    [
      "Can identical standardized differences hide very different real impacts?",
      "Yes. The original units, stakes and reference distribution determine what a contrast means in practice.",
    ],
    "Which raw quantities should accompany a standardized result in your report?",
    models["standardized-mean-difference"],
    sources[0],
  ),
  lesson(
    "weighted-mean",
    "Weighted Mean",
    "A weighted mean assigns observations or group means different influence through nonnegative weights.",
    "Group means 20 and 80 are combined as contributions proportional to their group sample sizes.",
    "Reconstruct a total mean from subgroup results without accidentally giving a small group equal influence.",
    "Both means are fixed and every observation receives equal individual weight. No survey corrections are used.",
    "Changing composition alone shifts the pooled mean even as neither subgroup changes.",
    [
      "Double the smaller-mean group’s size",
      "Start with ten observations in each group.",
      20,
      "The pooled mean moves from fifty to forty solely through the changed weighting.",
    ],
    [
      "Average any two group averages by dividing their sum by two.",
      "Equal group weights work for a pooled individual mean only when the groups are equally sized or means happen to match.",
    ],
    [
      "Can deliberate survey weights differ from raw counts?",
      "Yes. Design weights can reflect inclusion probabilities or calibration, making the target estimand and weighting scheme explicit.",
    ],
    "Which result would you want if every group should have equal policy importance?",
    models["weighted-mean"],
    sources[0],
  ),
  lesson(
    "rmse-vs-mae",
    "RMSE vs Mean Absolute Error",
    "MAE averages absolute residuals, while RMSE takes the square root of their average squares.",
    "With three residual magnitudes fixed at one and a fourth adjustable, a large error contributes more strongly to RMSE.",
    "Decide whether a forecast evaluation should emphasize occasional large misses.",
    "The errors are four deterministic teaching values. No statistical variance model is assumed.",
    "A growing gap between metrics identifies disproportionate influence from the fourth error.",
    [
      "Introduce a large fourth error",
      "Begin with all residual magnitudes at one.",
      9,
      "Both metrics rise, but RMSE rises more because the large miss is squared before averaging.",
    ],
    [
      "RMSE is just MAE written in squared units.",
      "The square root returns original outcome units, but squaring before averaging changes the weights placed on errors.",
    ],
    [
      "Can both scores be exactly equal?",
      "Yes. They agree when all absolute errors are equal, including when all are zero.",
    ],
    "Which real outcome makes a few large errors especially costly?",
    models["rmse-vs-mae"],
    sources[0],
  ),
  lesson(
    "effective-sample-size-weights",
    "Effective Sample Size for Unequal Weights",
    "A common weight-based effective sample size measures how concentrated a set of observation weights is.",
    "Kish’s expression is (Σw)²/Σw². With nine unit weights and one changed weight, concentration reduces the effective count.",
    "Flag an estimate that relies heavily on one high-weight record.",
    "There are ten records with positive weights. Clustering and outcome-dependent variance are not captured by this formula.",
    "The nominal count stays ten; the effective count approaches one when a single weight dominates.",
    [
      "Assign one record a much larger weight",
      "Start with ten equal unit weights.",
      15,
      "The high-weight observation sharply reduces the effective count despite unchanged nominal size.",
    ],
    [
      "Every reported effective sample size follows the same formula.",
      "Other definitions handle correlation or different estimands. This is specifically a weight-concentration diagnostic.",
    ],
    [
      "Why does multiplying all weights by two leave it fixed?",
      "The numerator and denominator both scale by the square of the common multiplier.",
    ],
    "What would you inspect before trimming a large weight?",
    models["effective-sample-size-weights"],
    sources[0],
  ),
  lesson(
    "missing-data-bounds",
    "Worst-Case Bounds for Missing Binary Outcomes",
    "Worst-case binary outcome bounds assign every missing record the lower or upper possible outcome to bracket the overall proportion.",
    "For 100 records, the lower share equals known successes divided by 100. The upper adds all unresolved records as successes.",
    "Report what can be concluded without assuming missing records behave like observed ones.",
    "Known successes are fixed at 35, missing records vary up to 60, and the full frame is known.",
    "The width grows with missingness. The observed-case share is a separate number inside the feasible range.",
    [
      "Lose twenty follow-up records",
      "Begin with complete records and 35 known successes.",
      20,
      "The feasible proportion now runs from 35% to 55%. The observed proportion alone does not locate it.",
    ],
    [
      "Dropping missing records is automatically unbiased.",
      "Observed responders may differ from missing cases. Complete-case interpretation requires assumptions about the process.",
    ],
    [
      "What would narrow these bounds without a statistical extrapolation?",
      "Resolve some missing outcomes or use defensible external constraints on what those outcomes can be.",
    ],
    "Which missing records would be most informative to follow up?",
    models["missing-data-bounds"],
    sources[0],
  ),
];
