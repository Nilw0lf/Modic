import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/statistics";
export const insight = releaseInsight(labs, sources, {
  slug: "standardized-mean-difference-rmse-mae-missing-data",
  title: "What Changes a Statistical Summary? Five Checks on Means and Errors",
  topic: "Evidence & causality",
  description:
    "Compare standardized gaps, weighted means, RMSE, effective sample size and worst-case missing-data bounds.",
  intro:
    "A mean can change when no subgroup changes. An error score can rise because a single unusual residual matters to its definition. A complete-case estimate can look precise while unresolved records leave a wide range of possible outcomes. These activities give you small comparison tables where every denominator is visible.",
  takeaway:
    "Name the population and denominator before comparing scores. A spread, weight or missing record can change what the same numerator means.",
  setup:
    "Hold a raw mean difference of five units fixed and vary the common standard deviation. Report both values, so someone who cares about the original outcome can still interpret the comparison.",
  analysis: [
    {
      title: "A dimensionless result carries its reference scale",
      paragraphs: [
        "A standardized contrast can help compare effects measured in different units, but it also depends on how dispersed the reference group is. An identical unit difference looks smaller in a more variable population. Report the scale and uncertainty before using the contrast to describe impact.",
        "With a pooled mean the reference is a set of weights. More people in one subgroup bring the overall mean closer to their subgroup’s value. A stable subgroup trend can coexist with a change in the overall summary when composition shifts.",
      ],
    },
    {
      title: "Different loss functions prioritize different errors",
      paragraphs: [
        "Absolute error grows in proportion to the size of a miss. Squared error grows more sharply, so a few extreme observations can shape RMSE in a way that changes model rankings. Plot residuals by subgroup or time if one aggregate hides which cases suffered.",
        "Reporting both measures is most valuable when they point in different directions. Inspect whether a large miss represents a data problem, a rare but important forecast situation, or a genuine limitation of the model. The arithmetic alone cannot decide which explanation fits.",
      ],
    },
    {
      title: "What remains available after reweighting or missing observations",
      paragraphs: [
        "Unequal weights can make a few records influential even when the nominal sample is large. A concentration measure can show this pressure before you inspect any outcome and may motivate checking how the highest weights were assigned.",
        "Worst-case missing binary outcome bounds start from a known frame. Assign all unresolved outcomes to opposite extremes and compare the possible totals. This separates what you can establish from what would need an assumption or another measurement.",
      ],
    },
  ],
  checks: [
    "Record which standard deviation defines the gap.",
    "Use group-size weights when computing an individual-level pooled mean.",
    "Inspect influential residuals and record their costs.",
    "Keep unresolved cases on the denominator ledger.",
  ],
  deep: "A single weight-only effective size is useful as a warning that a few records carry much of a result. It does not account for every variance source. A clustered sample or a weak outcome measure can require analysis matched to its own sampling process.",
  reflection:
    "Which summary in a report you read would change most if its weights or unresolved cases were shown?",
  tasks: [
    "Change spread while keeping the raw gap fixed.",
    "Shift the group balance without changing means.",
    "Increase one error and compare both scores.",
    "Increase one record’s influence and inspect effective size.",
    "Add unresolved records and inspect the widening interval.",
  ],
});
