import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/distributions";
export const sources = [
  {
    title: "Penn State STAT 414, Introduction to Probability Theory",
    url: "https://online.stat.psu.edu/stat414/",
  },
  {
    title: "OpenStax Introductory Statistics 2e",
    url: "https://openstax.org/details/books/introductory-statistics-2e",
  },
];
export const context = {
  category: "probability",
  title: "Choose a probability distribution",
  description:
    "Compare replacement, stopping rules, uneven events and probability bounds.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "hypergeometric-distribution",
    "Hypergeometric Distribution",
    "The hypergeometric distribution counts marked objects in a fixed-size sample drawn without replacement.",
    "Under uniform drawing, each sample is equally likely. For zero marked objects, multiply the successive unmarked draws as the urn empties.",
    "Estimate the chance a small audit finds at least one marked item in an inventory.",
    "The urn has 20 items, with fixed marked total. Draws are uniform and lack replacement.",
    "Compare the detection chance with independent draws at the initial marked share. Depletion explains the difference.",
    [
      "Inspect more items from a small urn",
      "Begin with four marked objects and a draw of two items.",
      5,
      "The probability of detecting at least one increases as the audit covers more of the urn.",
    ],
    [
      "Every draw still has the same probability conditional on earlier misses.",
      "After an unmarked draw, marked objects remain while the total falls, so the next conditional hit chance rises.",
    ],
    [
      "What is the expected count even though draws are dependent?",
      "Linearity of expectation gives sample size times the marked fraction, since each sample position has that marginal chance.",
    ],
    "How much does assuming replacement change the decision at the largest draw size?",
    models["hypergeometric-distribution"],
    sources[0],
  ),
  lesson(
    "negative-binomial-distribution",
    "Negative Binomial Distribution",
    "The negative binomial distribution describes how long independent Bernoulli trials take to reach a fixed number of successes.",
    "With success chance p and goal r, mean total trials are r/p and variance is r(1−p)/p². The total includes the successes.",
    "Budget attempts in a repeatable toy screening process with a fixed success probability.",
    "Trials are independent with constant success probability. This parameterization counts all trials, including successes.",
    "Mean attempts are a long-run average. Standard deviation reflects variability, so planning exactly the mean has uncertainty.",
    [
      "Finish after three successful trials",
      "Begin with goal three and chance 25% per attempt.",
      6,
      "Doubling the goal doubles expected attempts, while standard deviation grows by a square root factor.",
    ],
    [
      "A fixed number of draws and a fixed number of successes give the same distribution.",
      "A binomial counts successes in a fixed number of draws. A negative binomial fixes successes and leaves draw count random.",
    ],
    [
      "How do I convert total trials to failures before the goal?",
      "Subtract the guaranteed r successes. The mean shifts by r and the variance remains the same.",
    ],
    "Would mean attempts or an upper quantile be more useful for a hard deadline?",
    models["negative-binomial-distribution"],
    sources[0],
  ),
  lesson(
    "poisson-binomial-distribution",
    "Poisson Binomial Distribution",
    "The Poisson binomial distribution counts successes from independent Bernoulli trials whose probabilities may differ.",
    "The board compares two opportunities: one with p and one with q, giving zero-success chance (1−p)(1−q) and mean p+q.",
    "Combine independent opportunities with different hit rates without treating them as identical.",
    "Exactly two independent trials are used. Dependence or time variation in the probabilities is omitted.",
    "Equal means need not imply equal zero-hit chances. Compare the board with two trials at the average probability.",
    [
      "Compare unequal opportunities at the same average",
      "Start with each opportunity at 50%.",
      90,
      "The unequal case retains the same expected total as its equal-rate benchmark, but all-miss probability is lower.",
    ],
    [
      "Averaging unequal probabilities preserves the entire count distribution.",
      "The average preserves the mean but generally changes the chance of each count.",
    ],
    [
      "Where does independence enter the formula for no successes?",
      "It lets the product of the two failure probabilities equal the probability both fail.",
    ],
    "When would two attempts share a common reason for failure?",
    models["poisson-binomial-distribution"],
    sources[0],
  ),
  lesson(
    "chebyshevs-inequality",
    "Chebyshev’s Inequality",
    "Chebyshev’s inequality bounds the chance of a deviation at least k standard deviations from a mean by 1/k².",
    "The bound follows from applying a nonnegative-variable bound to squared deviation, using finite mean and variance.",
    "Report a conservative uncertainty statement when a distribution shape is unknown.",
    "The simulated line is a mathematical upper bound, with k at least one. No specific distribution or symmetry is assumed.",
    "A bound leaves room for a much smaller actual tail. The complement is a minimum inside share.",
    [
      "Compare two and three standard deviations",
      "Start at k = 2, where at most a quarter can lie at or beyond the threshold.",
      3,
      "At k = 3 the maximum is about 11.1%, so at least about 88.9% lies strictly inside.",
    ],
    [
      "Chebyshev predicts 25% of observations outside two deviations.",
      "It guarantees an upper limit over distributions with finite variance. Many actual tails are smaller.",
    ],
    [
      "Do skewed distributions invalidate the bound?",
      "The bound uses squared deviations and finite variance, so it does not require symmetry or a normal curve.",
    ],
    "What extra evidence would let you give a tighter uncertainty statement?",
    models["chebyshevs-inequality"],
    sources[1],
  ),
  lesson(
    "union-bound",
    "Union Bound",
    "The union bound says the probability of at least one of several events is at most the sum of their probabilities.",
    "Adding probabilities counts overlap repeatedly, so the sum, capped at one, is a valid upper bound without independence.",
    "Budget multiple failure opportunities when their dependence is unclear.",
    "Three events use the same stated marginal probability. Independence is used only for the optional comparison.",
    "Separate the guaranteed cap from the independent benchmark; the latter makes a stronger assumption.",
    [
      "Budget failures across three checks",
      "Begin at 10% marginal chance on each check.",
      30,
      "The bound reaches 90%, while independent opportunities give 65.7% chance of at least one event.",
    ],
    [
      "Adding chances gives the exact total even for overlapping events.",
      "The sum is exact for mutually exclusive events. Overlap gives repeated counting.",
    ],
    [
      "Why cap the bound at one?",
      "Probability cannot exceed one. A sum above one imposes no useful restriction beyond that fact.",
    ],
    "Would your failure causes tend to occur together or on separate occasions?",
    models["union-bound"],
    sources[0],
  ),
];
