import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/oceans";
export const insight = releaseInsight(labs, sources, {
  slug: "spring-neap-tides-coriolis-shallow-water-wave-speed",
  title: "Spring and Neap Tides, Coriolis and Ocean Mixing",
  topic: "Systems & climate",
  description:
    "Compare ideal tidal ranges, latitude effects, long-wave speed, mixed-layer warming and conservative salinity.",
  intro:
    "Ocean measurements combine forcing, movement and storage. Tidal ranges change with the relative phases of lunar and solar influences. An ocean surface layer’s temperature responds to how much water shares the incoming heat. Between them lie moving signals and fluid parcels that travel on very different terms.",
  takeaway:
    "Name whether you are tracking a pattern, a parcel, a flux or a mixture. Each gives a different way to interpret a change across the surface.",
  setup:
    "Combine a unit lunar amplitude with a smaller solar amplitude in the teaching envelope. Vary only their relative phase and inspect why opposition reduces the range without cancelling it.",
  analysis: [
    {
      title: "Why the tide range can grow and shrink with lunar phase",
      paragraphs: [
        "Aligned components increase the envelope amplitude. When the components oppose one another, the remainder depends on the difference of their amplitudes. The prediction concerns an ideal superposition and leaves coastline, bottom shape and local lag unspecified.",
        "The Coriolis parameter is a different geometry effect. It sets a local signed scale in horizontal momentum equations. Crossing the equator reverses its sign, while equal distances north and south retain equal magnitudes under the simplified planetary model.",
      ],
    },
    {
      title: "Travel speed of a crest differs from water motion",
      paragraphs: [
        "The shallow-water expression follows a very long surface wave as a propagating pattern. It does not assign that speed to individual water parcels. This distinction is useful whenever a movement seen on a chart is a movement of phase or shape.",
        "At fixed wavelength the model computes a shorter passage period in deeper water. If a wave enters a different depth while the original period stays fixed, wavelength must change instead. Name which boundary holds constant before transferring the result.",
      ],
    },
    {
      title: "An ocean budget needs a mass or heat capacity denominator",
      paragraphs: [
        "A given heat flux over one day brings the same energy to each square metre in the example. A deeper well-mixed layer stores that energy in more mass, which reduces the modeled rise in its mean temperature.",
        "Salinity mixing needs the quantity of each endmember on one comparable basis. A mass-weighted mean is conservative in the simple ledger. If a third source enters, one salinity value generally will not resolve all unknown source proportions.",
      ],
    },
  ],
  checks: [
    "Read an envelope separately from an individual high tide.",
    "Keep signed latitude and acceleration magnitude distinct.",
    "State whether phase speed or water motion is at issue.",
    "Specify mass fractions when calculating conservative mixing.",
  ],
  deep: "The mixed-layer calculation assumes one depth and one uniform temperature before and after heating. Observations can reveal layering or changing mixed depth. Comparing heat input with measurements at multiple depths adds information that a surface temperature alone cannot supply.",
  reflection:
    "Which field measurement would help tell whether a temperature change came from heat at the surface or water arriving from elsewhere?",
  tasks: [
    "Move the ideal components from alignment to opposition.",
    "Compare two latitudes equally far from the equator.",
    "Quadruple depth and compare propagation speed.",
    "Increase the mixed depth at a fixed net heat flux.",
    "Mix endmembers at a new mass ratio and read salinity.",
  ],
});
