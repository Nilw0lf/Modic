import { labModel } from "../atlas-labs";
export const models = {
  "keplers-third-law": labModel(
    [
      ["Semimajor axis (AU)", 0.25, 8, 1, 0.25],
      ["Stellar mass (solar masses)", 0.5, 3, 1, 0.25],
    ],
    (a, b) => [["Orbital period", Math.sqrt(a ** 3 / b), "years"]],
    0,
  ),
  "exoplanet-transit-depth": labModel(
    [
      ["Planet / star radius (%)", 1, 25, 5],
      ["Stellar radius (solar)", 0.5, 3, 1, 0.25],
    ],
    (a, b) => [
      ["Transit depth", (a * a) / 100, "%"],
      ["Planet radius", (a * b) / 100, "solar radii"],
    ],
    0,
  ),
  "stellar-parallax": labModel(
    [["Parallax (milliarcseconds)", 10, 200, 100, 5]],
    (a) => [
      ["Distance", 1000 / a, "pc"],
      ["Full annual shift", 2 * a, "mas"],
    ],
    0,
  ),
  "distance-modulus": labModel(
    [
      ["Distance (pc)", 10, 210, 10, 10],
      ["Absolute magnitude", -5, 10, 5],
    ],
    (a, b) => [
      ["Apparent magnitude", b + 5 * Math.log10(a / 10)],
      ["Flux relative to 10 pc", (10 / a) ** 2, "×"],
    ],
    0,
  ),
  "hubble-lemaitre-law": labModel(
    [
      ["Distance (Mpc)", 5, 100, 20, 5],
      ["Expansion rate (km/s/Mpc)", 50, 90, 70],
    ],
    (a, b) => [["Recession speed", a * b, "km/s"]],
    0,
  ),
};
