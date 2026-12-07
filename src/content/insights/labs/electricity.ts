import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/electricity";

export const electricityInsight = defineLabInsight(labs, sources, {
  slug: "rc-time-constant-transformer-heat-transfer",
  title: "RC Time Constants, Transformer Ratios and Heat Flow",
  topic: "Systems in practice",
  description:
    "Compare a capacitor’s charging curve with steady transformer output and insulating heat flow using units, balance checks and a worked RC example.",
  intro:
    "Calculations about electricity and heat often look similar because each starts by labeling a difference that can drive a response. A voltage difference drives current through a resistor. A temperature gradient drives conducted heat. An ideal transformer instead relates two coil voltages under changing magnetic flux. Identifying the input and the time regime makes each calculation easier to interpret.",
  takeaway:
    "Use a time constant to answer when a response approaches its final value. Use voltage ratios and heat fluxes to answer how large a steady output is under specified boundary conditions.",
  setup:
    "This worked example is an ideal voltage step for a simple filter. Predict the fraction of voltage reached before moving the elapsed-time control. Use millisecond units throughout to compare the time reading with the time constant.",
  sections: [
    {
      title: "A gap that shrinks by a fraction each time",
      paragraphs: [
        "On the charging curve an extra ten milliseconds closes the same fraction of the remaining gap whenever that interval equals the time constant. The absolute change is much larger near the beginning. This makes tolerances about closeness to the final voltage more useful than a claim that the capacitor has finished charging.",
        "In a winding comparison, turns determine the ratio of induced voltage under shared changing flux. If you specify fixed power, secondary current has to adjust inversely with voltage. If instead you specify a load resistance, transferred power will itself respond to the voltage. These are different input contracts.",
      ],
    },
    {
      title: "Follow the energy alongside the force",
      paragraphs: [
        "A magnetic field can bend a point charge’s path. The angle control shows the part of its speed that contributes to magnetic force, while the instantaneous force remains perpendicular to motion. A resulting path can curve without a change in kinetic energy.",
        "A heat flux tells you about energy crossing a unit area each second. The slab experiment changes thermal resistance by changing thickness. Avoid interpreting the output as an energy amount until you have supplied an area and a duration over which the conditions remain roughly steady.",
      ],
    },
    {
      title: "Read temperature differences and temperatures separately",
      paragraphs: [
        "Conduction through a simple slab is proportional to a difference between two surface temperatures. Radiative emission involves absolute temperature. An object can emit radiation strongly even when incoming radiation cancels it in a net budget. Always write which term you compare before transferring a rule between the boards.",
        "The thermal plots treat parameters as constant so you can change each one separately. A real enclosure can exchange energy by several paths at once. Adding those paths makes a combined model more realistic only if every flux is defined on the same area and with a consistent sign.",
      ],
    },
  ],
  deeper:
    "An apparent disagreement about a time constant can come from measuring voltage where the circuit has been loaded by an instrument. Compare where the reading is taken and whether the source, resistance and capacitance are unchanged during measurement. An oscilloscope trace can give a direct estimate of the time constant. First measure the actual final voltage and subtract the initial voltage. Mark the time at which the trace reaches 63.2 percent of that change. Comparing two traces with different resistors works best when both probes and the capacitor remain unchanged.",
  reflection:
    "Which output would help you more when specifying a filter, voltage after a fixed time or time required to reach a tolerance?",
  checks: [
    "Match the stated time regime to the mechanism under discussion.",
    "Label all inputs with consistent electrical or thermal units.",
    "Check whether the quoted power or flux represents total or net exchange.",
    "Identify which coil, surface or circuit node the output describes.",
  ],
  tasks: [
    "Compare one time constant with two.",
    "Check the trade between voltage and current.",
    "Find the angle of peak magnetic force.",
    "Double thickness at fixed temperature difference.",
    "Compare net exchange and emission at 300 and 600 K.",
  ],
});
