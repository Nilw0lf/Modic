import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/thermal";
export const insight = releaseInsight(labs, sources, {
  slug: "newtons-law-cooling-latent-heat-heat-pump-cop",
  title: "Cooling Curves, Latent Heat and Heat Pump COP",
  topic: "Systems in practice",
  description:
    "Compare cooling rates, mixing, melting, heat delivery and diffusion time with interactive thermal examples.",
  intro:
    "A hot object approaching room temperature, a mixture reaching a common temperature and ice melting each tell a different story about heat. Add a pump moving heat between reservoirs and even the output-to-work ratio needs a different interpretation. Compare the models by asking where energy is stored and what drives its flow.",
  takeaway:
    "Write a boundary and an energy budget first. Then decide whether the desired output is a temperature, phase fraction, time or heat-to-work ratio.",
  setup:
    "Follow the cooling object with the room held at 20°C. Compare the same time intervals early and late, and track the excess relative to the room rather than using a ratio of Celsius temperatures.",
  analysis: [
    {
      title: "An excess temperature can decay by a constant fraction",
      paragraphs: [
        "Cooling slows as the temperature difference shrinks under the model. Equal intervals remove equal fractions of the remaining excess rather than removing the same count of degrees. This is easiest to see by subtracting the environment reading from every observation.",
        "Mixing instead solves for a final temperature from energy conservation. Two water masses can produce the same equilibrium temperature under matched proportions while differing in total thermal capacity. Report the quantities involved whenever that distinction matters.",
      ],
    },
    {
      title: "A phase change can absorb energy without warming the mixture",
      paragraphs: [
        "At the melting point the additional energy changes how much material is liquid. After the solid disappears, heating raises water temperature again. The plateau labels which process carries the supplied energy during coexistence.",
        "A sensor at one position can miss partial melting elsewhere. Compare equilibrium language with mixing time and choose a measurement that would show whether the sample actually shares a temperature.",
      ],
    },
    {
      title: "Heat delivery and thermal response have separate constraints",
      paragraphs: [
        "A heat pump moves heat using work, so heat delivered includes energy taken from the colder reservoir. Its ideal performance ceiling falls when the delivery temperature is pushed farther from the source. Compare delivered heat with work and the required temperature lift together.",
        "Thermal diffusion addresses propagation inside a material. The quadratic length dependence explains why a doubled characteristic thickness can strongly slow the spread of a disturbance. The expression supplies a scaling time rather than a guarantee of equilibrium.",
      ],
    },
  ],
  checks: [
    "Write which systems exchange heat.",
    "Use absolute temperatures in the COP ratio.",
    "Separate phase fraction from temperature.",
    "Compare diffusion lengths and material parameters explicitly.",
  ],
  deep: "A lumped cooling model treats internal diffusion as fast enough for one representative temperature. A thick object or rapidly cooled surface can violate that assumption. Inspect readings at several positions if the model would otherwise collapse a large gradient into a single number.",
  reflection:
    "Which temperatures or material states would you measure before interpreting a flat part of a heating curve?",
  tasks: [
    "Compare equal intervals near the start and later.",
    "Compare equal amounts with a hotter-water majority.",
    "Supply heat through and past a phase-change plateau.",
    "Raise delivery temperature and inspect the ideal COP ceiling.",
    "Double length and measure the square-law time change.",
  ],
});
