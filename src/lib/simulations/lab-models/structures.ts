import { labModel } from "../atlas-labs";
export const models = {
  "bending-beam-deflection": labModel(
    [
      ["Span (m)", 0.25, 1.5, 0.5, 0.25],
      ["Tip load (N)", 25, 200, 100, 25],
    ],
    (a, b) => [
      ["Tip deflection", (1000 * b * a ** 3) / 6000, "mm"],
      ["Support bending moment", b * a, "N·m"],
    ],
    0,
  ),
  "youngs-modulus": labModel(
    [
      ["Young’s modulus (GPa)", 10, 200, 50, 5],
      ["Applied stress (MPa)", 5, 40, 20, 5],
    ],
    (a, b) => [
      ["Axial extension over 1 m", b / a, "mm"],
      ["Axial strain", b / (10 * a), "%"],
    ],
    0,
  ),
  "bending-section-depth": labModel(
    [["Section depth (mm)", 20, 120, 40, 5]],
    (a) => [
      ["Moment about width axis", (40 * a ** 3) / 12, "mm⁴"],
      ["Moment about perpendicular axis", (a * 40 ** 3) / 12, "mm⁴"],
    ],
    0,
  ),
  "ideal-lever-balance": labModel(
    [["Effort arm (m)", 0.25, 2, 0.5, 0.25]],
    (a) => [
      ["Required effort", 50 / a, "N"],
      ["Load torque", 50, "N·m"],
      ["Effort to load travel ratio", a / 0.25, "×"],
    ],
    0,
  ),
  "euler-buckling": labModel(
    [
      ["Unsupported length (m)", 0.5, 3, 1, 0.25],
      ["Flexural rigidity (N·m²)", 500, 3000, 1000, 250],
    ],
    (a, b) => [["Ideal critical load", (Math.PI ** 2 * b) / (a * a), "N"]],
    0,
  ),
};
