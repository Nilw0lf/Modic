import { labModel } from "../atlas-labs";
export const models = {
  "nyquist-aliasing": labModel(
    [
      ["Input frequency (Hz)", 0, 40, 8],
      ["Sample rate (Hz)", 10, 40, 20],
    ],
    (a, b) => [
      ["Aliased frequency", Math.abs(a - b * Math.round(a / b)), "Hz"],
      ["Nyquist boundary", b / 2, "Hz"],
    ],
    0,
  ),
  "decibels-power-ratio": labModel(
    [["Power ratio", 0.1, 20, 1, 0.1]],
    (a) => [
      ["Level difference", 10 * Math.log10(a), "dB"],
      ["Equivalent amplitude ratio at equal impedance", Math.sqrt(a)],
    ],
    0,
  ),
  "quantization-error": labModel(
    [["Bits", 2, 16, 8]],
    (a) => [
      ["Maximum quantization error", 0.5 / 2 ** a],
      ["Number of levels", 2 ** a],
      ["Bin width", 1 / 2 ** a],
    ],
    0,
  ),
  "moving-average-filter": labModel(
    [
      ["Trailing window (samples)", 1, 40, 4],
      ["Input noise SD", 0.5, 5, 2, 0.5],
    ],
    (a, b) => [
      ["Output noise SD", b / Math.sqrt(a)],
      ["Nominal delay", (a - 1) / 2, "samples"],
    ],
    0,
  ),
  "fourier-series-square-wave": labModel(
    [
      ["Odd harmonics", 1, 20, 1],
      ["Phase angle (degrees)", 1, 179, 15],
    ],
    (a, b) => [
      [
        "Reconstructed value",
        (4 / Math.PI) *
          Array.from(
            { length: a },
            (_, i) => Math.sin(((2 * i + 1) * b * Math.PI) / 180) / (2 * i + 1),
          ).reduce((sum, v) => sum + v, 0),
      ],
      ["Target at this phase", 1],
    ],
    0,
  ),
};
