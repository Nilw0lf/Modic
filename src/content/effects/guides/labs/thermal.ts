import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/thermal";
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
  title: "Track heat and energy transfers",
  description:
    "Explore cooling, mixing, phases, engines and conduction dynamics.",
  category: "physics",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "newtons-law-of-cooling",
    "Newton’s Law of Cooling",
    "Newton’s law models heat exchange rate as proportional to the temperature difference from the surroundings.",
    "With constant exchange and heat capacity, excess temperature decays as e⁻ᵏᵗ. This board starts at 80°C in a 20°C room.",
    "Compare how far a hot object moves toward room temperature in successive intervals.",
    "The object is internally uniform and the surroundings and coefficient stay fixed.",
    "Equal time intervals multiply the excess by the same factor while absolute changes shrink.",
    [
      "Compare a hot object at two times",
      "Begin five minutes into cooling with rate 0.1 per minute.",
      10,
      "The remaining difference at ten minutes is about 36.8% of the initial difference.",
    ],
    [
      "The temperature falls by a fixed number of degrees each minute.",
      "The slope depends on the remaining excess, so the fall slows with time.",
    ],
    [
      "Why might the model fail for a very hot object?",
      "Radiation, changes in convection and internal gradients can make fixed proportional exchange inaccurate.",
    ],
    "What would you measure before assigning one coefficient to an entire cooling curve?",
    models["newtons-law-of-cooling"],
    sources[0],
  ),
  lesson(
    "thermal-mixing",
    "Thermal Mixing and Heat Capacity",
    "Thermal mixing combines energy changes until an isolated mixture reaches a common final temperature.",
    "For hot and cold water with equal specific heat, the equilibrium is the mass-weighted mean of initial temperatures.",
    "Estimate a measured mixing temperature after accounting for unequal amounts.",
    "Water starts at 70°C and 20°C. The cold mass is adjustable and heat loss or phase change is omitted.",
    "Final temperature moves toward the starting temperature of the larger mass contribution.",
    [
      "Use twice as much hot water",
      "Begin with equal amounts of one kilogram each.",
      2,
      "The mixture moves from 45°C to about 53.3°C.",
    ],
    [
      "Mixing always gives the arithmetic midpoint of temperatures.",
      "Equal heat capacities give a midpoint. With the same material, unequal masses change the weights.",
    ],
    [
      "How would a cold container enter the energy balance?",
      "Its heat capacity and starting temperature add another energy term, usually lowering the final temperature in this setup.",
    ],
    "Where would a thermometer placed immediately after pouring misrepresent the equilibrium?",
    models["thermal-mixing"],
    sources[0],
  ),
  lesson(
    "latent-heat-melting",
    "Latent Heat of Melting",
    "Latent heat is energy absorbed during a phase transition without raising equilibrium temperature while both phases coexist.",
    "At 0°C one kilogram of ice uses roughly 334 kJ to melt. Further input warms the water in the piecewise model.",
    "Read an energy budget through a melting plateau.",
    "The material is pure water at standard pressure. The sample starts at the melting point and is internally equilibrated.",
    "Compare liquid fraction with temperature before and after melt completion.",
    [
      "Cross the melting plateau",
      "Begin after providing 167 kJ to one kilogram of starting ice.",
      400,
      "The first 334 kJ completes melting. The extra energy then raises the liquid temperature.",
    ],
    [
      "Adding heat necessarily raises temperature at once.",
      "During coexistence at fixed pressure, absorbed energy changes phase fraction while the equilibrium temperature stays at the transition.",
    ],
    [
      "What if the sample starts below zero Celsius?",
      "Include sensible heating of ice to the melting point before latent energy begins to change the phase fraction.",
    ],
    "What measurements could reveal incomplete mixing during a real melt?",
    models["latent-heat-melting"],
    sources[0],
  ),
  lesson(
    "heat-pump-cop",
    "Heat Pump Coefficient of Performance",
    "Heating coefficient of performance compares heat delivered to work supplied from outside a heat pump.",
    "For a reversible device between two reservoirs, COP is Th/(Th−Tc) on an absolute temperature scale.",
    "Explain why raising the delivery temperature can lower ideal performance.",
    "The cold reservoir temperature is fixed at 270 K. The graph is a reversible upper bound and omits real cycling and losses.",
    "A COP above one means the delivered heat includes energy taken from the cold side.",
    [
      "Increase the required temperature lift",
      "Start with a 300 K hot reservoir.",
      330,
      "The ideal COP falls from ten to 5.5 as the temperature difference doubles and the numerator changes.",
    ],
    [
      "A COP above one violates energy conservation.",
      "Delivered heat equals supplied work plus heat moved from the cold reservoir, so the ratio can exceed one.",
    ],
    [
      "Is COP the same as an engine efficiency?",
      "No. They refer to different energy outputs and devices. Their denominators and thermodynamic roles differ.",
    ],
    "Would changing heat delivery temperature change indoor needs as well as machine performance?",
    models["heat-pump-cop"],
    sources[0],
  ),
  lesson(
    "thermal-diffusion-timescale",
    "Thermal Diffusion Timescale",
    "Thermal diffusion timescale estimates how long a temperature disturbance takes to spread across a characteristic distance.",
    "The scale L²/α comes from the thermal diffusion equation, so doubling length multiplies this timescale by four.",
    "Compare how rapidly similarly shaped material samples respond across their thickness.",
    "It is a dimensional timescale, not an exact time to equilibrium. Shape, boundary conditions and chosen tolerance affect the coefficient.",
    "The value increases with square distance and decreases with thermal diffusivity.",
    [
      "Compare two diffusion lengths",
      "Use a two-centimetre length and diffusivity 1 mm² per second.",
      4,
      "Doubling the distance increases the characteristic time from 400 to 1600 seconds.",
    ],
    [
      "Heat takes twice as long to diffuse twice as far.",
      "The characteristic distance grows like the square root of time for ideal diffusion.",
    ],
    [
      "Does this scale tell me the actual surface temperature after one minute?",
      "No. A temperature prediction needs initial and boundary conditions as well as the material parameter.",
    ],
    "Which length would dominate in a thin plate cooled on its faces?",
    models["thermal-diffusion-timescale"],
    sources[0],
  ),
];
