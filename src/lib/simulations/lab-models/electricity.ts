import { labModel } from "../atlas-labs";
export const models = {
  "rc-time-constant": labModel(
    [
      ["Elapsed time (ms)", 0, 60, 10],
      ["Resistance (kΩ)", 2, 20, 10],
    ],
    (a, b) => [
      ["Capacitor voltage", 5 * -Math.expm1(-a / b), "V"],
      ["Time constant", b, "ms"],
    ],
    0,
  ),
  "transformer-turns-ratio": labModel(
    [["Secondary / primary turns", 0.25, 4, 1, 0.25]],
    (a) => [
      ["Secondary voltage", 12 * a, "V"],
      ["Secondary current", 2 / a, "A"],
      ["Power", 24, "W"],
    ],
    0,
  ),
  "magnetic-lorentz-force": labModel(
    [
      ["Velocity–field angle (degrees)", 0, 180, 0, 5],
      ["Magnetic field (T)", 0.1, 1, 0.5, 0.1],
    ],
    (a, b) => [
      [
        "Magnetic force",
        10 * b * Math.abs(Math.sin((Math.PI * a) / 180)),
        "μN",
      ],
      ["Transverse speed", 10 * Math.abs(Math.sin((Math.PI * a) / 180)), "m/s"],
    ],
    0,
  ),
  "fourier-heat-conduction": labModel(
    [
      ["Thickness (m)", 0.01, 0.2, 0.05, 0.01],
      ["Conductivity (W/m·K)", 0.02, 0.2, 0.04, 0.01],
    ],
    (a, b) => [
      ["Heat flux", (20 * b) / a, "W/m²"],
      ["Thermal resistance per area", a / b, "m²·K/W"],
    ],
    0,
  ),
  "stefan-boltzmann-law": labModel(
    [
      ["Surface temperature (K)", 200, 1000, 300, 10],
      ["Emissivity", 0.1, 1, 0.8, 0.1],
    ],
    (a, b) => [
      ["Net radiant flux", b * 5.670374419e-8 * (a ** 4 - 300 ** 4), "W/m²"],
      ["Emitted flux", b * 5.670374419e-8 * a ** 4, "W/m²"],
    ],
    0,
  ),
};
