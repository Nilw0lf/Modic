import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/geology";
export const insight = releaseInsight(labs, sources, {
  slug: "radiometric-half-life-seismic-distance-geology",
  title:
    "From Half-Life to Seismic Distance: Five Ways Geologists Infer What They Cannot See",
  topic: "Systems & climate",
  description:
    "Compare parent decay, earthquake magnitude, seismic arrival gaps, apparent dip and map-scale conversion.",
  intro:
    "A geologist often reads an indirect trace. An isotope ratio contains information about elapsed time under certain conditions. Two arrival times can constrain distance without showing direction. A section through tilted rock can reveal a slope that depends on how the section was cut. Each example separates the observation from the assumptions used to interpret it.",
  takeaway:
    "Name the raw observation, the quantity inferred from it and the conditions that connect them.",
  setup:
    "Start with an ideal population of parent atoms and compare after one and three half-lives. Track the fraction that remains, then ask what extra measurements an actual age estimate would need.",
  analysis: [
    {
      title: "A remaining fraction is evidence under a decay model",
      paragraphs: [
        "Equal intervals halve the amount still present. The model lets you infer elapsed half-lives from a measured fraction only when the starting quantity or a suitable isotope relationship is available. A rock can gain or lose material after formation, changing the observed ratio.",
        "Magnitude similarly compresses a comparison into one scale. A one-unit change translates into a large multiplicative difference under the stated amplitude or energy conventions. What a person feels at a particular location still depends on distance and local conditions.",
      ],
    },
    {
      title: "A timing gap is a distance constraint",
      paragraphs: [
        "A slow and a fast seismic phase accumulate a greater separation over longer ideal paths. Subtract travel times at the same station to remove the unknown origin time from the elementary calculation. The result is a modeled distance, not a direction or a map coordinate.",
        "Compare several stations before interpreting the source position. A simple homogeneous medium gives a useful geometric exercise, while actual observation requires velocity structure, phase identifications and a way to handle inconsistent times.",
      ],
    },
    {
      title: "Direction and scale change what a picture can show",
      paragraphs: [
        "An oblique cut through a bed can show a shallower slope than the steepest possible one. Mark strike on the map and ask which vertical section intersects the bed at its full dip. This check preserves the bed’s orientation while changing the view.",
        "A map scale connects paper distance with horizontal ground distance. A route on steep terrain can travel more than the projected separation. State which measurement the map supports before comparing it with a route length measured on foot.",
      ],
    },
  ],
  checks: [
    "Write the measured and inferred quantities separately.",
    "State which magnitudes are ratios and which are absolute measurements.",
    "Keep wave path assumptions visible.",
    "Label the section direction and map units.",
  ],
  deep: "Radiometric techniques tie observation to a physical clock, but samples also have histories. Mineral growth, alteration and inheritance can start or disturb different clocks at different times. The simple remaining-fraction equation isolates a decay relation and clarifies which additional evidence interpretation requires.",
  reflection:
    "Which inference in the guide would benefit most from a second independent observation?",
  tasks: [
    "Compare after one and three half-lives.",
    "Compare amplitude and energy across the same magnitude gap.",
    "Double an arrival-time gap without changing assumed speeds.",
    "Rotate an oblique section to the direction of true dip.",
    "Compare what four centimetres means at two scales.",
  ],
});
