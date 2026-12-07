import { labModel } from "../atlas-labs";
export const models = {
  "cohens-kappa": labModel(
    [
      ["Positive label share (%)", 5, 50, 10, 5],
      ["Position in feasible agreement range (%)", 0, 100, 50, 5],
    ],
    (a, b) => [
      [
        "Cohen kappa",
        (1 -
          ((2 * a) / 100) * (1 - b / 100) -
          ((a / 100) ** 2 + (1 - a / 100) ** 2)) /
          (1 - ((a / 100) ** 2 + (1 - a / 100) ** 2)),
      ],
      ["Observed agreement", 100 - 2 * a * (1 - b / 100), "%"],
      ["Chance agreement", 100 * ((a / 100) ** 2 + (1 - a / 100) ** 2), "%"],
    ],
    0,
  ),
  "coefficient-of-variation": labModel(
    [
      ["Positive mean", 5, 80, 20],
      ["Standard deviation", 1, 15, 4],
    ],
    (a, b) => [
      ["Coefficient of variation", (100 * b) / a, "%"],
      ["Absolute standard deviation", b, "units"],
    ],
    0,
  ),
  "standard-error-of-measurement": labModel(
    [
      ["Reliability (%)", 0, 99, 64],
      ["Observed score SD", 5, 25, 10],
    ],
    (a, b) => [
      ["Measurement error SD", b * Math.sqrt(1 - a / 100), "points"],
      ["Error variance fraction", 100 - a, "%"],
    ],
    0,
  ),
  "kaplan-meier-estimator": labModel(
    [
      ["Censored between event times", 0, 4, 2],
      ["Events at second time", 1, 4, 1],
    ],
    (a, b) => [
      ["Estimated survival after second time", 80 * (1 - b / (8 - a)), "%"],
      ["Second risk set", 8 - a, "subjects"],
      ["Estimated survival after first time", 80, "%"],
    ],
    0,
  ),
  "detection-probability-repeated-surveys": labModel(
    [
      ["Visit count", 1, 12, 2],
      ["Detection per visit (%)", 5, 90, 30, 5],
    ],
    (a, b) => [
      ["At least one detection", 100 * (1 - (1 - b / 100) ** a), "%"],
      ["All visits miss", 100 * (1 - b / 100) ** a, "%"],
    ],
    0,
  ),
};
