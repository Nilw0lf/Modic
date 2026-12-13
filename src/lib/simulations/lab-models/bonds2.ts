import { labModel } from "../atlas-labs";
export const models = {
  "perpetuity-present-value": labModel(
    [
      ["Discount rate (%)", 1, 20, 10],
      ["Annual payment", 25, 200, 100, 25],
    ],
    (a, b) => [["Present value", (100 * b) / a, "units"]],
    0,
  ),
  "growing-perpetuity": labModel(
    [["Annual growth (%)", -2, 7, 2]],
    (a) => [
      ["Present value of growth stream", 10000 / (8 - a), "units"],
      ["Discount-growth spread", 8 - a, "percentage points"],
    ],
    0,
  ),
  "bond-current-yield": labModel(
    [
      ["Purchase price", 60, 140, 100, 5],
      ["Annual coupon", 1, 12, 6],
    ],
    (a, b) => [
      ["Current yield", (100 * b) / a, "%"],
      ["Coupon rate on face 100", b, "%"],
    ],
    0,
  ),
  "annuity-payment-timing": labModel(
    [["Discount per period (%)", 1, 20, 5]],
    (a) => [
      [
        "Ordinary present value",
        (100 * (1 - (1 + a / 100) ** -10)) / (a / 100),
        "units",
      ],
      [
        "Annuity due present value",
        ((100 * (1 - (1 + a / 100) ** -10)) / (a / 100)) * (1 + a / 100),
        "units",
      ],
    ],
    0,
  ),
  "discount-factor-term-structure": labModel(
    [["Two-year spot rate (%)", 1, 12, 3]],
    (a) => [
      ["Total present value", 100 / 1.03 + 100 / (1 + a / 100) ** 2, "units"],
      ["One-year payment value", 100 / 1.03, "units"],
      ["Two-year payment value", 100 / (1 + a / 100) ** 2, "units"],
    ],
    0,
  ),
};
