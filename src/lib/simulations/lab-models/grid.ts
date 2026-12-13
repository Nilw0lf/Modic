import { labModel } from "../atlas-labs";
export const models = {
  "power-vs-energy": labModel(
    [
      ["Run time (hours)", 0, 12, 2, 0.5],
      ["Constant power (kW)", 0.1, 3, 0.5, 0.1],
    ],
    (a, b) => [
      ["Energy used", a * b, "kWh"],
      ["Power draw", b, "kW"],
    ],
    0,
  ),
  "capacity-factor": labModel(
    [["Daily energy (MWh)", 0, 48, 12, 2]],
    (a) => [
      ["Capacity factor", (100 * a) / 48, "%"],
      ["Average power", a / 24, "MW"],
    ],
    0,
  ),
  "battery-round-trip-efficiency": labModel(
    [
      ["Charging energy (kWh)", 0, 40, 10, 2],
      ["Round-trip efficiency (%)", 50, 100, 80, 5],
    ],
    (a, b) => [
      ["Delivered energy", (a * b) / 100, "kWh"],
      ["Cycle energy difference", a * (1 - b / 100), "kWh"],
    ],
    0,
  ),
  "grid-load-factor": labModel(
    [["Daily peak (MW)", 5, 30, 10]],
    (a) => [
      ["Daily load factor", 500 / a, "%"],
      ["Average demand", 5, "MW"],
    ],
    0,
  ),
  "levelized-cost-energy": labModel(
    [
      ["Annual discount (%)", 1, 15, 5],
      ["Annual generation (MWh)", 50, 200, 100, 10],
    ],
    (a, b) => [
      [
        "Levelized cost",
        ((100000 * (a / 100)) / (1 - (1 + a / 100) ** -20) + 3000) / b,
        "units/MWh",
      ],
    ],
    0,
  ),
};
