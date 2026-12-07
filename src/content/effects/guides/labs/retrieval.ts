import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/retrieval";
export const sources = [
  {
    title: "Stanford, Introduction to Information Retrieval",
    url: "https://nlp.stanford.edu/IR-book/",
  },
  {
    title: "MIT OpenCourseWare, Introduction to Algorithms",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
  },
];
export const context = {
  category: "algorithms",
  title: "Compare search similarity measures",
  description: "Score document overlap, rank quality and relevance coverage.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "jaccard-similarity",
    "Jaccard Similarity",
    "Jaccard similarity is set overlap divided by the number of distinct elements in either set.",
    "The union contains the sizes of both sets minus their overlap. Duplicate occurrences within a set are disregarded.",
    "Compare tags attached to documents without rewarding repeated tags.",
    "The first set has ten elements. The selected second set has at least ten and the intersection is supplied.",
    "At fixed overlap, a bigger union lowers similarity. Compare the shared count with its denominator.",
    [
      "Increase overlap without changing list sizes",
      "Begin with four shared elements and a second set of ten.",
      8,
      "The union shrinks at the same time as intersection grows, so similarity rises from 0.25 to about 0.667.",
    ],
    [
      "Four shared elements means forty percent similarity whenever the first set has ten.",
      "The denominator is the union. Different elements in the second set also contribute.",
    ],
    [
      "What if repeated words need to matter?",
      "Jaccard on sets discards counts. Use a representation and metric intended to preserve frequency if it matters.",
    ],
    "When might one extra rare shared tag matter more than several common tags?",
    models["jaccard-similarity"],
    sources[0],
  ),
  lesson(
    "cosine-similarity",
    "Cosine Similarity",
    "Cosine similarity compares the angle of two nonzero vectors via their normalized dot product.",
    "The first vector is fixed at [1,0]. Its similarity to [x,y] equals x divided by the length of that second vector.",
    "Understand why duplicating every count in one text vector can leave cosine similarity unchanged.",
    "Two nonnegative coordinates are shown and x is positive. Features and weights are chosen by the user.",
    "Higher x means more of the first feature relative to the second at fixed y. Absolute vector length is separate.",
    [
      "Change direction in a two-feature space",
      "Start from [1,1] against reference [1,0].",
      3,
      "Increasing x from one to three aligns the second vector more with the reference and raises cosine similarity.",
    ],
    [
      "Cosine similarity is the count of shared features.",
      "It compares vector direction after normalization. Relative weights of shared and unshared features determine the result.",
    ],
    [
      "Would [2,2] and [1,1] look different to this measure?",
      "They point in the same direction, so their cosine relative to the reference is identical.",
    ],
    "Which features would you scale before comparing documents, and why?",
    models["cosine-similarity"],
    sources[0],
  ),
  lesson(
    "tf-idf",
    "TF–IDF Weighting",
    "TF–IDF weights a term by its count in one document and a measure of its rarity across a collection.",
    "This variant multiplies raw count by ln(N/df) with N fixed at 1000. More widespread terms receive smaller inverse-document weights.",
    "Interpret why a frequently repeated common word may be less informative than a rarer term.",
    "No smoothing, document-length normalisation or retrieval calibration is included. The term occurs in at least one document.",
    "Inspect rarity alongside count. A term present in every document gets zero IDF in this variant.",
    [
      "Compare a rare and a common term",
      "Begin with a term appearing in ten of 1000 documents and count three in the chosen document.",
      100,
      "A tenfold increase in document frequency subtracts ln(10) from IDF without changing within-document count.",
    ],
    [
      "TF–IDF rewards raw frequency independently of the rest of the corpus.",
      "The inverse-document term changes when more documents contain the word, even at the same local count.",
    ],
    [
      "Why might the same word get different weights in two collections?",
      "Document frequencies depend on the collection. A specialist term may be common within a narrow archive.",
    ],
    "Which corpus would be the right reference for your search task?",
    models["tf-idf"],
    sources[0],
  ),
  lesson(
    "mean-reciprocal-rank",
    "Mean Reciprocal Rank",
    "Mean reciprocal rank averages the reciprocal position of the first relevant result across queries.",
    "One query’s first relevant rank is adjustable. Two others contribute fixed scores of one and zero for a first-place hit and no hit.",
    "Compare systems when users want the first satisfactory answer quickly.",
    "Binary relevance and three independent example queries are shown. Other relevant results do not affect this metric.",
    "Moving a hit up from position two to one matters more than the same one-rank change far down the list.",
    [
      "Move one answer to the top",
      "Begin with the movable query’s first hit at position four.",
      1,
      "Its reciprocal increases from one quarter to one. The average includes a query that never found a result.",
    ],
    [
      "MRR rewards every relevant item in a ranking.",
      "Only the first relevant result per query contributes, so subsequent useful results have no effect.",
    ],
    [
      "How is a query with no relevant result handled here?",
      "It contributes zero. Keeping it in the average accounts for total failures under this convention.",
    ],
    "Would you choose MRR for a task requiring every relevant document?",
    models["mean-reciprocal-rank"],
    sources[0],
  ),
  lesson(
    "discounted-cumulative-gain",
    "Discounted Cumulative Gain",
    "Discounted cumulative gain sums graded relevance, giving results lower weight at deeper ranks.",
    "The board fixes two relevances, three and one. The higher-grade result moves between ranks, using gains 2^grade−1 divided by log₂(rank+1).",
    "Review rankings when strongly useful answers should appear near the top.",
    "There are five positions and no other relevant items. This uses one specified discount and ideal normalization.",
    "NDCG compares current gain with the best arrangement of those same graded values.",
    [
      "Move the strongest answer toward the first slot",
      "Start with the high-grade result at rank four and the lesser one at rank two.",
      1,
      "The high-grade result gains full weight and the arrangement reaches ideal NDCG because the lesser relevant result is second.",
    ],
    [
      "A lower rank always deducts a fixed amount from gain.",
      "The deduction depends on both the grade and logarithmic position discount.",
    ],
    [
      "Why report normalized DCG as well as DCG?",
      "Normalization uses the best achievable gain for the label set, helping compare rankings with different relevance inventories.",
    ],
    "Which labelling decision would matter most to a graded ranking audit?",
    models["discounted-cumulative-gain"],
    sources[0],
  ),
];
