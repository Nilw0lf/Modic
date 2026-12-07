import { labModel } from "../atlas-labs";
export const models = {
  "type-token-ratio": labModel(
    [["Repeated tokens added", 0, 100, 0]],
    (a) => [
      ["Type–token ratio", 20 / (20 + a)],
      ["Distinct forms", 20, "types"],
      ["Total running words", 20 + a, "tokens"],
    ],
    0,
  ),
  "weighted-edit-distance": labModel(
    [["Substitution cost", 0.5, 5, 1, 0.5]],
    (a) => [
      ["Minimum cost", Math.min(a, 2)],
      ["Delete plus insert", 2],
    ],
    0,
  ),
  "bigram-smoothing": labModel(
    [
      ["Target count out of 10", 0, 10, 0],
      ["Vocabulary size", 2, 24, 4],
    ],
    (a, b) => [
      ["Smoothed continuation probability", (100 * (a + 1)) / (10 + b), "%"],
      ["Raw continuation probability", 10 * a, "%"],
    ],
    0,
  ),
  "surprisal-perplexity": labModel(
    [
      ["First token probability (%)", 1, 100, 50],
      ["Second token probability (%)", 1, 100, 50],
    ],
    (a, b) => [
      ["Two-token perplexity", 100 / Math.sqrt(a * b)],
      ["First-token surprisal", -Math.log2(a / 100), "bits"],
    ],
    0,
  ),
  "herfindahl-word-concentration": labModel(
    [["Most-used word share (%)", 25, 95, 25, 5]],
    (a) => [
      ["Squared-share concentration", (a / 100) ** 2 + (1 - a / 100) ** 2 / 3],
      ["Effective word count", 1 / ((a / 100) ** 2 + (1 - a / 100) ** 2 / 3)],
    ],
    0,
  ),
};
