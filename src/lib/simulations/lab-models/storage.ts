import { labModel } from "../atlas-labs";
export const models = {
  "b-tree-fanout": labModel(
    [
      ["Internal fan-out", 4, 64, 8, 4],
      ["Stored keys (millions)", 1, 8, 1],
    ],
    (a, b) => [
      [
        "Packed root-to-leaf page count",
        1 +
          Math.ceil(Math.log(Math.ceil((b * 1e6) / 64)) / Math.log(a) - 1e-12),
      ],
    ],
    0,
  ),
  "bandwidth-delay-product": labModel(
    [
      ["Round trip (ms)", 5, 160, 20, 5],
      ["Link rate (Mbps)", 10, 500, 100, 10],
    ],
    (a, b) => [["Ideal in-flight volume", (a * b) / 8, "kB"]],
    0,
  ),
  "transfer-fixed-overhead": labModel(
    [
      ["Payload (MB)", 1, 40, 1],
      ["Steady rate (MB/s)", 10, 100, 50, 5],
    ],
    (a, b) => [
      ["Elapsed time", a / b + 0.08, "s"],
      ["Effective wall-clock rate", a / (a / b + 0.08), "MB/s"],
    ],
    0,
  ),
  "storage-block-fragmentation": labModel(
    [
      ["File size (KiB)", 1, 32, 4],
      ["Block size (KiB)", 2, 16, 4, 2],
    ],
    (a, b) => [
      ["Unused allocated capacity", Math.ceil(a / b) * b - a, "KiB"],
      ["Allocated blocks", Math.ceil(a / b)],
    ],
    0,
  ),
  "decimal-vs-binary-storage": labModel(
    [["Label in decimal GB", 100, 2000, 500, 100]],
    (a) => [
      ["Capacity in GiB", (a * 1e9) / 2 ** 30, "GiB"],
      ["Raw physical bytes", a * 1e9, "bytes"],
    ],
    0,
  ),
};
