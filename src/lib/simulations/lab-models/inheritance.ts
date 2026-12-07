import { labModel } from "../atlas-labs";
export const models = {
  "mendelian-monohybrid-cross": labModel(
    [
      ["Parent A recessive transmission (%)", 0, 100, 50, 50],
      ["Parent B recessive transmission (%)", 0, 100, 50, 50],
    ],
    (a, b) => [
      ["Recessive homozygotes", (a * b) / 100, "%"],
      ["Heterozygotes", a + b - (2 * a * b) / 100, "%"],
    ],
    0,
  ),
  "incomplete-dominance": labModel(
    [
      ["Parent A transmits allele A (%)", 0, 100, 50, 50],
      ["Parent B transmits allele A (%)", 0, 100, 50, 50],
    ],
    (a, b) => [
      ["AA extreme", (a * b) / 100, "%"],
      ["Aa intermediate", a + b - (2 * a * b) / 100, "%"],
      ["aa extreme", ((100 - a) * (100 - b)) / 100, "%"],
    ],
    0,
  ),
  "independent-assortment": labModel(
    [
      ["Marker A transmitted (%)", 0, 100, 50, 5],
      ["Marker B transmitted (%)", 0, 100, 50, 5],
    ],
    (a, b) => [
      ["Both markers", (a * b) / 100, "%"],
      ["At least one marker", a + b - (a * b) / 100, "%"],
    ],
    0,
  ),
  "genetic-linkage": labModel(
    [["Recombinant fraction (%)", 0, 50, 10, 5]],
    (a) => [
      ["AB parental", (100 - a) / 2, "%"],
      ["ab parental", (100 - a) / 2, "%"],
      ["Ab recombinant", a / 2, "%"],
      ["aB recombinant", a / 2, "%"],
    ],
    0,
  ),
  "x-linked-recessive-inheritance": labModel(
    [
      ["XX parent transmits recessive X (%)", 0, 100, 50, 50],
      ["XY parent’s X carries variant (0 or 1)", 0, 1, 0],
    ],
    (a, b) => [
      ["Among XY offspring", a, "%"],
      ["Among XX offspring", a * b, "%"],
    ],
    0,
  ),
};
