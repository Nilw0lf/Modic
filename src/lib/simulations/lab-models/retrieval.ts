import { labModel } from "../atlas-labs";
export const models = {
  "jaccard-similarity": labModel(
    [
      ["Shared elements", 0, 10, 4],
      ["Second set size", 10, 30, 10],
    ],
    (a, b) => [
      ["Jaccard similarity", a / (10 + b - a)],
      ["Union size", 10 + b - a, "elements"],
    ],
    0,
  ),
  "cosine-similarity": labModel(
    [
      ["First coordinate x", 1, 10, 1],
      ["Second coordinate y", 0, 10, 1],
    ],
    (a, b) => [
      ["Cosine similarity", a / Math.hypot(a, b)],
      ["Vector magnitude", Math.hypot(a, b)],
    ],
    0,
  ),
  "tf-idf": labModel(
    [
      ["Documents containing term", 10, 1000, 10, 10],
      ["Occurrences in document", 1, 15, 3],
    ],
    (a, b) => [
      ["TF–IDF weight", b * Math.log(1000 / a)],
      ["Inverse document frequency", Math.log(1000 / a)],
    ],
    0,
  ),
  "mean-reciprocal-rank": labModel(
    [["First relevant result position", 1, 20, 4]],
    (a) => [
      ["Mean reciprocal rank", (1 + 1 / a) / 3],
      ["Movable query score", 1 / a],
    ],
    0,
  ),
  "discounted-cumulative-gain": labModel(
    [["Rank of top-grade item", 1, 5, 4]],
    (a) => [
      [
        "Normalized DCG",
        (7 / Math.log2(a + 1) + 1 / Math.log2(a === 2 ? 4 : 3)) /
          (7 + 1 / Math.log2(3)),
      ],
      [
        "Discounted gain",
        7 / Math.log2(a + 1) + 1 / Math.log2(a === 2 ? 4 : 3),
      ],
    ],
    0,
  ),
};
