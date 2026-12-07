import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/atmosphere";

export const atmosphereInsight = defineLabInsight(labs, sources, {
  slug: "air-temperature-pressure-humidity-surface-energy",
  title: "Why Air Cools as It Rises, and How Humidity Changes",
  topic: "Systems & climate",
  description:
    "Compare a rising parcel with its environment, track pressure and dew point, and balance simple sunlight and surface heat budgets.",
  intro:
    "A change in elevation can alter pressure, temperature and humidity together, but their connection depends on the process being described. An unsaturated parcel lifted without heat exchange is one model. A whole isothermal air column in equilibrium is another. Comparing both with a dew-point calculation and a simple surface budget helps stop assumptions from migrating silently between weather questions.",
  takeaway:
    "Distinguish the temperature of a parcel, the temperature profile of its environment, and the temperature used in any pressure or humidity calculation.",
  setup:
    "Begin with two stated temperature profiles that agree at ground level. Raise the parcel one kilometre in the dry model. Compare the parcel and environment readings at the new height, which is the location where their density difference could matter.",
  sections: [
    {
      title: "Parcel cooling and atmospheric pressure are different relations",
      paragraphs: [
        "A lifted unsaturated parcel expands as surrounding pressure falls. Its temperature changes according to the dry adiabatic assumption. The environment has its own separate temperature profile. It can be cooler or warmer than the lifted parcel at the same height.",
        "The isothermal pressure board removes vertical temperature change by assumption and concentrates on hydrostatic balance. At a given temperature, equal height increments cause roughly equal fractional pressure losses. These examples can both be useful even though they deliberately use different thermal assumptions.",
      ],
    },
    {
      title: "Warm air can have lower relative humidity at fixed dew point",
      paragraphs: [
        "Dew point gives a useful handle on actual vapour pressure for the conditions in this board. Raise air temperature and saturation vapour pressure rises. Relative humidity then falls even if the actual vapour pressure remains roughly constant.",
        "Reach the dew point by cooling under those assumptions and the relative humidity approaches one hundred percent. The resulting presence and rate of condensation depend on additional conditions. Compare the ratio with the dew point, especially when deciding whether a change is humidity in the relative or absolute sense.",
      ],
    },
    {
      title:
        "Angle and reflectivity govern different parts of a surface budget",
      paragraphs: [
        "Turning a surface away from the sun reduces projected direct-beam irradiance. It changes where energy falls before the beam’s energy is divided into absorbed and reflected parts. If diffuse skylight matters, normal-angle projection alone is incomplete.",
        "The energy-balance board starts with fixed incoming sunlight and tracks absorbed energy after reflection. Equal outgoing flux gives a zero residual under the chosen conditions. If outgoing flux is allowed to respond to temperature, the resulting balance can move again after the surface heats or cools.",
      ],
    },
  ],
  deeper:
    "Stability depends on a parcel’s path and its relation to the surrounding air. Condensation, mixing and an evolving environment can alter the path. Compare lapse rates as conditional building blocks rather than reading the dry value as the forecast temperature decline for the day. In a stationary temperature profile, comparing observations from two weather stations is generally a comparison of environments. Tracking the evolution of a lifted parcel requires a path model. A thermometer reading at a higher station cannot replace the parcel calculation unless additional conditions connect the two measurements.",
  reflection:
    "What two readings would let you decide whether changing relative humidity reflects warming or a change in water vapour?",
  checks: [
    "Match the profile assumptions to the physical object being described.",
    "Keep the angle measured from the surface normal in solar projection.",
    "Report the dew point alongside temperature in a humidity comparison.",
    "List flux components before interpreting net heat storage.",
  ],
  tasks: [
    "Lift a parcel and compare its cooling with the environment.",
    "Find a height near one scale height and read pressure.",
    "Compare humidity at two temperatures with a fixed dew point.",
    "Rotate a surface by 60 degrees and compare direct irradiance.",
    "Find a value where absorbed and outgoing energy match.",
  ],
});
