import { labModel } from "../atlas-labs";
export const models = {
  "runoff-coefficient": labModel(
    [
      ["Runoff fraction (%)", 0, 100, 30, 5],
      ["Rain depth (mm)", 5, 80, 20, 5],
    ],
    (a, b) => [
      ["Runoff volume per hectare", (a * b) / 10, "m³"],
      ["Rain volume per hectare", 10 * b, "m³"],
    ],
    0,
  ),
  "rational-method-runoff": labModel(
    [
      ["Rain intensity (mm/h)", 10, 100, 30, 5],
      ["Runoff coefficient", 0.1, 0.9, 0.5, 0.1],
    ],
    (a, b) => [["Peak discharge", (a * b) / 360, "m³/s"]],
    0,
  ),
  "stream-mass-balance": labModel(
    [
      ["Tributary flow (m³/s)", 0, 6, 1, 0.5],
      ["Tributary concentration (mg/L)", 0, 80, 40, 5],
    ],
    (a, b) => [
      ["Mixture concentration", (20 + a * b) / (2 + a), "mg/L"],
      ["Transported solute", 20 + a * b, "g/s"],
    ],
    0,
  ),
  "stream-discharge": labModel(
    [
      ["Cross-section area (m²)", 0.5, 10, 2, 0.5],
      ["Mean speed (m/s)", 0.1, 2, 0.5, 0.1],
    ],
    (a, b) => [["Discharge", a * b, "m³/s"]],
    0,
  ),
  "reservoir-residence-time": labModel(
    [
      ["Stored volume (thousand m³)", 1, 40, 10],
      ["Through-flow (m³/day)", 100, 3000, 1000, 100],
    ],
    (a, b) => [
      ["Nominal residence time", (1000 * a) / b, "days"],
      ["Daily volume fraction exchanged", b / (10 * a), "%"],
    ],
    0,
  ),
};
