import { labModel } from "../atlas-labs";
export const models = {
  "hookes-law": labModel(
    [
      ["Extension (m)", 0, 0.5, 0.1, 0.05],
      ["Stiffness (N/m)", 20, 200, 100, 10],
    ],
    (a, b) => [
      ["Holding force", a * b, "N"],
      ["Stored energy", (b * a * a) / 2, "J"],
    ],
    0,
  ),
  "simple-pendulum": labModel(
    [
      ["Length (m)", 0.25, 4, 1, 0.25],
      ["Gravity (m/s²)", 2, 20, 9.8, 0.1],
    ],
    (a, b) => [
      ["Period", 2 * Math.PI * Math.sqrt(a / b), "s"],
      ["Frequency", Math.sqrt(b / a) / (2 * Math.PI), "Hz"],
    ],
    0,
  ),
  "centripetal-acceleration": labModel(
    [
      ["Speed (m/s)", 0, 30, 10, 1],
      ["Radius (m)", 5, 100, 20, 5],
    ],
    (a, b) => [
      ["Inward acceleration", (a * a) / b, "m/s²"],
      ["Angular speed", a / b, "rad/s"],
    ],
    0,
  ),
  "angular-momentum-conservation": labModel(
    [
      ["Moment of inertia (kg·m²)", 1, 8, 4, 0.5],
      ["Angular momentum (kg·m²/s)", 4, 24, 12, 1],
    ],
    (a, b) => [
      ["Angular speed", b / a, "rad/s"],
      ["Rotational energy", (b * b) / (2 * a), "J"],
    ],
    0,
  ),
  "terminal-velocity": labModel(
    [
      ["Mass (kg)", 1, 9, 1, 0.5],
      ["Drag factor (kg/m)", 0.05, 0.5, 0.1, 0.05],
    ],
    (a, b) => [
      ["Terminal speed", Math.sqrt((9.81 * a) / b), "m/s"],
      ["Balanced drag", 9.81 * a, "N"],
    ],
    0,
  ),
};
