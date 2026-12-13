import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/bonds2";
export const insight = releaseInsight(labs, sources, {
  slug: "perpetuity-gordon-current-yield-payment-timing",
  title: "Perpetuities, Annuities and Current Yield Explained",
  topic: "Finance & risk",
  description:
    "Compare discount rates, growing payments, coupon income and dated cash flows through hypothetical examples.",
  intro:
    "Two financial streams with the same annual payment can have different values because payments occur on different dates or continue for different lengths of time. A quoted current yield can omit principal entirely. The activities in this guide make those assumptions visible by putting cash, rates and timing in separate inputs.",
  takeaway:
    "Write each payment date and the rate convention before comparing present value, current income or a yield estimate.",
  setup:
    "Use the level perpetuity with a first payment one period from now. Keep annual cash fixed and compare two positive discount rates. The exercise is about the sensitivity of a stated formula, with no link to a security quote.",
  analysis: [
    {
      title:
        "A cash amount and its discount rate occupy different parts of the calculation",
      paragraphs: [
        "One hundred received next period does not have the same present value as one hundred far into the future when the rate is positive. An indefinite level stream can still sum to a finite value because the discount weights shrink geometrically.",
        "A growing stream changes the spacing between those discounted terms. When growth nears the discount rate, the remaining spread gets small and the computed value becomes highly sensitive. That is a reason to disclose the assumption and compare realistic alternatives before depending on a result.",
      ],
    },
    {
      title: "A coupon ratio leaves out some cash flows",
      paragraphs: [
        "Current yield reports annual coupon divided by purchase price. At a discount it exceeds the coupon rate on par, even when the amount of coupon remains the same. Expected coupon income alone does not capture the principal change at maturity or possible early resale outcomes.",
        "For a comparison, make a dated ledger with the amount actually paid today, each coupon, and the scheduled redemption. Decide which quantity you mean by return before comparing an income ratio with an internal discount rate.",
      ],
    },
    {
      title: "Timing changes a stream even with equal payment counts",
      paragraphs: [
        "An annuity due moves each payment forward one period relative to an ordinary annuity. At a positive fixed rate, each earlier entry gets a higher present-value weight. The two totals may look close in a short billing interval but can differ with payment size and rate.",
        "A maturity curve can associate different spot rates with dates beyond the first. Discount each cash flow at its own date before summing. A single yield is often a compact description of one stream and does not reconstruct the whole curve for another stream.",
      ],
    },
  ],
  checks: [
    "Record the first and last payment dates.",
    "Compare rates on the same compounding basis.",
    "Show sensitivity to the discount-growth spread.",
    "Identify which flows the quoted yield excludes.",
  ],
  deep: "When the formula assumes perpetual growth, the growth estimate describes the distant future as well as the next few payments. Separate a short growth stage from a long-run assumption when those claims deserve very different supporting evidence.",
  reflection:
    "What is the first cash flow you would look for if two quoted yields seemed inconsistent?",
  tasks: [
    "Halve the discount rate with the same payment.",
    "Narrow the rate spread and inspect value sensitivity.",
    "Move below par and compare current yield with coupon rate.",
    "Compare the two payment-date conventions.",
    "Move the two-year rate and identify the unchanged payment.",
  ],
});
