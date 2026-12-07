import { labModel } from "../atlas-labs";
export const models = {
  "boyles-law": labModel(
    [["Gas volume (L)", 0.5, 5, 2, 0.1]],
    (a) => [
      ["Pressure", 200 / a, "kPa"],
      ["Pressure–volume product", 200, "kPa·L"],
    ],
    0,
  ),
  "beer-lambert-law": labModel(
    [
      ["Concentration (mmol/L)", 0, 4, 1, 0.1],
      ["Path length (cm)", 0.5, 3, 1, 0.5],
    ],
    (a, b) => [
      ["Absorbance", 0.4 * a * b],
      ["Transmitted light", 100 * 10 ** (-0.4 * a * b), "%"],
    ],
    0,
  ),
  "arrhenius-equation": labModel(
    [
      ["Temperature (K)", 270, 380, 300, 1],
      ["Activation energy (kJ/mol)", 10, 100, 50, 5],
    ],
    (a, b) => [
      [
        "Rate coefficient relative to 300 K",
        Math.exp(((1000 * b) / 8.314462618) * (1 / 300 - 1 / a)),
        "×",
      ],
    ],
    0,
  ),
  "henderson-hasselbalch-equation": labModel(
    [
      ["Base / acid ratio", 0.1, 10, 1, 0.1],
      ["pKa", 3, 9, 4.8, 0.1],
    ],
    (a, b) => [["Model pH", b + Math.log10(a)]],
    0,
  ),
  "henrys-law": labModel(
    [
      ["Gas partial pressure (bar)", 0, 6, 4, 0.5],
      ["Solubility coefficient (mmol/L/bar)", 5, 40, 20, 5],
    ],
    (a, b) => [["Equilibrium concentration", a * b, "mmol/L"]],
    0,
  ),
};
