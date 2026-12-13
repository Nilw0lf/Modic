import { labModel } from "../atlas-labs";
export const models = {
  "surface-area-volume-scaling": labModel(
    [["Cube side (cm)", 1, 12, 2]],
    (a) => [
      ["Area per volume", 6 / a, "cm⁻¹"],
      ["Area", 6 * a * a, "cm²"],
      ["Volume", a ** 3, "cm³"],
    ],
    0,
  ),
  "polygon-circle-approximation": labModel(
    [["Polygon sides", 3, 60, 6]],
    (a) => [
      ["Polygon area", (a * Math.sin((2 * Math.PI) / a)) / 2],
      ["Polygon perimeter", 2 * a * Math.sin(Math.PI / a)],
      ["Area shortfall", Math.PI - (a * Math.sin((2 * Math.PI) / a)) / 2],
    ],
    0,
  ),
  "vector-projection": labModel(
    [
      ["Angle (degrees)", 0, 180, 60, 5],
      ["Magnitude", 2, 20, 10],
    ],
    (a, b) => [
      ["Signed component", b * Math.cos((a * Math.PI) / 180)],
      ["Cross-axis component", b * Math.sin((a * Math.PI) / 180)],
    ],
    0,
  ),
  "manhattan-vs-euclidean-distance": labModel(
    [
      ["Horizontal displacement", 0, 15, 3],
      ["Vertical displacement", 0, 15, 4],
    ],
    (a, b) => [
      ["Grid distance", a + b],
      ["Straight-line distance", Math.hypot(a, b)],
      ["Extra grid travel", a + b - Math.hypot(a, b)],
    ],
    0,
  ),
  "parabola-curvature": labModel(
    [
      ["Horizontal position", 0, 5, 0, 0.25],
      ["Parabola coefficient", 0.1, 1, 0.5, 0.1],
    ],
    (a, b) => [
      ["Curvature", (2 * b) / (1 + 4 * b * b * a * a) ** 1.5],
      ["Tangent slope", 2 * b * a],
      ["Osculating radius", (1 + 4 * b * b * a * a) ** 1.5 / (2 * b)],
    ],
    0,
  ),
};
