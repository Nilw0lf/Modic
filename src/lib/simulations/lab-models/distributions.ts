import { labModel } from "../atlas-labs";
export const models = {
  "hypergeometric-distribution": labModel(
    [
      ["Draws from 20 items", 1, 12, 2],
      ["Marked items", 1, 8, 4],
    ],
    (a, b) => [
      [
        "Detection without replacement",
        100 *
          (1 -
            Array.from({ length: a }, (_, i) => (20 - b - i) / (20 - i)).reduce(
              (product, factor) => product * factor,
              1,
            )),
        "%",
      ],
      ["Detection with replacement", 100 * (1 - (1 - b / 20) ** a), "%"],
      ["Expected marked draws", (a * b) / 20],
    ],
    0,
  ),
  "negative-binomial-distribution": labModel(
    [
      ["Successes needed", 1, 10, 3],
      ["Success probability (%)", 10, 90, 25, 5],
    ],
    (a, b) => [
      ["Mean total trials", (100 * a) / b],
      ["Standard deviation", Math.sqrt(a * (1 - b / 100)) / (b / 100)],
      ["Mean failures", (100 * a) / b - a],
    ],
    0,
  ),
  "poisson-binomial-distribution": labModel(
    [
      ["First chance (%)", 0, 100, 50, 5],
      ["Second chance (%)", 0, 100, 50, 5],
    ],
    (a, b) => [
      [
        "No success, actual two chances",
        100 * (1 - a / 100) * (1 - b / 100),
        "%",
      ],
      ["No success, two average chances", 100 * (1 - (a + b) / 200) ** 2, "%"],
      ["Expected successes", (a + b) / 100],
    ],
    0,
  ),
  "chebyshevs-inequality": labModel(
    [["Distance from mean (standard deviations)", 1, 6, 2, 0.25]],
    (a) => [
      ["Upper bound on outside share", 100 / a ** 2, "%"],
      ["Lower bound on inside share", 100 * (1 - 1 / a ** 2), "%"],
    ],
    0,
  ),
  "union-bound": labModel(
    [["Marginal chance per event (%)", 0, 60, 10, 5]],
    (a) => [
      ["Upper bound", Math.min(100, 3 * a), "%"],
      ["If independent", 100 * (1 - (1 - a / 100) ** 3), "%"],
    ],
    0,
  ),
};
