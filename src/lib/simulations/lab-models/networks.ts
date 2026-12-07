import { labModel } from "../atlas-labs";
export const models = {
  "network-density": labModel(
    [["Vertices", 4, 18, 5]],
    (a) => [
      ["Density", 1200 / (a * (a - 1)), "%"],
      ["Mean degree", 12 / a, "edges"],
    ],
    0,
  ),
  "local-clustering-coefficient": labModel(
    [["Center’s neighbors", 3, 14, 3]],
    (a) => [
      ["Local clustering", 600 / (a * (a - 1)), "%"],
      ["Neighbor pairs", (a * (a - 1)) / 2],
    ],
    0,
  ),
  "network-betweenness": labModel(
    [["Spokes", 2, 20, 4]],
    (a) => [
      ["Hub betweenness (unordered pairs)", (a * (a - 1)) / 2],
      ["Normalized hub betweenness", 1],
    ],
    0,
  ),
  "network-diameter": labModel(
    [["Vertices", 3, 30, 6]],
    (a) => [
      ["Path diameter", a - 1, "hops"],
      ["Cycle diameter", Math.floor(a / 2), "hops"],
    ],
    0,
  ),
  "cycle-space-rank": labModel(
    [
      ["Extra links requested", 0, 10, 1],
      ["Vertices", 6, 16, 10],
    ],
    (a, b) => [
      ["Cycle dimension", Math.min(a, ((b - 1) * (b - 2)) / 2)],
      ["Total links", b - 1 + Math.min(a, ((b - 1) * (b - 2)) / 2)],
    ],
    0,
  ),
};
