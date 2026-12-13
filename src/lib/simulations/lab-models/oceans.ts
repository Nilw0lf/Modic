import { labModel } from "../atlas-labs";
export const models = {
  "spring-neap-tides": labModel(
    [
      ["Relative phase (degrees)", 0, 180, 0, 5],
      ["Solar amplitude relative to lunar", 0.1, 0.8, 0.45, 0.05],
    ],
    (a, b) => [
      [
        "Combined amplitude",
        Math.sqrt(1 + b * b + 2 * b * Math.cos((a * Math.PI) / 180)),
      ],
      [
        "Peak-to-trough range proxy",
        2 * Math.sqrt(1 + b * b + 2 * b * Math.cos((a * Math.PI) / 180)),
      ],
    ],
    0,
  ),
  "coriolis-parameter": labModel(
    [
      ["Latitude (degrees)", -90, 90, 30, 5],
      ["Horizontal speed (m/s)", 1, 30, 10],
    ],
    (a, b) => [
      [
        "Coriolis parameter",
        2 * 7.292115e-5 * Math.sin((a * Math.PI) / 180),
        "s⁻¹",
      ],
      [
        "Acceleration magnitude",
        Math.abs(2 * 7.292115e-5 * b * Math.sin((a * Math.PI) / 180)),
        "m/s²",
      ],
    ],
    0,
  ),
  "shallow-water-wave-speed": labModel(
    [["Depth (m)", 500, 5000, 1000, 500]],
    (a) => [
      ["Wave phase speed", Math.sqrt(9.81 * a), "m/s"],
      [
        "Passage period at 200 km wavelength",
        200000 / Math.sqrt(9.81 * a) / 60,
        "min",
      ],
    ],
    0,
  ),
  "mixed-layer-warming": labModel(
    [
      ["Mixed depth (m)", 5, 100, 10, 5],
      ["Net heat flux (W/m²)", 0, 300, 100, 10],
    ],
    (a, b) => [
      ["Daily warming", (86400 * b) / (1025 * 3990 * a), "K"],
      ["Heat added per day", (86400 * b) / 1e6, "MJ/m²"],
    ],
    0,
  ),
  "conservative-salinity-mixing": labModel(
    [["Low-salinity endmember by mass (%)", 0, 100, 20, 5]],
    (a) => [["Mixed salinity", 35 - 0.3 * a, "g/kg"]],
    0,
  ),
};
