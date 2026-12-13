import { labModel } from "../atlas-labs";
export const models = {
  "difference-quotient": labModel(
    [
      ["Step h", 0.1, 2, 1, 0.1],
      ["Starting x", -2, 4, 2, 0.5],
    ],
    (a, b) => [
      ["Forward slope", 2 * b + a],
      ["Tangent slope", 2 * b],
      ["Signed error", a],
    ],
    0,
  ),
  "riemann-sums": labModel(
    [["Number of rectangles", 1, 40, 4]],
    (a) => [
      ["Left estimate", ((a - 1) * (2 * a - 1)) / (6 * a * a)],
      ["Right estimate", ((a + 1) * (2 * a + 1)) / (6 * a * a)],
      ["Exact area", 1 / 3],
    ],
    0,
  ),
  "taylor-approximation-error": labModel(
    [["Input x", -2, 3, 0.5, 0.1]],
    (a) => [
      ["Linear absolute error", Math.abs(Math.exp(a) - 1 - a)],
      ["Quadratic absolute error", Math.abs(Math.exp(a) - 1 - a - (a * a) / 2)],
      ["Exact value", Math.exp(a)],
    ],
    0,
  ),
  "newtons-method": labModel(
    [["Starting estimate", 0.5, 12, 9, 0.5]],
    (a) => [
      ["First update", (a + 9 / a) / 2],
      ["Second update", (a + 9 / a) / 4 + 9 / (a + 9 / a)],
      ["First absolute residual", Math.abs(((a + 9 / a) / 2) ** 2 - 9)],
    ],
    0,
  ),
  "euler-method-error": labModel(
    [
      ["Steps to time one", 1, 30, 2],
      ["Decay constant", 0.5, 4, 3, 0.5],
    ],
    (a, b) => [
      ["Euler endpoint", (1 - b / a) ** a],
      ["Exact endpoint", Math.exp(-b)],
      ["One-step multiplier", 1 - b / a],
    ],
    0,
  ),
};
