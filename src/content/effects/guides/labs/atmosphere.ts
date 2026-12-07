import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/atmosphere";
export const sources = [
  {
    title: "NOAA National Weather Service JetStream",
    url: "https://www.noaa.gov/jetstream/upperair/parcel-theory",
  },
  {
    title: "NASA Earth Observatory, Earth’s energy budget",
    url: "https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  category: "earth",
  title: "Read weather and surface budgets",
  description:
    "Explore air expansion, hydrostatic atmosphere, vapour, solar geometry and storage.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "dry-adiabatic-lapse-rate",
    "Dry Adiabatic Lapse Rate",
    "The dry adiabatic lapse rate is the rate at which an unsaturated air parcel cools while rising adiabatically.",
    "Expansion in lower pressure does work and reduces parcel temperature at about 9.8 K/km under the ideal approximation.",
    "Compare a lifted parcel with an environmental temperature profile in a weather lesson.",
    "The parcel stays unsaturated and exchanges no heat. The environment is a separate fixed 6.5 K/km profile.",
    "Compare the parcel and surroundings at the same height. A parcel can cool while its relative temperature changes even faster.",
    [
      "Raise a dry parcel a kilometre",
      "Start at a shared ground temperature of 20°C.",
      1,
      "At one kilometre the parcel is 10.2°C and the environment 13.5°C in these profiles.",
    ],
    [
      "The atmospheric temperature profile always follows the dry parcel rate.",
      "Environmental lapse rate is an observed profile. The parcel rate describes a particular ideal process.",
    ],
    [
      "Why can saturated air cool more slowly?",
      "Condensation releases latent heat, altering the temperature change relative to dry expansion.",
    ],
    "Would your assumed surface parcel keep rising unaided as it becomes cooler than its surroundings?",
    models["dry-adiabatic-lapse-rate"],
    sources[0],
  ),
  lesson(
    "barometric-formula",
    "Barometric Formula",
    "The isothermal barometric formula gives the equilibrium pressure profile of an ideal atmosphere at uniform temperature.",
    "Hydrostatic balance and the ideal gas law yield exponential pressure decay with scale height RT/(Mg).",
    "Compare ideal pressure changes at different elevations and air temperatures.",
    "Air is isothermal with constant molecular mass and gravity. Real temperature, humidity and weather vary.",
    "A warmer modeled column has a greater scale height. Compare pressure at a fixed altitude while varying temperature.",
    [
      "Climb to one pressure scale height",
      "Start near sea level at 288 K and standard reference pressure.",
      8.5,
      "The pressure is near 37% of the reference at a height close to the scale height.",
    ],
    [
      "Pressure must fall by the same amount every kilometre.",
      "At uniform temperature pressure loses a roughly fixed fraction per equal height increment, so the absolute change shrinks.",
    ],
    [
      "What does the scale height represent?",
      "At one scale height, pressure has fallen to e⁻¹ times its base value under the isothermal assumptions.",
    ],
    "Where would a real vertical temperature profile change your interpretation?",
    models["barometric-formula"],
    sources[2],
  ),
  lesson(
    "relative-humidity",
    "Relative Humidity",
    "Relative humidity is the ratio of actual water vapour pressure to saturation vapour pressure at the same temperature.",
    "At a fixed dew point the vapour pressure is approximately fixed, while saturation pressure rises strongly as air warms.",
    "Explain why cool morning air can have higher relative humidity with the same dew point.",
    "This uses a Magnus approximation over liquid water and keeps temperature at or above the dew point.",
    "An unchanged dew point does not imply unchanged relative humidity. At the dew point the model reaches saturation.",
    [
      "Warm air without adding water vapour",
      "Start at 20°C with a fixed dew point of 10°C.",
      30,
      "Relative humidity drops as saturation vapour pressure rises while actual vapour pressure stays fixed.",
    ],
    [
      "Lower relative humidity proves water vapour left the air.",
      "Warming alone can lower relative humidity at unchanged vapour pressure by increasing the denominator.",
    ],
    [
      "At what temperature is the modeled air saturated?",
      "The temperature equals its dew point when actual and saturation vapour pressures match.",
    ],
    "Why might the air near a cool window reach saturation first?",
    models["relative-humidity"],
    sources[0],
  ),
  lesson(
    "solar-incidence-angle",
    "Solar Incidence Angle",
    "Solar incidence angle describes the angle between incoming sunlight and a surface’s outward normal.",
    "On a flat area the direct beam projects by cos θ. At 60 degrees the same beam is spread over twice the surface area.",
    "Compare illumination of tilted surfaces or changing solar heights.",
    "Direct beam irradiance is specified perpendicular to the beam. Diffuse light, shading and atmospheric path changes are omitted.",
    "The projected irradiance falls as the surface turns away from the incoming beam. Angle is measured from normal.",
    [
      "Turn a panel away from direct sunlight",
      "Begin with the surface right angles to a beam of 800 W/m².",
      60,
      "The projected direct irradiance drops from 800 to 400 W/m².",
    ],
    [
      "At sixty degrees the panel still gets two thirds of its aligned beam.",
      "Projection follows cosine, not the fraction of ninety degrees remaining.",
    ],
    [
      "Why might a shaded panel still receive some light?",
      "Diffuse sky illumination and reflected light can contribute. The model uses direct beam geometry only.",
    ],
    "What would you need to estimate the daily total on a fixed panel?",
    models["solar-incidence-angle"],
    sources[1],
  ),
  lesson(
    "simple-surface-energy-balance",
    "Surface Energy Balance",
    "A surface energy balance accounts for absorbed energy, outgoing fluxes and changes in stored heat.",
    "The ideal board subtracts reflected shortwave and a fixed effective outgoing flux from incoming sunlight. Residual energy changes storage.",
    "Check the sign of a hypothetical surface heat budget after changing reflectivity.",
    "Incoming shortwave is fixed at 350 W/m². Outgoing flux is externally specified, and no temperature response or feedback is solved.",
    "Positive residual means energy accumulation under the selected budget. It is not a modeled temperature change.",
    [
      "Find the reflectivity that balances a budget",
      "Start at reflectivity 0.2 and outgoing energy flux 245 W/m².",
      0.3,
      "At reflectivity 0.3 the surface absorbs 245 W/m², balancing the stipulated outgoing flux.",
    ],
    [
      "Zero net flux means all flux components have vanished.",
      "Equal nonzero inputs and outputs can balance. The surface can still absorb and release large amounts of energy.",
    ],
    [
      "Does the board predict how warm the surface becomes?",
      "No. That requires heat capacity and outgoing fluxes that respond to temperature and other conditions.",
    ],
    "Which missing heat flux might matter on a windy wet surface?",
    models["simple-surface-energy-balance"],
    sources[1],
  ),
];
