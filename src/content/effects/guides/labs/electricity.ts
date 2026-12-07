import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/electricity";
export const sources = [
  {
    title: "OpenStax University Physics, Volume 2",
    url: "https://openstax.org/details/books/university-physics-volume-2",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  category: "physics",
  title: "Follow electrical and thermal energy",
  description: "Compare charging, induction, magnetic force and heat transfer.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "rc-time-constant",
    "RC Time Constant",
    "The RC time constant is resistance times capacitance and measures the response time of a first-order circuit.",
    "After an ideal 5 V step, voltage charges toward 5 V exponentially. At one time constant it closes 63.2% of the gap.",
    "Estimate delays in a sensor filter.",
    "An ideal uncharged capacitor and series resistor are assumed. Loading and tolerances are omitted.",
    "Compare elapsed milliseconds to τ. Changing resistance changes voltage at the same elapsed time.",
    [
      "Time a capacitor charge",
      "Begin at 10 ms, with 10 kΩ and a fixed 1 μF capacitor.",
      20,
      "The charge fraction reaches about 86.5% after two time constants.",
    ],
    [
      "One time constant finishes charging.",
      "The remaining gap shrinks exponentially and never disappears exactly in finite time.",
    ],
    [
      "Why does charging slow down as voltage rises?",
      "The remaining voltage difference driving current through the resistor falls, so charging slows.",
    ],
    "What remaining voltage error would count as settled for your sensor?",
    models["rc-time-constant"],
    sources[0],
  ),
  lesson(
    "transformer-turns-ratio",
    "Transformer Turns Ratio",
    "An ideal transformer scales alternating voltage by its ratio of secondary to primary turns.",
    "The coils share changing flux. Voltage per turn matches, and ideal power conservation makes current scale inversely at fixed power.",
    "Estimate secondary voltage from winding counts.",
    "The primary is 12 V and transferred power is 24 W. Real load response, loss and saturation are omitted.",
    "Track whether the higher voltage comes with a lower current at the same power.",
    [
      "Double the winding ratio",
      "Begin with equal numbers of turns.",
      2,
      "The secondary rises from 12 to 24 V while current falls from 2 to 1 A.",
    ],
    [
      "Raising voltage creates additional power.",
      "The ideal device transfers the same power from primary to secondary. Output current adjusts accordingly.",
    ],
    [
      "Can this relation be used for steady DC through a conventional transformer?",
      "Steady DC produces no continuing flux change after transients, so the changing-flux assumption fails.",
    ],
    "What load information would help determine a real transformer’s current?",
    models["transformer-turns-ratio"],
    sources[0],
  ),
  lesson(
    "magnetic-lorentz-force",
    "Magnetic Lorentz Force",
    "The magnetic Lorentz force acts perpendicular to a moving charge’s velocity and the magnetic field.",
    "Its magnitude equals charge magnitude times speed, field strength and the sine of their angle. The force does no work.",
    "Interpret charge deflection in a physics diagram.",
    "A point charge of 1 μC moving at 10 m/s in a uniform static field is assumed.",
    "The force is zero along the field and largest perpendicular to it.",
    [
      "Rotate a moving charge across a field",
      "Use a 0.5 T field and begin with parallel motion.",
      90,
      "At right angles, all of the velocity contributes to the magnetic force.",
    ],
    [
      "Any motion in a magnetic field creates a force.",
      "A parallel velocity has zero cross product with the field, so its magnetic force is zero.",
    ],
    [
      "Can this static magnetic force alone increase speed?",
      "It cannot do work because the force remains perpendicular to the charge’s instantaneous velocity.",
    ],
    "What would you investigate if a charged particle gained kinetic energy?",
    models["magnetic-lorentz-force"],
    sources[0],
  ),
  lesson(
    "fourier-heat-conduction",
    "Fourier’s Law of Heat Conduction",
    "Fourier’s law relates conductive heat flux to the temperature gradient, with heat flowing toward lower temperature.",
    "At steady state through a uniform slab, flux is conductivity times temperature difference divided by thickness.",
    "Compare two thicknesses of wall insulation under equal surface temperatures.",
    "A single slab, one-dimensional flow and fixed 20 K temperature difference are assumed. Air leaks and surface resistance are omitted.",
    "The thicker slab sustains a smaller gradient, lowering flux at fixed conductivity.",
    [
      "Compare two insulating slabs",
      "Start at 0.05 m and conductivity 0.04 W/(m·K).",
      0.1,
      "Doubling thickness halves flux from 16 to 8 W/m².",
    ],
    [
      "Insulation stores the missing heat forever.",
      "In steady state the slab stores no additional heat. It reduces how much energy crosses per unit time.",
    ],
    [
      "How do two layers affect conductive flux?",
      "With the same steady flux crossing both layers, their thermal resistances add before you divide the temperature difference.",
    ],
    "Which parts of a window would violate a uniform-slab assumption?",
    models["fourier-heat-conduction"],
    sources[1],
  ),
  lesson(
    "stefan-boltzmann-law",
    "Stefan–Boltzmann Law",
    "The Stefan–Boltzmann law makes ideal blackbody radiant power per area proportional to the fourth power of absolute temperature.",
    "Emission is εσT⁴ for a fixed gray emissivity ε. Net outward exchange subtracts absorption from a 300 K enclosure.",
    "Distinguish thermal radiation output from net radiative heat loss.",
    "Uniform gray surfaces and a large black enclosure are assumed. Other modes of heat transfer are omitted.",
    "At 300 K net exchange is zero while emitted power remains positive. Check both outputs above that point.",
    [
      "Warm a surface in an ideal enclosure",
      "Begin at the enclosure temperature of 300 K.",
      600,
      "Doubling temperature multiplies emission by sixteen. Net exchange accounts for incoming radiation as well.",
    ],
    [
      "A room-temperature object emits no radiation.",
      "It emits and absorbs radiation. At the same temperature these terms balance in the stipulated enclosure.",
    ],
    [
      "Why must the input be in kelvin?",
      "The fourth-power law uses absolute thermodynamic temperature. Celsius ratios place zero at a different point.",
    ],
    "Which flux would you use to discuss cooling of a surface in a room?",
    models["stefan-boltzmann-law"],
    sources[0],
  ),
];
