import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/distributions";

export const distributionsInsight = defineLabInsight(labs, sources, {
  slug: "hypergeometric-negative-binomial-probability-bounds",
  title:
    "Hypergeometric vs Negative Binomial: Choose the Right Probability Rule",
  topic: "Probability & paradoxes",
  description:
    "Choose a probability model by checking replacement, stopping rules, unequal trial probabilities and what can be bounded without a distribution.",
  intro:
    "A sampling problem asks how many marked items appear in five draws. A screening process asks how many attempts are needed to get five successes. Both use the word five in the setup, but it fixes a different quantity. These examples compare discrete probability mechanisms and explain when a bound can be more defensible than an exact calculation.",
  takeaway:
    "Identify what is random, what is fixed and whether draws affect future chances. Use a probability bound when your assumptions are too weak for an exact share.",
  setup:
    "Imagine a stock of twenty items, including four marked units, and a uniform audit without replacement. To calculate detection, multiply the chance of missing at every position and take the complement. The probability evolves after each miss even though the initial marked fraction is easy to remember.",
  sections: [
    {
      title: "Replacement and stopping are separate choices",
      paragraphs: [
        "A hypergeometric calculation fixes the number of draws and leaves the success count random. Removing an unmarked item leaves the marked count unchanged but diminishes the denominator. That effect becomes more visible when the audit includes a large fraction of the original stock.",
        "Negative binomial fixes the target successes and lets the trial count vary. It assumes independent Bernoulli trials with a stable chance. If repeated attempts systematically improve or get harder, the repeated-trial model will need a different mechanism.",
      ],
    },
    {
      title: "Averages can hide the shape of a count distribution",
      paragraphs: [
        "For independent opportunities with different probabilities, the expected count is their sum. Matching that sum by replacing both chances with their average preserves the mean by construction. The calculation for zero successes uses a product and generally changes.",
        "Multiple opportunities might also fail together. The two-trial calculation only illustrates heterogeneous independent chances. In a shared environment the joint outcome should be measured or modeled explicitly before using the same product.",
      ],
    },
    {
      title: "Bounds answer a different question from exact probabilities",
      paragraphs: [
        "Chebyshev uses mean and finite variance to cap tail probability at a chosen standard deviation distance. This is useful when you cannot justify normality, especially if a conservative statement serves the decision. It does not reveal the actual tail fraction.",
        "The union bound starts from event marginals and limits the chance of at least one without assuming independence. When incidents overlap, addition can overcount. A weak bound near one may signal that you need more information, not that the actual event is nearly certain.",
      ],
    },
  ],
  deeper:
    "A model choice can change when the unit of analysis changes. If an audit samples entire batches and marked objects cluster within them, a model assuming uniform individual draws misses that dependency. Write the random selection procedure concretely before applying a probability rule. To check the model in a small urn, enumerate unordered sample combinations and count the ones that miss every marked item. This gives the same detection probability as the sequence of conditional misses. It also makes clear why giving each possible count equal weight would produce a different result.",
  reflection:
    "What probability assumption would be easiest to test in an audit or repeated task you know?",
  checks: [
    "Write whether the input fixes the sample size or the success count.",
    "Record whether items return to the population after a draw.",
    "Inspect dependence before multiplying individual event probabilities.",
    "Label an exact probability or a conservative bound appropriately.",
  ],
  tasks: [
    "Compare audit detection with and without replacement.",
    "Double the goal and compare mean attempts with variability.",
    "Compare zero-hit risk with the equal-rate benchmark.",
    "Read a conservative inside-share guarantee at two thresholds.",
    "Compare the worst-case cap with an independence benchmark.",
  ],
});
