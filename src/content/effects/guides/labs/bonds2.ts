import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/bonds2";
export const sources = [
  {
    title: "OpenStax Principles of Finance",
    url: "https://openstax.org/details/books/principles-finance",
  },
  {
    title: "OpenStax Principles of Macroeconomics 3e",
    url: "https://openstax.org/details/books/principles-macroeconomics-3e",
  },
];
export const context = {
  title: "Compare payment streams over time",
  description: "Inspect perpetuities, real growth, yield and cash-flow shape.",
  category: "finance",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "perpetuity-present-value",
    "Perpetuity Present Value",
    "A level perpetuity is an indefinitely repeated payment stream whose first payment occurs one period from now.",
    "With fixed payment C and positive discount rate r per period, its geometric present-value sum is C/r.",
    "Compare how sensitive a long-lived obligation is to a discount assumption.",
    "Fixed payments continue forever and the discount rate is positive and constant. No default or inflation is modeled.",
    "Halving the rate doubles value despite no change to the annual cash amount.",
    [
      "Revalue a perpetual payment",
      "Begin with 100 units per year discounted at 10%.",
      5,
      "The model’s present value rises from 1000 to 2000 units.",
    ],
    [
      "A stream that never ends has infinite present value at any rate.",
      "At a positive constant discount rate, geometric discount weights sum to a finite amount.",
    ],
    [
      "Would a first payment today change the result?",
      "Yes. Relative to the stated ordinary perpetuity, the payment today adds one undiscounted payment.",
    ],
    "Which long-term assumption would you vary before relying on this value?",
    models["perpetuity-present-value"],
    sources[0],
  ),
  lesson(
    "growing-perpetuity",
    "Growing Perpetuity and the Gordon Formula",
    "A growing perpetuity is an indefinitely repeated stream whose payment grows by a constant fraction each period.",
    "For a first payment C₁, rate r and growth g below r, present value is C₁/(r−g).",
    "Check why small changes to long-run growth strongly affect terminal-value illustrations.",
    "Next-year payment is fixed at 100 and discount rate at 8%. Growth stays below 8% and is assumed perpetual.",
    "The discount-growth spread is in percentage points. A narrow spread sharply raises value.",
    [
      "Raise assumed long-run growth toward the discount rate",
      "Begin at growth two percent.",
      6,
      "Reducing the spread from six to two points triples the stylized value.",
    ],
    [
      "An equally large increase in discount rate and growth always cancels in every valuation.",
      "The cancellation works in this formula with first payment fixed. Other stages or payment conventions can change the result.",
    ],
    [
      "Why can’t the formula use a growth rate above the discount rate?",
      "The infinite discounted series would fail to converge under that assumption.",
    ],
    "Which near-term evidence would be insufficient to justify perpetual growth?",
    models["growing-perpetuity"],
    sources[0],
  ),
  lesson(
    "bond-current-yield",
    "Bond Current Yield",
    "Current yield measures the annual bond coupon as a percentage of the quoted purchase price.",
    "A fixed coupon gives a larger current yield when price falls. Gains or losses on principal redemption are excluded.",
    "Read an income ratio without confusing it with a full holding-period return.",
    "Face value is 100 and the annual cash coupon is adjustable. Default, accrued interest and maturity yield are omitted.",
    "Current yield can differ from coupon rate whenever quoted price differs from face value.",
    [
      "Buy the same coupon stream below par",
      "Begin at price 100 and annual coupon six.",
      80,
      "The current income yield rises from 6% to 7.5% while coupon rate remains six percent.",
    ],
    [
      "Current yield includes the gain from redeeming a discounted bond at face value.",
      "Its numerator includes annual coupon income only. A full return calculation also tracks principal and timing.",
    ],
    [
      "When do these two displayed yields match?",
      "Current yield and coupon rate match when price equals par under the stated cash coupon convention.",
    ],
    "What would you need to compare a short-lived and a long-lived bond?",
    models["bond-current-yield"],
    sources[0],
  ),
  lesson(
    "annuity-payment-timing",
    "Ordinary Annuity vs Annuity Due",
    "An ordinary annuity pays at the end of each period, while an annuity due pays at the start.",
    "Moving every equal payment one period earlier multiplies present value by 1+r at fixed discount rate and payment count.",
    "Compare two rents or subscription streams with matching cash amounts but different billing times.",
    "Ten payments of 100, a positive effective period rate, and no default or fees are assumed.",
    "The due version receives an earlier first cash flow and has a greater present value.",
    [
      "Compare payment at the beginning and end",
      "Begin at five percent discount per period.",
      10,
      "Earlier timing creates a larger percentage uplift even as the ordinary present value falls.",
    ],
    [
      "Payment dates do not matter when each annual amount is the same.",
      "Discounting gives an earlier payment greater weight at a positive discount rate.",
    ],
    [
      "What happens at a zero rate in the limit?",
      "Both timings deliver the same undiscounted total when the rate is zero.",
    ],
    "Which version matches a rent paid before you use the property?",
    models["annuity-payment-timing"],
    sources[0],
  ),
  lesson(
    "discount-factor-term-structure",
    "Discount Factors Across Maturities",
    "A term structure of discount factors gives different present-value weights to payments at different dates.",
    "A toy term structure uses a fixed one-year rate of 3% and an adjustable two-year spot rate. Apply a matching maturity rate to each payment.",
    "Reconcile two dated cash flows without assuming the same rate for every maturity.",
    "Both payments are 100 units and rates are annual effective. Rates are hypothetical and credit-free.",
    "Only the two-year payment changes when its spot rate moves.",
    [
      "Change the two-year rate while leaving year one alone",
      "Begin with a two-year rate of 3%.",
      8,
      "The later payment loses present value, while the one-year payment keeps the same weight.",
    ],
    [
      "Every market discount rate applies equally to every cash-flow date.",
      "A spot rate refers to a particular maturity. Applying it to a different date changes the assumed curve.",
    ],
    [
      "Would a yield to maturity of one bond reconstruct this full curve?",
      "A single yield compresses the bond’s cash flows into one discount rate and generally cannot recover distinct spot rates.",
    ],
    "What market data would you use to build the matching spot curve?",
    models["discount-factor-term-structure"],
    sources[0],
  ),
];
