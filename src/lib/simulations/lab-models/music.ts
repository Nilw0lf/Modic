import { labModel } from "../atlas-labs";
export const models = {
  "equal-temperament": labModel(
    [["Semitones above reference", 0, 24, 0]],
    (a) => [
      ["Pitch frequency", 440 * 2 ** (a / 12), "Hz"],
      ["Frequency ratio", 2 ** (a / 12), "×"],
    ],
    0,
  ),
  "musical-beats": labModel(
    [["Second tone offset (Hz)", -10, 10, 3]],
    (a) => [
      ["Beat rate", Math.abs(a), "Hz"],
      ["Second frequency", 440 + a, "Hz"],
    ],
    0,
  ),
  "cents-pitch-ratio": labModel(
    [["Upper-to-reference frequency ratio", 0.5, 2, 1, 0.01]],
    (a) => [
      ["Interval", 1200 * Math.log2(a), "cents"],
      ["Difference from unison", 100 * (a - 1), "%"],
    ],
    0,
  ),
  "polyrhythm-alignment": labModel(
    [
      ["Pulses in first pattern", 2, 12, 3],
      ["Pulses in second pattern", 2, 12, 4],
    ],
    (a, b) => [
      [
        "Shared attacks per loop",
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
    ],
    0,
  ),
  "rhythmic-swing-ratio": labModel(
    [
      ["Long-to-short ratio", 1, 3, 1, 0.1],
      ["Tempo (BPM)", 60, 200, 120, 5],
    ],
    (a, b) => [
      ["First onset gap", ((60000 / b) * a) / (1 + a), "ms"],
      ["Second onset gap", 60000 / b / (1 + a), "ms"],
    ],
    0,
  ),
};
