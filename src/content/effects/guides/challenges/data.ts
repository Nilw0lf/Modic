import type { ChallengeGroup } from "./types";
export const data: ChallengeGroup = {
  category: "causality",
  title: "Catch the misleading statistic",
  related: "ecological-fallacy",
  rounds: [
    {
      id: "simpsons-paradox-admissions-puzzle",
      name: "Simpson’s Paradox Admissions Puzzle",
      prompt:
        "A school admits 9 of 10 applicants in art and 20 of 100 in music. What is the overall acceptance rate?",
      answer: "About 26%",
      alternative: "55%",
      reason:
        "Pooling groups weights each rate by its group size. The 29 admissions among 110 applicants give about 26 percent, a first step in understanding aggregate reversals.",
      myth: "Average both rates equally.",
      question: "Does this alone show a reversal?",
      reply:
        "A reversal requires comparing two groups within categories and again after pooling.",
      definition:
        "Simpson’s paradox is a reversal between a pooled comparison and the comparisons inside its groups.",
      hint: "Count accepted applicants and total applicants separately before combining courses.",
    },
    {
      id: "base-rate-puzzle-for-spam-filters",
      name: "Base Rate Puzzle for Spam Filters",
      prompt:
        "Among 100 emails one is spam. The filter flags it and nine normal messages. What share of flagged mail is spam?",
      answer: "10%",
      alternative: "100%",
      reason:
        "Precision counts real hits among all flags. One correct flag shares the list with nine false alarms even though all spam was caught.",
      myth: "Catching every spam message makes every flag correct.",
      question: "What if false alarms fall to one?",
      reply: "One of the two remaining flags would be genuine spam.",
      definition:
        "A base rate is the share of a target class before a filter or test is applied.",
      hint: "Draw one mark per flagged message and color only the genuine hits.",
    },
    {
      id: "survivorship-bias-business-quiz",
      name: "Survivorship Bias Business Quiz",
      prompt:
        "Ten shops opened. Two survived and both made money. What share of the original ten are now profitable survivors?",
      answer: "20%",
      alternative: "100%",
      reason:
        "Survivorship bias arises when the sample excludes failures. Two profitable survivors represent two of the ten original openings.",
      myth: "The remaining shops describe every entrant.",
      question: "Can we infer total profits?",
      reply: "The profits and losses of closed shops would also be needed.",
      definition:
        "Survivorship bias can distort conclusions drawn only from the cases still visible.",
      hint: "Rebuild the original list of businesses before calculating a success share.",
    },
    {
      id: "selection-bias-poll-puzzle",
      name: "Selection Bias Poll Puzzle",
      prompt:
        "A club has 100 members. Twenty reply to a poll and 18 vote yes. Is a majority of all members guaranteed?",
      answer: "No",
      alternative: "Yes",
      reason:
        "Voluntary response can leave preferences unknown. Only eighteen yes votes are confirmed and the other eighty members may disagree.",
      myth: "A large responding majority settles the question.",
      question: "How many more yes votes guarantee a majority?",
      reply: "Another thirty three would raise confirmed support to fifty one.",
      definition:
        "Selection bias arises when inclusion in a sample depends on traits related to the question.",
      hint: "Count how many people remain unheard before declaring a group consensus.",
    },
    {
      id: "correlation-vs-causation-quiz",
      name: "Correlation vs Causation Quiz",
      prompt:
        "Umbrella sales and puddles both rise on rainy days. Which observation would help test the role of rainfall?",
      answer: "Compare days with similar rain",
      alternative: "Count more umbrellas alone",
      reason:
        "A common cause can move two measurements together. Comparing similar rainfall levels reduces one source of confounding.",
      myth: "More observations remove all confounding.",
      question: "Would matching rain prove a causal effect?",
      reply:
        "Other differences between days could still explain a remaining association.",
      definition:
        "Confounding occurs when another factor helps explain a relationship between two observations.",
      hint: "Compare days that share plausible causes of both measured changes.",
    },
    {
      id: "regression-to-the-mean-puzzle",
      name: "Regression to the Mean Puzzle",
      prompt:
        "A runner qualifies only after an unusually fast time helped by a tailwind. The next run has normal wind. Must a slower time mean lost fitness?",
      answer: "No",
      alternative: "Yes",
      reason:
        "Selection on an extreme result can select temporary luck. A more typical next result can appear even when underlying ability stays constant.",
      myth: "A drop proves training failed.",
      question: "How could you check progress?",
      reply:
        "Compare several runs under similar conditions before and after training.",
      definition:
        "Regression toward the mean describes less extreme average follow-up results after selection on noisy extremes.",
      hint: "Check whether an unusual first result helped determine who was measured again.",
    },
    {
      id: "measurement-error-quiz",
      name: "Measurement Error Quiz",
      prompt:
        "A scale always adds two kilograms. If the true difference between two objects is five kilograms, what difference does it show?",
      answer: "Five kilograms",
      alternative: "Seven kilograms",
      reason:
        "A shared additive offset cancels in a difference. Both readings shift by two while the distance between them stays fixed.",
      myth: "Every error shrinks a difference.",
      question: "What if the scale doubles every reading?",
      reply: "A multiplicative error would double the measured gap as well.",
      definition:
        "An additive measurement error shifts a reading by a fixed amount.",
      hint: "Subtract readings taken with the same instrument before trying a different scale.",
    },
    {
      id: "missing-data-puzzle",
      name: "Missing Data Puzzle",
      prompt:
        "Six of eight recorded votes favor a plan. Four ballots remain unread. Could support end at exactly half?",
      answer: "Yes",
      alternative: "No",
      reason:
        "Bounds for missing outcomes include the case where every unread ballot opposes the plan. Six of twelve is exactly half.",
      myth: "The observed share must hold.",
      question: "What is the highest possible share?",
      reply: "If all four favor the plan then ten of twelve support it.",
      definition:
        "Missing data bounds describe the range of results compatible with the observations available.",
      hint: "Assign all missing ballots to each side in turn to find both extremes.",
    },
    {
      id: "double-counting-survey-quiz",
      name: "Double Counting Survey Quiz",
      prompt:
        "Of 100 people, 70 use email and 50 use chat. At least how many use both?",
      answer: "20",
      alternative: "Zero",
      reason:
        "Inclusion and exclusion corrects for overlap. The 120 memberships exceed the population by twenty even if everyone uses something.",
      myth: "Separate response options never overlap.",
      question: "Can more than twenty use both?",
      reply: "Yes, if some people use neither service the overlap must grow.",
      definition:
        "Overlapping categories allow a single respondent to contribute to multiple totals.",
      hint: "Draw two circles and fit their combined membership inside the surveyed population.",
    },
    {
      id: "relative-risk-vs-absolute-change",
      name: "Relative Risk vs Absolute Change",
      prompt:
        "Late deliveries fall from 4 in 100 to 2 in 100. What is the absolute drop per hundred?",
      answer: "Two",
      alternative: "Fifty",
      reason:
        "Absolute change subtracts the two rates. A fifty percent relative reduction here represents two fewer delays per hundred orders.",
      myth: "A fifty percent cut removes fifty delays per hundred.",
      question: "What if the original rate was forty per hundred?",
      reply: "Halving that rate would remove twenty delays per hundred.",
      definition:
        "Absolute risk reduction measures the difference between two event rates in the same units.",
      hint: "Convert both rates into counts per hundred before comparing the change.",
    },
  ],
};
