import { labModel } from "../atlas-labs";
export const models = {
  "trophic-transfer-efficiency": labModel(
    [
      ["Transfer efficiency (%)", 5, 40, 10, 5],
      ["Number of transfers", 1, 4, 3],
    ],
    (a, b) => [
      ["Top-level production", 1000 * (a / 100) ** b, "units"],
      ["Production after first transfer", 10 * a, "units"],
    ],
    0,
  ),
  "exponential-decomposition": labModel(
    [
      ["Elapsed time (months)", 0, 24, 6],
      ["Decay rate per month", 0.05, 0.3, 0.1, 0.05],
    ],
    (a, b) => [
      ["Remaining mass", 100 * Math.exp(-a * b), "g"],
      ["Decomposed mass", 100 * (1 - Math.exp(-a * b)), "g"],
    ],
    0,
  ),
  "species-evenness": labModel(
    [["Largest species share (%)", 34, 94, 34, 2]],
    (a) => [
      [
        "Evenness",
        (-(a / 100) * Math.log(a / 100) -
          (1 - a / 100) * Math.log((1 - a / 100) / 2)) /
          Math.log(3),
      ],
      ["Species richness", 3, "species"],
    ],
    0,
  ),
  "habitat-edge-effect": labModel(
    [
      ["Square side length (m)", 80, 800, 200, 20],
      ["Edge depth (m)", 10, 100, 40, 10],
    ],
    (a, b) => [
      ["Core share", 100 * (Math.max(0, a - 2 * b) / a) ** 2, "%"],
      ["Core area", Math.max(0, a - 2 * b) ** 2 / 10000, "ha"],
    ],
    0,
  ),
  "root-shoot-ratio": labModel(
    [
      ["Root / shoot ratio", 0.1, 3, 0.5, 0.1],
      ["Total dry biomass (g)", 10, 100, 30, 5],
    ],
    (a, b) => [
      ["Root mass", (b * a) / (1 + a), "g"],
      ["Shoot mass", b / (1 + a), "g"],
      ["Root share", (100 * a) / (1 + a), "%"],
    ],
    0,
  ),
};
