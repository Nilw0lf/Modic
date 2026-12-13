import { labModel } from "../atlas-labs";
export const models = {
  "solution-dilution": labModel(
    [
      ["Final volume (mL)", 50, 250, 100, 10],
      ["Stock volume (mL)", 5, 40, 20, 5],
    ],
    (a, b) => [
      ["Final concentration", b / a, "mol/L"],
      ["Solute amount", b, "mmol"],
      ["Added solvent under additivity", a - b, "mL"],
    ],
    0,
  ),
  "limiting-reagent": labModel(
    [
      ["A initially (mol)", 0, 14, 4],
      ["B initially (mol)", 1, 6, 3],
    ],
    (a, b) => [
      ["Maximum C", Math.min(a / 2, b), "mol"],
      ["A remaining", a - 2 * Math.min(a / 2, b), "mol"],
      ["B remaining", b - Math.min(a / 2, b), "mol"],
    ],
    0,
  ),
  "first-order-reaction": labModel(
    [
      ["Elapsed time", 0, 6, 1, 0.1],
      ["Rate constant", 0.1, 1.5, 0.7, 0.1],
    ],
    (a, b) => [
      ["Reactant remaining", 100 * Math.exp(-a * b), "%"],
      [
        "Instantaneous consumption",
        100 * b * Math.exp(-a * b),
        "percentage points per time",
      ],
      ["Half-life", Math.log(2) / b, "time units"],
    ],
    0,
  ),
  "reaction-quotient": labModel(
    [["Current activity ratio B/A", 0.25, 6, 1, 0.25]],
    (a) => [
      ["ln of Q divided by K", Math.log(a / 2)],
      ["Ratio relative to K", a / 2, "×"],
    ],
    0,
  ),
  "raoults-law": labModel(
    [["More volatile liquid component (%)", 0, 100, 20, 5]],
    (a) => [
      ["Total vapor pressure", 20 + 0.6 * a, "kPa"],
      ["More volatile vapor component", (80 * a) / (20 + 0.6 * a), "%"],
    ],
    0,
  ),
};
