import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/model-evaluation";
export const sources = [
  {
    title: "Google Machine Learning Crash Course",
    url: "https://developers.google.com/machine-learning/crash-course",
  },
  {
    title: "James and colleagues, An Introduction to Statistical Learning",
    url: "https://www.statlearning.com/",
  },
];
export const context = {
  title: "Audit a prediction model",
  description: "Compare leakage, shrinkage, class imbalance and scoring.",
  category: "algorithms",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "data-leakage-split",
    "Data Leakage Across a Split",
    "Data leakage occurs when model development uses information that would be unavailable at the intended prediction time or in a genuinely independent evaluation.",
    "In this constructed mixture, contaminated test rows are answered perfectly while clean rows retain 70% accuracy. The headline average rises as contamination spreads.",
    "Audit repeated customers, overlapping time intervals or labels accidentally joined to predictors.",
    "This is a stipulated evaluation mixture with fixed subgroup performance, not an estimate of real leakage harm.",
    "Only the headline changes. The clean-case performance stays fixed.",
    [
      "Inflate the test score with duplicates",
      "Start with no leaked test cases.",
      40,
      "Perfect answers on two fifths of the test inflate reported accuracy to 82% without improving clean predictions.",
    ],
    [
      "A high test score guarantees the evaluation was independent.",
      "Performance cannot reveal overlap by itself. Inspect how examples, features and transformations were formed.",
    ],
    [
      "Where should preprocessing be fitted?",
      "Estimate data-dependent preprocessing on training data inside each split, then apply the fitted transformation to held-out cases.",
    ],
    "Which record identifiers or timestamps would help detect leakage in your dataset?",
    models["data-leakage-split"],
    sources[0],
  ),
  lesson(
    "ridge-shrinkage",
    "Ridge Regression Shrinkage",
    "Ridge regression adds a squared coefficient penalty to least squares, shrinking fitted coefficients under common formulations.",
    "For one centered standardized feature with unpenalized coefficient b and unit feature sum of squares, the optimum is b/(1+λ).",
    "Compare how penalization changes sensitivity to one feature at a fixed training relationship.",
    "Only one feature and no intercept penalty are represented. Predictive error is not estimated.",
    "Strength increases as λ rises, bringing the slope toward zero continuously.",
    [
      "Halve a one-feature slope",
      "Start with unpenalized coefficient two.",
      1,
      "A penalty of one halves the slope in this scale convention.",
    ],
    [
      "Ridge always sets some coefficients exactly to zero at finite penalty.",
      "Ordinary ridge shrinks continuously; exact sparsity is more characteristic of an L1 penalty under suitable assumptions.",
    ],
    [
      "Why does standardizing features matter?",
      "A shared coefficient penalty has scale-dependent meaning. Feature scaling makes it easier to compare the penalty across coordinates.",
    ],
    "Which validation evidence would justify more shrinkage?",
    models["ridge-shrinkage"],
    sources[0],
  ),
  lesson(
    "class-imbalance-baseline",
    "Class Imbalance and Majority Baseline",
    "A majority baseline predicts the largest class every time and shows how far accuracy alone can be inflated by imbalance.",
    "For a binary outcome with positive share below one half, predicting negative always yields accuracy equal to the negative share, sensitivity zero and specificity one.",
    "Check if a classifier’s accuracy offers any improvement over a relevant trivial baseline.",
    "All records are predicted negative and both classes exist. Costs and estimated performance are omitted.",
    "The high accuracy can increase as detection becomes more important for a smaller target group, while recall remains zero.",
    [
      "Make the target class rare",
      "Start with 20% positives and always predict negative.",
      5,
      "Accuracy reaches 95% with every positive example missed.",
    ],
    [
      "A 95% accurate classifier must detect most positive cases.",
      "Accuracy weights by prevalence, so a rarely positive setting can mask complete failure on the target class.",
    ],
    [
      "Which other metric should be inspected?",
      "Read the confusion table and consider both class-specific recalls and decision costs before comparing models.",
    ],
    "What outcomes would make the majority baseline unacceptable?",
    models["class-imbalance-baseline"],
    sources[0],
  ),
  lesson(
    "binary-log-loss",
    "Binary Log Loss",
    "Binary log loss is negative log probability placed on the actual binary outcome, averaged across observations.",
    "For one positive and one negative case receiving the same positive probability p, loss averages −ln p and −ln(1−p).",
    "Compare a calibrated midpoint forecast with overconfident constant probabilities on a balanced pair.",
    "Only two fixed labels and an identical positive forecast are used. Probabilities avoid zero and one.",
    "Extreme confidence helps one case and heavily penalizes the opposing actual outcome.",
    [
      "Make a constant forecast overconfident",
      "Start at probability one half for both cases.",
      90,
      "The positive case’s loss falls, but the negative case’s loss rises enough to increase the mean.",
    ],
    [
      "Every correctly classified forecast has the same log loss.",
      "Log loss uses the assigned probability and changes even when a hard threshold prediction stays the same.",
    ],
    [
      "Why are exact zeros and ones excluded?",
      "Assigning zero probability to an observed outcome yields infinite negative log loss.",
    ],
    "When would you use a score that penalizes overconfidence less strongly?",
    models["binary-log-loss"],
    sources[0],
  ),
  lesson(
    "calibration-gap",
    "Prediction Calibration Gap",
    "A calibration gap compares forecast probability in a group with its observed outcome frequency.",
    "For a single probability bin with fixed observed rate of 60%, signed gap is forecast percent minus observed percent.",
    "Check whether a probability statement is too high or too low for a chosen set of cases.",
    "One synthetic bin with a fixed label frequency is used. Bin choice, finite sampling and subgroup composition are omitted.",
    "Use the sign to distinguish overprediction and underprediction, and evaluate resolution elsewhere.",
    [
      "Compare a forecast with the observed bin frequency",
      "Start with a prediction of 80%.",
      60,
      "The gap closes to zero for this bin, while other performance properties remain unexamined.",
    ],
    [
      "A calibrated bin guarantees accurate ranking across individuals.",
      "Calibration compares frequencies among similar probabilities. It can hold even for constant predictions with no ranking ability.",
    ],
    [
      "Why could a small calibration set appear misleadingly off target?",
      "Observed frequencies vary from sample to sample, especially when few cases occupy a bin.",
    ],
    "Which subgroup would you check before trusting average calibration?",
    models["calibration-gap"],
    sources[0],
  ),
];
