import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/astronomy";
export const sources = [
  {
    title: "OpenStax Astronomy 2e",
    url: "https://openstax.org/details/books/astronomy-2e",
  },
  {
    title: "OpenStax University Physics, Volume 3",
    url: "https://openstax.org/details/books/university-physics-volume-3",
  },
];
export const context = {
  category: "astronomy",
  title: "Measure the sky indirectly",
  description:
    "Model orbits, transits, distances and simple cosmological observables.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "keplers-third-law",
    "Kepler’s Third Law",
    "Kepler’s third law relates an orbit’s period squared to the cube of its semimajor axis for a given gravitational mass.",
    "In years and astronomical units for negligible planet mass, period is √(a³/M) with stellar mass in solar masses.",
    "Estimate how long an ideal Earth-like orbit at a different distance would take.",
    "The model assumes an isolated Keplerian two-body system and negligible planet mass.",
    "Doubling distance gives more than double the period. Changing mass changes the scaling coefficient.",
    [
      "Move an orbit to four astronomical units",
      "Begin at 1 AU around a solar-mass star.",
      4,
      "A fourfold semimajor axis yields an eight-year period under these units and assumptions.",
    ],
    [
      "Period is proportional to distance.",
      "The exponent is three halves at fixed central mass, not one.",
    ],
    [
      "Do elliptical orbits use the current distance?",
      "The law uses the semimajor axis, which characterizes orbital size. Instantaneous distance varies around the orbit.",
    ],
    "How would an uncertain stellar mass affect a period estimate?",
    models["keplers-third-law"],
    sources[0],
  ),
  lesson(
    "exoplanet-transit-depth",
    "Exoplanet Transit Depth",
    "Transit depth is the fractional drop in stellar light when a planet passes across the observed stellar disk.",
    "For a uniform disk and complete overlap, the blocked fraction is the squared planet-to-star radius ratio.",
    "Interpret why measuring the stellar size matters when turning transit depth into a planet radius.",
    "The planet is opaque, the star uniform and the transit non-grazing. Limb darkening and blended light are absent.",
    "The drop grows with area, not radius. Equal depth can come from different absolute planet sizes.",
    [
      "Double the radius ratio in a synthetic transit",
      "Begin with a planet radius equal to 5% of its star’s radius.",
      10,
      "The model dip increases from 0.25% to 1% of baseline light.",
    ],
    [
      "A one-percent flux dip means the planet radius is one percent of the star radius.",
      "Area is squared radius, so one percent depth corresponds to a ten-percent radius ratio in the ideal model.",
    ],
    [
      "Can a transit depth by itself give a planet’s mass?",
      "No. Even radius requires stellar-size knowledge. Mass needs independent measurements or model assumptions.",
    ],
    "How might extra unresolved light change the radius you infer?",
    models["exoplanet-transit-depth"],
    sources[0],
  ),
  lesson(
    "stellar-parallax",
    "Stellar Parallax",
    "Stellar parallax is the apparent positional displacement of a nearby star as the observing location changes.",
    "For the annual half-angle in arcseconds, distance in parsecs is 1/p. A more distant star shifts less for the same baseline.",
    "Turn an angular parallax measurement into a teaching distance estimate.",
    "The board uses error-free positive parallaxes. Real faint-star estimates require an uncertainty and selection model.",
    "At tiny angles a given absolute angle error has a much larger distance effect.",
    [
      "Infer distance from a smaller annual shift",
      "Start at a parallax angle of 100 milliarcseconds.",
      50,
      "Halving the angle changes the distance from 10 to 20 parsecs.",
    ],
    [
      "The full six-month shift is the parallax angle in the equation.",
      "The annual parallax convention uses the half-angle corresponding to a one-AU baseline, not the full peak-to-peak shift.",
    ],
    [
      "What if a fitted parallax is negative?",
      "Noise can produce negative estimates. Direct inversion is inappropriate and an observational inference model is needed.",
    ],
    "When would a distance interval be more informative than the inverse point estimate?",
    models["stellar-parallax"],
    sources[0],
  ),
  lesson(
    "distance-modulus",
    "Distance Modulus",
    "Distance modulus is the difference between apparent and absolute astronomical magnitude in the absence of extinction.",
    "Inverse-square light dilution and the logarithmic magnitude scale give m−M = 5 log₁₀(d/10 pc).",
    "Compare how a standard candle’s apparent brightness changes with distance.",
    "An identical source spectrum, Euclidean geometry and no extinction are assumed for the selected examples.",
    "Larger apparent magnitude means a fainter observed source. Brightness relative to ten parsecs drops faster than magnitude changes.",
    [
      "Move a standard candle ten times farther",
      "Start with a source at 10 pc and absolute magnitude five.",
      100,
      "A tenfold distance adds five magnitudes while flux falls to one hundredth.",
    ],
    [
      "A bigger magnitude means a brighter object.",
      "Magnitude runs backward. Increasing apparent magnitude corresponds to lower measured flux.",
    ],
    [
      "Does reddening change this distance estimate?",
      "Uncorrected absorption makes the object appear fainter and can bias distances upward when interpreted as distance alone.",
    ],
    "How would you distinguish a faint nearby object from a luminous distant one?",
    models["distance-modulus"],
    sources[0],
  ),
  lesson(
    "hubble-lemaitre-law",
    "Hubble–Lemaître Law",
    "The Hubble–Lemaître law relates recession speed to distance in a simple low-redshift expansion model.",
    "In the teaching range v = H₀d. A greater separation accumulates more expansion, so the velocity–distance slope is H₀.",
    "Interpret the slope of a nearby-galaxy distance–velocity diagram.",
    "Distances are synthetic. Peculiar motions, measurement errors and high-redshift cosmology are omitted.",
    "Different slopes produce different recession speeds at fixed distance. The line is not a trajectory of a single galaxy through time.",
    [
      "Compare expansion at two distances",
      "Use a benchmark of 70 km/s/Mpc and distance 20 Mpc.",
      40,
      "The modeled recession speed doubles at twice the distance.",
    ],
    [
      "The plotted line proves our galaxy sits at the centre of expansion.",
      "A homogeneous expansion relates separation and recession for any observer following the flow, without a preferred centre in space.",
    ],
    [
      "Why do nearby galaxies scatter around a straight line?",
      "Local gravitational motions and measurement uncertainty can be substantial relative to local expansion speeds.",
    ],
    "Would you estimate a slope from one galaxy or a spread of distances?",
    models["hubble-lemaitre-law"],
    sources[0],
  ),
];
