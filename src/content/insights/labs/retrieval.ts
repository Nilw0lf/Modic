import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/retrieval";

export const retrievalInsight = defineLabInsight(labs, sources, {
  slug: "jaccard-cosine-tfidf-mrr-ndcg-search",
  title: "Jaccard vs Cosine Similarity, and How to Evaluate the Ranking",
  topic: "Systems in practice",
  description:
    "Compare document overlap and TF–IDF with search evaluation using reciprocal rank and normalized discounted cumulative gain.",
  intro:
    "A search system scores individual document matches and then presents a ranking. Similarity tells you how features line up for one pair. Ranking metrics tell you whether the resulting order serves a particular evaluation task. These five experiments let the same question about relevance appear at both levels without treating metric names as interchangeable.",
  takeaway:
    "Pick a representation before choosing a similarity score. Pick a user outcome before choosing a ranking metric.",
  setup:
    "Take two synthetic lists of tags that contain ten elements each. Start with four in common. Write the shared count and the number of distinct tags seen across either list before calculating the similarity.",
  sections: [
    {
      title: "Set overlap and vector direction preserve different information",
      paragraphs: [
        "Jaccard compares distinct elements. Duplicate occurrences do not alter a set, so a term repeated ten times weighs the same as a term used once. That behavior is useful when a tag is a binary event.",
        "Cosine compares normalized feature directions. It can reflect relative frequencies or weights while ignoring a uniform scale factor. If one vector doubles every coordinate in another, the angle stays the same. Adding weight to an unrelated axis, however, can rotate the vector away from the reference.",
      ],
    },
    {
      title: "Term weights can change before similarity is calculated",
      paragraphs: [
        "TF–IDF gives a term more weight when it is frequent within one document and less widespread across the corpus. A common administrative word might occur a lot in one page and still offer little ability to distinguish it from all the others.",
        "The raw model is a transparent baseline. Real search stacks can use length normalization, phrase matching or learned representations. Test the chosen weighting against actual queries and inspect the terms contributing to surprising results. A corpus change can alter weights even with an unchanged document.",
      ],
    },
    {
      title: "Evaluate the order through the task readers have",
      paragraphs: [
        "Mean reciprocal rank is useful when the first satisfactory hit matters. It gives no extra weight to subsequent relevant pages. A system aiming to provide applicants, documents or citations for a comprehensive review needs a coverage-oriented metric alongside it.",
        "Normalized discounted cumulative gain works with graded relevance and gives high positions more influence. It needs a consistent interpretation of grades and a stated cutoff. If a ranking collects many marginally useful entries but misses one definitive answer, inspect the gain and labels before declaring the model superior.",
      ],
    },
  ],
  deeper:
    "Relevance judgments can be incomplete. An unjudged item and a judged irrelevant item may be treated the same by a chosen evaluation script. Compare a sample of ambiguous cases or expand the judgment pool before treating a small metric difference as conclusive. When producing an evaluation set, include queries with no satisfactory result. They make the metric’s failure treatment visible. Review a pair of queries with identical average scores and inspect whether their poor results occur in positions users would see. The aggregate metric is a guide to that review.",
  reflection:
    "Which search task of yours would reward one excellent answer more than a broad collection of partial answers?",
  checks: [
    "Choose binary features or weighted counts to match the representation.",
    "Define how duplicates and different document lengths enter your score.",
    "Choose ranking cutoffs and judgments before comparing two systems.",
    "Compare failures by query as well as averaging scores across queries.",
  ],
  tasks: [
    "Raise overlap while keeping both set sizes fixed.",
    "Change direction, then scale both coordinates and compare.",
    "Increase global term frequency while holding its local count fixed.",
    "Move the first useful answer upward and inspect the average across queries.",
    "Move a high-gain result to the top and check ideal normalization.",
  ],
});
