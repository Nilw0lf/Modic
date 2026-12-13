import { labModel } from "../atlas-labs";
export const models = {
  "data-leakage-split": labModel(
    [["Contaminated test rows (%)", 0, 80, 0, 5]],
    (a) => [
      ["Headline accuracy", 70 + 0.3 * a, "%"],
      ["Clean-case accuracy", 70, "%"],
    ],
    0,
  ),
  "ridge-shrinkage": labModel(
    [
      ["Penalty λ", 0, 8, 0, 0.25],
      ["Unpenalized slope", 0.5, 5, 2, 0.5],
    ],
    (a, b) => [
      ["Ridge coefficient", b / (1 + a)],
      ["Coefficient retained", 100 / (1 + a), "%"],
    ],
    0,
  ),
  "class-imbalance-baseline": labModel(
    [["Positive records (%)", 1, 45, 20]],
    (a) => [
      ["Majority accuracy", 100 - a, "%"],
      ["Positive recall", 0, "%"],
      ["False negatives per 100", a],
    ],
    0,
  ),
  "binary-log-loss": labModel(
    [["Predicted positive probability (%)", 1, 99, 50]],
    (a) => [
      [
        "Mean binary log loss",
        -(Math.log(a / 100) + Math.log(1 - a / 100)) / 2,
        "nats",
      ],
      ["Loss on positive", -Math.log(a / 100), "nats"],
      ["Loss on negative", -Math.log(1 - a / 100), "nats"],
    ],
    0,
  ),
  "calibration-gap": labModel(
    [["Forecast probability (%)", 10, 95, 80, 5]],
    (a) => [
      ["Signed calibration gap", a - 60, "percentage points"],
      ["Observed event rate", 60, "%"],
    ],
    0,
  ),
};
