import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/motion";

export const motionInsight = defineLabInsight(labs, sources, {
  slug: "pendulum-spring-circular-motion-compare",
  title: "Pendulum Period, Hooke’s Law and Circular Motion Explained",
  topic: "Systems in practice",
  description:
    "Compare five motion models, find which quantities scale linearly or quadratically, and reproduce a spring extension calculation.",
  intro:
    "A spring scale, a pendulum and a bicycle rounding a bend all respond to changes you can describe with one or two measurements. Their equations have different shapes because the mechanisms differ. This comparison uses five ideal cases to show how to choose a motion model, identify its inputs and tell a force or an acceleration from the time required to complete a motion.",
  takeaway:
    "Keep track of what is held fixed. Doubling an input can double a spring’s holding force, quadruple a turn’s required acceleration or leave an oscillation period changed by only a square-root factor.",
  setup:
    "Use a hypothetical spring to separate the additional force needed to hold the spring from the accumulated work needed to get there. Before moving the slider, sketch whether force and energy should lie on the same kind of curve.",
  sections: [
    {
      title: "Which quantity changes when a spring stretches?",
      paragraphs: [
        "Force is an instantaneous relationship. If a spring takes ten newtons to hold at one position and twenty at another, neither number gives the full work along the intervening path. You need a record of the force as it changes with extension, or an area under a force-versus-distance graph.",
        "A pendulum answers a different question about time. Gravity can provide the restoring influence without its period being proportional to force alone. In the small-angle limit the unit combination L/g already tells you why a square root is appropriate.",
      ],
    },
    {
      title: "Why direction matters in circular motion",
      paragraphs: [
        "An object moving around a circle at steady speed keeps changing its velocity. The speedometer is insensitive to that directional change. Keeping the radius fixed while doubling speed sharply increases the sideways acceleration required to stay on the curve.",
        "A useful check is to describe the vector before looking at its magnitude. For circular motion the acceleration is inward at each instant, even when it has no tangential component. To discuss what happens when the available inward force runs out, a model of the forces available is also needed.",
      ],
    },
    {
      title: "Choose a measurement before choosing a formula",
      paragraphs: [
        "For spring calibration you might record force versus displacement before and after removing the load. For timing, count several complete cycles and divide the elapsed time by that count. For an object approaching terminal speed, collect several consecutive speed readings to check whether the rate of change is close to zero.",
        "Check which system boundary conserves the quantity in question. A person pulling their arms inward performs internal work while angular momentum can remain steady. The motor or person may add energy even when no external torque is apparent over the measured interval.",
      ],
    },
  ],
  deeper:
    "A proportional fit through the origin commits to zero load at zero extension. A preloaded spring may look linear over a limited range while that origin assumption fails. Record the reference length and compare loading and unloading, especially when the result will be used as a calibration.",
  reflection:
    "Which motion measurement would you record first if you had a video and no force sensor?",
  checks: [
    "Check whether the calculation is a balance, a period or an acceleration.",
    "Write distances in metres before using SI force or energy units.",
    "Compare one changed factor at a time with a pinned reference.",
    "State which ideal assumption would stop working first in your setup.",
  ],
  tasks: [
    "Double the extension and compare force with stored energy.",
    "Quadruple length and measure the model’s change in period.",
    "Compare 10 and 20 m/s at the same radius.",
    "Reduce inertia at fixed angular momentum and compare both outputs.",
    "Compare steady-state speed for a fourfold mass change.",
  ],
});
