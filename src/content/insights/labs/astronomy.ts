import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/astronomy";

export const astronomyInsight = defineLabInsight(labs, sources, {
  slug: "astronomy-distance-parallax-transits-kepler",
  title: "How Astronomers Infer Planet Sizes, Orbits and Star Distances",
  topic: "Systems in practice",
  description:
    "Work through Kepler’s third law, exoplanet transit depth, stellar parallax, distance modulus and the nearby Hubble–Lemaître relation.",
  intro:
    "Much of astronomy is measurement at a distance. A period, an apparent shift or a flux dip is observable, while the orbital size, star distance or planet radius has to be inferred. Five small models show what assumptions translate one quantity into another and where a second independent observation is needed to resolve ambiguity.",
  takeaway:
    "Name the direct observable and the inferred quantity separately. Check what else must be known before inverting the formula.",
  setup:
    "Set up two ideal orbits around the same star and record the semimajor axis as a size parameter. The comparison keeps the central mass fixed and gives a prediction you can verify with the difference readout.",
  sections: [
    {
      title: "An orbital period and a transit depth measure different things",
      paragraphs: [
        "A planet farther from the same star takes longer to orbit. The square of period grows as the cube of semimajor axis, and a different stellar mass changes that relationship’s scaling. Measuring period does not remove uncertainty about the central mass.",
        "A transit's fractional dip measures the planet’s apparent area relative to its star in the uniform disk model. Turning that depth into an absolute planet radius requires a stellar radius. A small planet across a small star can produce the same fractional dip as a larger planet across a larger star.",
      ],
    },
    {
      title: "Distance from angular displacement versus brightness",
      paragraphs: [
        "Parallax uses geometry. Astronomers look for a periodic displacement tied to the observatory’s change in position, then infer distance from the angular scale. At small parallaxes, measurement uncertainty can be a large fraction of the reading.",
        "The brightness method also needs absolute magnitude or a calibration for it. Dust can make a source look dimmer at a fixed distance. Without accounting for absorption the source may appear farther than it is. Comparing methods can reveal which measured quantity or assumption warrants another check.",
      ],
    },
    {
      title: "When a straight line describes many objects",
      paragraphs: [
        "In the nearby expansion model, the line relates different objects’ separations and recession speeds at a given cosmological scale. It does not track one object moving through time. Small local velocities can distort a slope fitted over a narrow range.",
        "Write the domains carefully. Parallax struggles with growing fractional angle error at large distances, while the simple linear redshift description is limited to its own range. Reliable inference often passes information between methods through overlap rather than applying one estimate to every object.",
      ],
    },
  ],
  deeper:
    "The reciprocal of a noisy positive estimate is generally a biased estimate of the reciprocal quantity. Once the noise is comparable to the parallax, inference needs an observation model and suitable assumptions rather than a direct reciprocal of a possibly negative best fit. Before combining multiple distance estimates, check whether they use independent inputs. A standard-candle calibration anchored by parallax inherits some of that calibration’s uncertainty. Combining both measurements as if they were entirely independent can overstate precision. Record which quantities were shared and which observations provided a new constraint.",
  reflection:
    "Which independent observation would help determine whether a faint object is distant or intrinsically dim?",
  checks: [
    "State whether the distance uses angle, apparent brightness or a recessional measurement.",
    "Check whether a transit depth has been written as a fraction or a percentage.",
    "Keep semimajor axis distinct from instantaneous planet–star separation.",
    "Track stellar and instrument assumptions before converting observables to physical sizes.",
  ],
  tasks: [
    "Use the period result to compare two orbital sizes.",
    "Increase radius ratio and compare the blocked light.",
    "Try two parallax angles and read the inverse distance.",
    "Compare magnitude and relative flux at ten and one hundred parsecs.",
    "Change the expansion slope and compare nearby recession velocities.",
  ],
});
