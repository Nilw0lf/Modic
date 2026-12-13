import { labModel } from "../atlas-labs";
export const models = {
  "escape-velocity": labModel(
    [["Radius from center (km)", 6400, 25600, 6400, 400]],
    (a) => [
      ["Escape speed", Math.sqrt(797200 / a), "km/s"],
      ["Circular speed", Math.sqrt(398600 / a), "km/s"],
    ],
    0,
  ),
  "orbital-specific-energy": labModel(
    [
      ["Speed (km/s)", 0, 16, 8, 0.5],
      ["Radius (km)", 6400, 16000, 8000, 400],
    ],
    (a, b) => [
      ["Specific energy", (a * a) / 2 - 398600 / b, "km²/s²"],
      ["Potential component", -398600 / b, "km²/s²"],
    ],
    0,
  ),
  "lunar-phase-illumination": labModel(
    [["Phase angle at Moon (degrees)", 0, 180, 0, 5]],
    (a) => [
      [
        "Visible disk illuminated",
        50 * (1 + Math.cos((a * Math.PI) / 180)),
        "%",
      ],
    ],
    0,
  ),
  "angular-diameter": labModel(
    [
      ["Distance (m)", 2, 40, 10],
      ["Disk diameter (m)", 0.5, 4, 1, 0.5],
    ],
    (a, b) => [
      ["Angular diameter", (2 * Math.atan(b / (2 * a)) * 180) / Math.PI, "°"],
      ["Small-angle estimate", ((b / a) * 180) / Math.PI, "°"],
    ],
    0,
  ),
  "diffraction-grating-equation": labModel(
    [
      ["Wavelength (nm)", 400, 700, 500, 10],
      ["Requested order", 1, 5, 1],
    ],
    (a, b) => [
      ["First-order angle", (Math.asin(a / 2000) * 180) / Math.PI, "°"],
      ["Largest allowed order", Math.floor(2000 / a)],
      ["Requested order exists (0 or 1)", Number(a * b <= 2000)],
    ],
    0,
  ),
};
