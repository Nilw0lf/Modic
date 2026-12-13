import { labModel } from "../atlas-labs";
export const models = {
  "radiometric-half-life": labModel(
    [["Elapsed half-lives", 0, 8, 1, 0.5]],
    (a) => [
      ["Expected parent remaining", 100 * 2 ** -a, "%"],
      ["Expected fraction decayed", 100 * (1 - 2 ** -a), "%"],
    ],
    0,
  ),
  "earthquake-magnitude-ratios": labModel(
    [["Magnitude difference", 0, 3, 1, 0.1]],
    (a) => [
      ["Amplitude ratio", 10 ** a, "×"],
      ["Approximate energy ratio", 10 ** (1.5 * a), "×"],
    ],
    0,
  ),
  "seismic-p-s-arrival": labModel(
    [["Arrival-time gap (s)", 0, 40, 10]],
    (a) => [
      ["Model source distance", a / (1 / 3.5 - 1 / 6), "km"],
      ["P-wave travel time", a / (1 / 3.5 - 1 / 6) / 6, "s"],
    ],
    0,
  ),
  "apparent-dip": labModel(
    [
      ["Section from strike (degrees)", 0, 90, 30, 5],
      ["True dip (degrees)", 10, 75, 40, 5],
    ],
    (a, b) => [
      [
        "Apparent dip",
        (Math.atan(
          Math.tan((b * Math.PI) / 180) * Math.sin((a * Math.PI) / 180),
        ) *
          180) /
          Math.PI,
        "°",
      ],
    ],
    0,
  ),
  "map-scale-ground-distance": labModel(
    [
      ["Scale denominator (thousands)", 10, 100, 25, 5],
      ["Map length (cm)", 1, 20, 4],
    ],
    (a, b) => [["Horizontal ground distance", (a * b) / 100, "km"]],
    0,
  ),
};
