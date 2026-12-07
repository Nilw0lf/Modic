import { labModel } from "../atlas-labs";
export const models = {
  "hydrostatic-pressure": labModel(
    [
      ["Depth (m)", 0, 20, 2],
      ["Fluid density (kg/m³)", 800, 1300, 1000, 10],
    ],
    (a, b) => [
      ["Gauge pressure", (a * b * 9.81) / 1000, "kPa"],
      ["Absolute pressure", 101.325 + (a * b * 9.81) / 1000, "kPa"],
    ],
    0,
  ),
  "poiseuilles-law": labModel(
    [
      ["Tube radius (mm)", 0.5, 2.5, 1, 0.1],
      ["Pressure drop (Pa)", 5, 30, 20, 1],
    ],
    (a, b) => [
      ["Volume flow", ((Math.PI * (a / 1000) ** 4 * b) / 0.008) * 1e6, "mL/s"],
      ["Flow relative to radius 1 mm", a ** 4, "×"],
    ],
    0,
  ),
  "reynolds-number": labModel(
    [
      ["Mean speed (m/s)", 0.02, 1, 0.1, 0.02],
      ["Pipe diameter (mm)", 2, 40, 10],
    ],
    (a, b) => [["Reynolds number", 1000 * a * b]],
    0,
  ),
  "pascals-principle": labModel(
    [
      ["Output / input area", 1, 20, 1],
      ["Input travel (cm)", 5, 40, 20],
    ],
    (a, b) => [
      ["Output force", 50 * a, "N"],
      ["Output travel", b / a, "cm"],
      ["Ideal work", 0.5 * b, "J"],
    ],
    0,
  ),
  "darcys-law": labModel(
    [
      ["Head drop (m)", 0, 1, 0.2, 0.05],
      ["Conductivity (cm/s)", 0.02, 0.2, 0.1, 0.01],
    ],
    (a, b) => [
      ["Specific discharge", (a / 2) * b, "cm/s"],
      ["Hydraulic gradient", a / 2],
    ],
    0,
  ),
};
