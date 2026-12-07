import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/voting";

export const votingInsight = defineLabInsight(labs, sources, {
  slug: "approval-borda-score-voting-supermajority",
  title:
    "Approval vs Borda vs Score Voting: How Election Rules Change the Result",
  topic: "Games & cooperation",
  description:
    "Compare three ways to count preferences, then see how seat allocation and supermajority requirements change effective voting power.",
  intro:
    "An election can have the same voters and candidates while different ballot rules give different results. Approval records acceptable names, Borda assigns points by rank, and score voting records grades. Representation and passage thresholds then add another level of rules. These exercises use invented electorates so you can trace how each method translates a particular input into influence.",
  takeaway:
    "Read what voters can express, who is represented and what outcome threshold applies. A preference tally does not determine every part of a decision procedure.",
  setup:
    "Start with the approval example on three voter blocs. Everyone approves their own bloc’s first choice. Allow part of the C bloc to approve B as well, without changing anyone’s first choice. Count each approved candidate on every affected ballot.",
  sections: [
    {
      title: "What the ballot says changes which information can count",
      paragraphs: [
        "Approval adds identical marks for every acceptable candidate. A voter does not rank approved choices against one another. Giving an additional approval can change the result even with no change in first choices.",
        "Borda uses position to create point differences. It can recognize a broadly second-place option, but treats adjacent rank gaps according to fixed scoring values. The distance a voter personally feels between first and second can be far larger than between second and third, which the ranking alone does not record.",
      ],
    },
    {
      title: "Grades permit intensity but need a shared interpretation",
      paragraphs: [
        "Score voting lets a voter give different numerical grades to different candidates. Changing a group’s grade for one candidate can alter totals without changing whom they prefer, as long as their favorite still gets the higher score.",
        "Voters may interpret the same scale differently, and incentives can affect how much of the scale they use. A hypothetical grade comparison isolates one input. To judge an actual procedure, look at ballot instructions, behaviour and whether the rule handles missing grades explicitly.",
      ],
    },
    {
      title: "Representation and blocking are separate from candidate scoring",
      paragraphs: [
        "Two districts can elect one representative each even when their populations differ substantially. Comparing representation per resident requires dividing seats by people. It can reveal inequality without telling you which candidates would win under alternative district boundaries.",
        "An assembly’s decision rule can also give a smaller group the ability to stop passage as the required yes threshold increases. The denominator is crucial. Count how many seats, present members or votes cast enter that requirement and how the rule treats exact equality and rounding.",
      ],
    },
  ],
  deeper:
    "A procedure can be evaluated by many goals, including expressing breadth of acceptance, giving equal representation or ensuring proposals have broad support. A fictional tally shows how one rule works on one profile. Compare several profiles and specify your evaluation criterion before claiming the rule consistently achieves it.",
  reflection:
    "Which preference would be hardest for you to express on an approval, rank or score ballot?",
  checks: [
    "Identify what each ballot allows the voter to communicate.",
    "Recompute totals after changing one bloc while keeping the rest fixed.",
    "Compare representatives per person separately from ballots per candidate.",
    "Check the integer threshold and the smallest coalition that blocks passage.",
  ],
  tasks: [
    "Give B cross-bloc support and compare it with first-choice counts.",
    "Transfer voters between A and C and see why B’s points stay fixed.",
    "Increase B’s score without changing anyone’s favorite.",
    "Hold seats fixed and compare representation at unequal populations.",
    "Raise the rule and inspect the smaller coalition that can block passage.",
  ],
});
