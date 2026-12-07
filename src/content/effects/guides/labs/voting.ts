import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/voting";
export const sources = [
  {
    title: "Stanford Encyclopedia of Philosophy, Social Choice Theory",
    url: "https://plato.stanford.edu/entries/social-choice/",
  },
  {
    title: "MIT OpenCourseWare, Economic Applications of Game Theory",
    url: "https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/",
  },
];
export const context = {
  category: "collective",
  title: "Compare voting and representation rules",
  description:
    "Change preference blocks, representative weights and legislative thresholds.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "approval-voting",
    "Approval Voting",
    "Approval voting awards each candidate one approval from every voter who marks them acceptable.",
    "A first bloc of 40 approves A. A second bloc of 35 approves B. A third bloc of 25 approves C with an adjustable subset also approving B.",
    "Inspect how overlapping support changes an approval score without changing first preferences.",
    "This is a three-bloc synthetic election with no strategic response. Counts can tie and no tie-break is imposed.",
    "Adding second approvals can raise B above the plurality leader even though the first-choice ledger is unchanged.",
    [
      "Give twenty voters an acceptable second candidate",
      "Begin with only each bloc’s primary approval.",
      20,
      "B’s approval total rises from 35 to 55, passing A’s 40. First choices do not change.",
    ],
    [
      "An approval ballot must rank its approved candidates.",
      "Standard approval counts every approved candidate equally and does not ask which approved one comes first.",
    ],
    [
      "How many extra approvals tie B with A here?",
      "Five extra approvals make both totals forty, with the tally tied under this example’s rule.",
    ],
    "How might learning about viable candidates change where a voter puts an approval cutoff?",
    models["approval-voting"],
    sources[0],
  ),
  lesson(
    "borda-count",
    "Borda Count",
    "A Borda count gives descending point values by rank and selects the largest total score.",
    "Three fixed-ranking blocs cast full ballots. Under 2–1–0 scoring a voter’s second choice receives one point even if they have a different favorite.",
    "Compare position-based aggregation with a tally of first choices.",
    "Three candidates and a synthetic electorate of one hundred are used. Truncated ballots, ties and strategic adaptation are absent.",
    "Inspect scores and the leading first-choice totals. Broad second-choice support can offset fewer first rankings.",
    [
      "Shift voters between two rankings",
      "Start with 40 A>B>C voters, 35 B>C>A voters and 25 C>B>A voters.",
      55,
      "Extra A-first voters replace C-first voters. The board shows which Borda scores move and which remain constant.",
    ],
    [
      "Borda only counts first-choice support.",
      "Every rank receives a defined number of points, so rankings beneath first can affect the outcome.",
    ],
    [
      "Why does B keep the same score when moving voters between the A-first and C-first blocs?",
      "Both of those ballot types rank B second. Their combined size stays 65 in this model.",
    ],
    "Would the scoring rule answer the same question as measuring pairwise majority wins?",
    models["borda-count"],
    sources[0],
  ),
  lesson(
    "score-voting",
    "Score Voting",
    "Score voting adds the numerical grades that voters assign to candidates.",
    "A group of 60 prefers A and scores A at five, while 40 prefer B and score B at five. The adjustable grade is the first group’s score for B; the second grades A at one.",
    "Examine how rating intensity can affect the outcome while first-choice counts stay steady.",
    "All voters grade both candidates on an integer 0–5 scale and fixed group scores are synthetic.",
    "Each rating point from the larger group adds sixty total points to B. Votes are not transferred between rounds.",
    [
      "Improve B’s support among A-first voters",
      "Begin with score zero for B from the larger group.",
      3,
      "B’s total rises to 380 against A’s fixed total of 340, reversing the score result without altering favorite counts.",
    ],
    [
      "Score voting guarantees that the plurality favorite wins.",
      "A candidate can receive stronger numerical support overall even when fewer voters give them their top rank.",
    ],
    [
      "Why might voter use of the rating scale matter?",
      "A willingness to use extremes can give a different influence than using a narrow portion of the allowed scale.",
    ],
    "How would you describe intermediate scores so voters interpret them similarly?",
    models["score-voting"],
    sources[0],
  ),
  lesson(
    "malapportionment-vote-weight",
    "Malapportionment and Representation",
    "Malapportionment occurs when the representation awarded per person differs across electoral units.",
    "Two districts elect one seat each. The ratio of their per-resident representation weights is the inverse ratio of their populations.",
    "Translate population differences into a measurable disparity across equal-seat districts.",
    "District one has fixed population 100,000. Turnout, eligibility, turnout differences and within-district outcomes are omitted.",
    "At equal population the weight ratio is one. Greater population in district two raises the first district’s relative representation.",
    [
      "Compare equal seats for unequal populations",
      "Begin with equal populations of one hundred thousand.",
      200,
      "District one now has twice the representation per resident, because each district keeps one seat.",
    ],
    [
      "Equal seat counts guarantee equal constituent weight.",
      "Equal seats distribute the same representation over different numbers of people if populations differ.",
    ],
    [
      "Would mapping district boundaries be enough to identify representational weight?",
      "You also need current population and the number of representatives assigned to each district.",
    ],
    "What separate issue would arise if populations matched but groups were intentionally split?",
    models["malapportionment-vote-weight"],
    sources[0],
  ),
  lesson(
    "supermajority-threshold",
    "Supermajority Threshold",
    "A supermajority rule requires a specified share greater than one half for a proposal to pass.",
    "In a 30-seat fully voting chamber, the required integer yes count is the ceiling of threshold share times thirty, with exact threshold sufficient.",
    "Compare passage and blocking thresholds for a fictional chamber.",
    "All seats vote yes or no. No abstention, quorum, absent members or tie-break rules apply.",
    "Count required yes votes and the smallest no block separately. Rounding can create plateaus.",
    [
      "Increase the chamber’s passage requirement",
      "Start at a 60% yes threshold.",
      75,
      "The required yes count increases from eighteen to twenty-three, and eight no votes can block.",
    ],
    [
      "A 75% rule in thirty seats requires rounding down to twenty-two.",
      "Twenty-two is below the required fraction. Multiplying yields 22.5, so at least twenty-three whole votes are needed.",
    ],
    [
      "What if the rule applies to votes cast rather than seats?",
      "Absent members can reduce the denominator, so identical attendance and yes counts might produce a different result.",
    ],
    "Who should count toward the denominator under a rule intended to protect a minority?",
    models["supermajority-threshold"],
    sources[0],
  ),
];
