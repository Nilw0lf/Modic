import { labModel } from "../atlas-labs";
export const models = {
  "price-elasticity-of-demand": labModel(
    [["End price", 5, 45, 20]],
    (a) => [
      ["Midpoint demand elasticity", -(a + 20) / (80 - a)],
      ["End quantity", 100 - 2 * a],
      ["End revenue", a * (100 - 2 * a), "units"],
    ],
    0,
  ),
  "price-ceiling-shortage": labModel(
    [["Price cap", 10, 50, 40]],
    (a) => [
      ["Shortage", Math.max(0, 100 - 3 * a), "units"],
      ["Resulting model price", Math.min(a, 100 / 3)],
      ["Quantity traded", Math.min(a, 100 / 3), "units"],
    ],
    0,
  ),
  "lerner-index": labModel(
    [["Marginal cost per unit", 0, 20, 12]],
    (a) => [
      ["Price-based margin", (100 * (20 - a)) / 20, "%"],
      ["Price less marginal cost", 20 - a, "units"],
    ],
    0,
  ),
  "two-part-tariff": labModel(
    [
      ["Access charge", 0, 40, 8],
      ["Price per use", 1, 9, 4],
    ],
    (a, b) => [
      ["Net surplus if joining", (10 - b) ** 2 / 2 - a],
      [
        "Actual use under join rule",
        (10 - b) ** 2 / 2 >= a ? 10 - b : 0,
        "units",
      ],
    ],
    0,
  ),
  "cross-price-elasticity": labModel(
    [
      ["Other good’s price", 5, 30, 10],
      ["Cross-price elasticity", -2, 2, 0.5, 0.25],
    ],
    (a, b) => [
      ["Demand for first good", 100 * (a / 10) ** b, "units"],
      ["Demand change from reference", 100 * ((a / 10) ** b - 1), "%"],
    ],
    0,
  ),
};
