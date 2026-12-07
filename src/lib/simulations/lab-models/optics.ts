import { labModel } from "../atlas-labs";
export const models = {
  "thin-lens-equation": labModel(
    [["Object distance (cm)", 11, 60, 30]],
    (a) => [
      ["Image distance", (10 * a) / (a - 10), "cm"],
      ["Signed magnification", -10 / (a - 10), "×"],
    ],
    0,
  ),
  "single-slit-diffraction": labModel(
    [
      ["Slit width (μm)", 20, 200, 100, 5],
      ["Wavelength (nm)", 400, 700, 500, 10],
    ],
    (a, b) => [
      ["First minimum angle", (Math.asin(b / (1000 * a)) * 180) / Math.PI, "°"],
      [
        "Central width on 1 m screen",
        2000 * Math.tan(Math.asin(b / (1000 * a))),
        "mm",
      ],
    ],
    0,
  ),
  "malus-law": labModel(
    [
      ["Axis angle (degrees)", 0, 90, 0, 5],
      ["Input intensity (relative)", 20, 100, 100, 5],
    ],
    (a, b) => [
      ["Transmitted intensity", b * Math.cos((a * Math.PI) / 180) ** 2],
      ["Transmission", 100 * Math.cos((a * Math.PI) / 180) ** 2, "%"],
    ],
    0,
  ),
  "rayleigh-criterion": labModel(
    [
      ["Aperture (mm)", 50, 300, 100, 10],
      ["Wavelength (nm)", 400, 700, 550, 10],
    ],
    (a, b) => [
      ["Angular separation", ((1.22 * b) / (a * 1e6)) * 206264.806, "arcsec"],
    ],
    0,
  ),
  "wiens-displacement-law": labModel(
    [["Temperature (K)", 1000, 10000, 3000, 100]],
    (a) => [
      ["Peak wavelength", 2897.771955 / a, "μm"],
      ["Flux relative to 3000 K", (a / 3000) ** 4, "×"],
    ],
    0,
  ),
};
