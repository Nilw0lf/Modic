import { labModel } from "../atlas-labs";
export const models = {
  "bond-yield-to-maturity": labModel(
    [
      ["Candidate annual yield (%)", 0, 20, 5],
      ["Annual coupon on 100 face", 0, 15, 5],
    ],
    (a, b) => [
      [
        "Implied bond price",
        b / (1 + a / 100) +
          b / (1 + a / 100) ** 2 +
          (100 + b) / (1 + a / 100) ** 3,
      ],
      [
        "Price difference from par",
        b / (1 + a / 100) +
          b / (1 + a / 100) ** 2 +
          (100 + b) / (1 + a / 100) ** 3 -
          100,
      ],
    ],
    0,
  ),
  "option-delta-basic": labModel(
    [
      ["Underlying at expiration", 50, 150, 90],
      ["Call strike", 70, 130, 100],
    ],
    (a, b) => [
      ["Forward payoff slope", Math.max(0, a + 1 - b) - Math.max(0, a - b)],
      ["Expiration payoff", Math.max(0, a - b), "units"],
    ],
    0,
  ),
  "futures-hedge-basis-risk": labModel(
    [
      ["Cash spot at settlement", 70, 120, 95],
      ["Hedged fraction (%)", 0, 100, 100, 10],
    ],
    (a, b) => [
      ["Effective sale price", a + b / 10],
      ["Settlement basis", a - 90],
      ["Futures contribution", b / 10],
    ],
    0,
  ),
  "operating-leverage": labModel(
    [["Units sold", 51, 150, 60]],
    (a) => [
      ["Point operating leverage", (4 * a) / (4 * a - 200), "×"],
      ["Operating profit", 4 * a - 200, "units"],
      ["Contribution", 4 * a, "units"],
    ],
    0,
  ),
  "cash-conversion-cycle": labModel(
    [
      ["Inventory days", 0, 100, 50],
      ["Receivable days", 0, 90, 30],
    ],
    (a, b) => [
      ["Cash conversion cycle", a + b - 45, "days"],
      ["Inventory plus receivables", a + b, "days"],
    ],
    0,
  ),
};
