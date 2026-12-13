import { labModel } from "../atlas-labs";
export const models = {
  "newtons-law-of-cooling": labModel(
    [
      ["Elapsed time (min)", 0, 40, 5],
      ["Cooling rate per min", 0.02, 0.2, 0.1, 0.02],
    ],
    (a, b) => [
      ["Object temperature", 20 + 60 * Math.exp(-a * b), "°C"],
      ["Above room temperature", 60 * Math.exp(-a * b), "°C"],
    ],
    0,
  ),
  "thermal-mixing": labModel(
    [
      ["Hot water mass (kg)", 0.5, 4, 1, 0.5],
      ["Cold water mass (kg)", 0.5, 4, 1, 0.5],
    ],
    (a, b) => [
      ["Ideal final temperature", (70 * a + 20 * b) / (a + b), "°C"],
      ["Mass of mixture", a + b, "kg"],
    ],
    0,
  ),
  "latent-heat-melting": labModel(
    [["Supplied heat (kJ)", 0, 500, 167]],
    (a) => [
      ["Liquid fraction", Math.min(100, (100 * a) / 334), "%"],
      ["Water or mixture temperature", Math.max(0, (a - 334) / 4.184), "°C"],
    ],
    0,
  ),
  "heat-pump-cop": labModel(
    [["Hot reservoir (K)", 280, 360, 300, 5]],
    (a) => [
      ["Reversible heating COP", a / (a - 270)],
      ["Temperature lift", a - 270, "K"],
    ],
    0,
  ),
  "thermal-diffusion-timescale": labModel(
    [
      ["Length (cm)", 1, 8, 2, 0.5],
      ["Diffusivity (mm²/s)", 0.5, 4, 1, 0.5],
    ],
    (a, b) => [["Characteristic time", (100 * a * a) / b, "s"]],
    0,
  ),
};
