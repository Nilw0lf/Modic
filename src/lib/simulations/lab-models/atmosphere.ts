import { labModel } from "../atlas-labs";
export const models = {
  "dry-adiabatic-lapse-rate": labModel(
    [
      ["Height gain (km)", 0, 3, 0, 0.25],
      ["Starting temperature (°C)", 10, 30, 20],
    ],
    (a, b) => [
      ["Parcel temperature", b - 9.8 * a, "°C"],
      ["Environmental temperature", b - 6.5 * a, "°C"],
    ],
    0,
  ),
  "barometric-formula": labModel(
    [
      ["Altitude (km)", 0, 12, 0, 0.5],
      ["Air temperature (K)", 240, 320, 288],
    ],
    (a, b) => [
      [
        "Pressure",
        101.325 * Math.exp((-a * 1000 * 9.80665) / (287.05 * b)),
        "kPa",
      ],
      ["Scale height", (287.05 * b) / 9806.65, "km"],
    ],
    0,
  ),
  "relative-humidity": labModel(
    [
      ["Air temperature (°C)", 15, 40, 20],
      ["Dew point (°C)", 0, 15, 10],
    ],
    (a, b) => [
      [
        "Relative humidity",
        100 *
          Math.exp((17.625 * b) / (243.04 + b) - (17.625 * a) / (243.04 + a)),
        "%",
      ],
      ["Dew-point depression", a - b, "°C"],
    ],
    0,
  ),
  "solar-incidence-angle": labModel(
    [
      ["Angle from normal (degrees)", 0, 90, 0, 5],
      ["Direct beam irradiance", 200, 1000, 800, 50],
    ],
    (a, b) => [
      ["Projected irradiance", b * Math.cos((a * Math.PI) / 180), "W/m²"],
      ["Projected beam fraction", 100 * Math.cos((a * Math.PI) / 180), "%"],
    ],
    0,
  ),
  "simple-surface-energy-balance": labModel(
    [
      ["Reflectivity", 0, 0.9, 0.2, 0.05],
      ["Effective outgoing flux (W/m²)", 150, 320, 245, 5],
    ],
    (a, b) => [
      ["Net storage rate", 350 * (1 - a) - b, "W/m²"],
      ["Absorbed sunlight", 350 * (1 - a), "W/m²"],
    ],
    0,
  ),
};
