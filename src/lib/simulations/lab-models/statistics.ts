import { labModel } from "../atlas-labs";
export const models = {
  "standardized-mean-difference": labModel(
    [
      ["Common SD", 2, 30, 10],
      ["Mean gap", -10, 20, 5],
    ],
    (a, b) => [
      ["Standardized gap", b / a, "SD units"],
      ["Raw gap", b],
    ],
    0,
  ),
  "weighted-mean": labModel(
    [
      ["Observations at mean 20", 1, 50, 10],
      ["Observations at mean 80", 1, 50, 10],
    ],
    (a, b) => [
      ["Pooled mean", (20 * a + 80 * b) / (a + b)],
      ["Weight of lower-mean group", (100 * a) / (a + b), "%"],
    ],
    0,
  ),
  "rmse-vs-mae": labModel(
    [["Fourth residual magnitude", 0, 16, 1]],
    (a) => [
      ["Mean absolute error", (3 + a) / 4],
      ["Root mean squared error", Math.sqrt((3 + a * a) / 4)],
    ],
    1,
  ),
  "effective-sample-size-weights": labModel(
    [["Weight of tenth record", 1, 30, 1]],
    (a) => [
      ["Effective sample size", (9 + a) ** 2 / (9 + a * a)],
      ["Tenth record weight share", (100 * a) / (9 + a), "%"],
    ],
    0,
  ),
  "missing-data-bounds": labModel(
    [["Missing records", 0, 60, 0, 5]],
    (a) => [
      ["Lower possible proportion", 35, "%"],
      ["Upper possible proportion", 35 + a, "%"],
      ["Observed-case success share", 3500 / (100 - a), "%"],
    ],
    1,
  ),
};
