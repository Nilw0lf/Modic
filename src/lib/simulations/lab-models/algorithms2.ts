import { labModel } from "../atlas-labs";
export const models = {
  "euclidean-algorithm": labModel(
    [
      ["First positive integer", 6, 90, 48],
      ["Second positive integer", 6, 60, 24],
    ],
    (a, b) => [
      [
        "Greatest common divisor",
        (() => {
          let x = a,
            y = b;
          while (y) {
            const r = x % y;
            x = y;
            y = r;
          }
          return x;
        })(),
      ],
      [
        "Remainder divisions",
        (() => {
          let x = a,
            y = b,
            n = 0;
          while (y) {
            const r = x % y;
            x = y;
            y = r;
            n++;
          }
          return n;
        })(),
      ],
    ],
    0,
  ),
  "two-pointer-pair-count": labModel(
    [["Requested pair sum", 2, 23, 11]],
    (a) => [
      [
        "Two-pointer pair checks",
        (() => {
          const xs = [1, 3, 4, 7, 9, 12];
          let l = 0,
            r = xs.length - 1,
            n = 0;
          while (l < r) {
            n++;
            const sum = xs[l] + xs[r];
            if (sum === a) break;
            if (sum < a) l++;
            else r--;
          }
          return n;
        })(),
      ],
      ["Brute-force candidate pairs if fully scanned", 15],
    ],
    0,
  ),
  "run-length-encoding": labModel(
    [["Runs in the same 60-symbol input", 1, 60, 10]],
    (a) => [
      ["Encoded storage", 2 * a, "units"],
      ["Raw size", 60, "units"],
      ["Savings", 60 - 2 * a, "units"],
    ],
    0,
  ),
  "binary-heap-height": labModel(
    [["Heap size", 1, 64, 15]],
    (a) => [
      ["Maximum parent-link depth", Math.floor(Math.log2(a))],
      [
        "Unused positions through deepest level",
        2 ** (Math.floor(Math.log2(a)) + 1) - 1 - a,
      ],
    ],
    0,
  ),
  "nested-loop-triangular-work": labModel(
    [["Records", 2, 100, 10]],
    (a) => [
      ["Unique pair checks", (a * (a - 1)) / 2],
      ["Ordered pair checks", a * (a - 1)],
    ],
    0,
  ),
};
