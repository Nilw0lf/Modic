import { labModel, normalCdf } from "../atlas-labs";
export const models = {
  "bottleneck-throughput": labModel(
    [["Middle capacity (jobs/hour)", 4, 26, 8]],
    (a) => [
      ["Line throughput", Math.min(12, a), "jobs/hour"],
      ["Middle capacity unused at ceiling", Math.max(0, a - 12), "jobs/hour"],
    ],
    0,
  ),
  "rolled-throughput-yield": labModel(
    [
      ["First-stage pass (%)", 70, 100, 90],
      ["Each downstream conditional pass (%)", 70, 100, 95],
    ],
    (a, b) => [
      ["Whole-path first-pass yield", a * (b / 100) ** 2, "%"],
      ["Rejected per 1000 entering", 1000 - 10 * a * (b / 100) ** 2],
    ],
    0,
  ),
  "parallel-redundancy-common-cause": labModel(
    [
      ["Individual failure if no shared event (%)", 0, 30, 10],
      ["Shared failure probability (%)", 0, 20, 2],
    ],
    (a, b) => [
      ["System failure", b + (100 - b) * (a / 100) ** 2, "%"],
      ["Independence-only calculation", (a * a) / 100, "%"],
    ],
    0,
  ),
  "three-sigma-control-limits": labModel(
    [
      ["Known process SD", 1, 6, 3],
      ["Limit multiple", 1, 4, 3],
    ],
    (a, b) => [
      ["Upper control limit", 50 + a * b],
      ["Lower control limit", 50 - a * b],
      ["Reading 57 signals (0 or 1)", Number(57 > 50 + a * b)],
    ],
    0,
  ),
  "safety-stock-service-level": labModel(
    [
      ["Safety stock", 0, 80, 0],
      ["Lead-time demand SD", 5, 30, 20],
    ],
    (a, b) => [
      ["Cycle service level", 100 * normalCdf(a / b), "%"],
      ["Reorder point", 100 + a, "units"],
    ],
    0,
  ),
};
