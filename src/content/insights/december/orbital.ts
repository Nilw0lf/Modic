import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/orbital";
export const insight = releaseInsight(labs, sources, {
  slug: "escape-velocity-orbital-energy-lunar-phase-angle",
  title: "Escape Velocity, Orbital Energy and the Geometry of the Sky",
  topic: "Systems in practice",
  description:
    "Compare escape with orbital speed, identify the signed energy boundary, and separate lunar illumination, angular size and spectra.",
  intro:
    "An object’s path, the Moon’s appearance and the apparent width of a planet can all depend on geometry. In orbital calculations, energy relates motion to gravitational potential. In observations, angles reveal what portion of a lit or projected surface is visible. These examples let you compare results without treating all astronomical quantities as distances.",
  takeaway:
    "Write down the direction and origin of each distance or angle before interpreting the result.",
  setup:
    "Compare escape and circular speeds at two radii in the ideal Earth model. Both expressions start at the center, use the same mass parameter and omit atmosphere and propulsion.",
  analysis: [
    {
      title: "Escape speed and circular speed share their radial scaling",
      paragraphs: [
        "Both become smaller farther from a fixed mass, with a constant ratio under the model. A vehicle that keeps adding energy experiences a different problem from an object assigned one starting speed and left to coast.",
        "Specific orbital energy makes the ideal escape boundary visible. Below zero the orbit stays bound if it avoids collision. Angular momentum and direction still matter, so negative energy does not give a unique path or guarantee a circular orbit.",
      ],
    },
    {
      title: "A half-lit disk can be a quarter phase",
      paragraphs: [
        "Illumination counts the fraction of the observed disk that is sunlit. The quarter label refers to a part of the cycle. At the right phase angle, half of what is visible is bright. Earth’s shadow is needed to explain an eclipse, not the regular phase pattern.",
        "Try drawing the Sun, Moon and observer before labeling any angle. The angle at the Moon governs phase in this model. An observational elongation measured at Earth is a different angle in the triangle.",
      ],
    },
    {
      title: "Angle alone hides distance and wavelength information",
      paragraphs: [
        "A physically large object far away can take up the same angle as a smaller nearby one. To recover size you need distance or some other calibrated relation. Report whether you used an exact angle or a small-angle approximation.",
        "A grating turns a wavelength difference into an angular difference because the path condition changes. The highest possible order can drop at a longer wavelength even as the lowest bright feature moves farther from the center. The equation predicts directions rather than detected intensities.",
      ],
    },
  ],
  checks: [
    "Measure orbital radius from the center.",
    "Keep energy and orbital direction as separate inputs.",
    "Label the vertex of a phase angle.",
    "Distinguish order limits from observed fringe brightness.",
  ],
  deep: "The apparent size example uses a facing flat disk. Other objects require their own projection geometry, and astronomical measurements also involve atmosphere, instrument response and inference about distance. An ideal angular expression is a baseline for deciding which extra observation matters most.",
  reflection:
    "Which quantity could two objects share on the sky despite being physically very different?",
  tasks: [
    "Double orbital radius and compare circular and escape speeds.",
    "Vary speed through the bound-orbit energy boundary.",
    "Set the phase angle to 90 degrees and read lit fraction.",
    "Compare exact and small-angle size at two distances.",
    "Increase wavelength and compare angle and available orders.",
  ],
});
