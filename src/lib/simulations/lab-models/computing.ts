import { labModel } from "../atlas-labs";
export const models = {
  "hash-table-load-factor": labModel(
    [
      ["Inserted keys", 1, 64, 8],
      ["Buckets", 4, 40, 16],
    ],
    (a, b) => [
      [
        "Expected assignments beyond first in a bucket",
        a - b * (1 - (1 - 1 / b) ** a),
      ],
      ["Load factor", a / b],
      ["Expected occupied buckets", b * (1 - (1 - 1 / b) ** a)],
    ],
    0,
  ),
  "dynamic-array-amortization": labModel(
    [["Items appended", 1, 64, 16]],
    (a) => [
      [
        "Mean writes and copies per append",
        (a + 2 ** Math.ceil(Math.log2(a)) - 1) / a,
      ],
      ["Allocated capacity", 2 ** Math.ceil(Math.log2(a))],
      [
        "Work of last append",
        a > 1 && Number.isInteger(Math.log2(a - 1)) ? a : 1,
      ],
    ],
    0,
  ),
  "cache-hit-rate": labModel(
    [
      ["Hit rate (%)", 0, 100, 80],
      ["All-in miss time (ms)", 5, 100, 50, 5],
    ],
    (a, b) => [
      ["Mean access time", a / 100 + (1 - a / 100) * b, "ms"],
      ["Misses per 1000 accesses", 10 * (100 - a)],
    ],
    0,
  ),
  "round-robin-scheduling": labModel(
    [
      ["Time quantum (ms)", 1, 40, 20],
      ["Context switch (ms)", 0, 5, 2],
    ],
    (a, b) => [
      ["Fourth job first response", 3 * (a + b), "ms"],
      ["Useful processor time", (100 * a) / (a + b), "%"],
    ],
    0,
  ),
  "linear-search-early-exit": labModel(
    [
      ["Unsuccessful searches (%)", 0, 100, 20, 5],
      ["List length", 2, 100, 20],
    ],
    (a, b) => [
      ["Average comparisons", (a * b) / 100 + ((1 - a / 100) * (b + 1)) / 2],
      ["Worst-case comparisons", b],
    ],
    0,
  ),
};
