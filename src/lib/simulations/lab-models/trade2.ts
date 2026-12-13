import { labModel } from "../atlas-labs";
export const models = {
  "terms-of-trade-index": labModel(
    [
      ["Export price index", 60, 180, 100, 5],
      ["Import price index", 60, 180, 125, 5],
    ],
    (a, b) => [["Terms of trade", (100 * a) / b]],
    0,
  ),
  "purchasing-power-parity": labModel(
    [["Domestic basket price", 20, 100, 40, 5]],
    (a) => [
      ["Basket-implied currency rate", a / 20, "domestic per foreign"],
      ["Domestic basket premium at market quote", 100 * (a / 60 - 1), "%"],
    ],
    0,
  ),
  "real-exchange-rate": labModel(
    [
      ["Domestic currency per foreign unit", 1, 6, 3, 0.25],
      ["Domestic basket cost", 30, 100, 60, 5],
    ],
    (a, b) => [
      ["Foreign basket relative price", (20 * a) / b, "×"],
      ["Converted foreign basket", 20 * a, "domestic units"],
    ],
    0,
  ),
  "trade-balance-accounting": labModel(
    [
      ["Incremental gross exports", 0, 80, 0, 5],
      ["Imported input share (%)", 0, 90, 50, 5],
    ],
    (a, b) => [
      ["Net trade balance", 10 + a * (1 - b / 100), "units"],
      ["Additional imports", (a * b) / 100, "units"],
    ],
    0,
  ),
  "simple-tariff-wedge": labModel(
    [["Tariff per unit", 0, 12, 5]],
    (a) => [
      ["Tariff revenue", a * (40 - 3 * a), "units"],
      ["Import quantity", 40 - 3 * a, "units"],
      ["Domestic price", 20 + a, "units"],
    ],
    0,
  ),
};
