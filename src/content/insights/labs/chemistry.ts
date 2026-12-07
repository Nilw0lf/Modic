import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/chemistry";

export const chemistryInsight = defineLabInsight(labs, sources, {
  slug: "chemistry-equilibrium-rates-beer-lambert-henry",
  title: "Boyle’s Law, Beer–Lambert and Henry’s Law in Practice",
  topic: "Systems in practice",
  description:
    "Separate gas compression, absorbance, rate constants, buffer pH and equilibrium solubility with five chemistry experiments.",
  intro:
    "Chemistry problems often start from a change in concentration, pressure or temperature. The observable that follows might be a pressure, a fraction of light, a rate coefficient or a final equilibrium composition. This comparison provides a way to identify the mechanism before substituting values. The same operation of doubling an input can have very different consequences on each board.",
  takeaway:
    "Ask whether the output is an equilibrium, the rate of approaching it, or an instrument reading that helps infer concentration.",
  setup:
    "Use a hypothetical capped syringe that can slowly reach room temperature after each adjustment. Plot pressure against volume and then multiply the two readings together to check the stated invariant.",
  sections: [
    {
      title: "Gas compression and optical absorption have different curves",
      paragraphs: [
        "At fixed amount and temperature, halving a gas volume doubles its ideal pressure. Equal volume reductions need not give equal pressure jumps. If the change happens too quickly to exchange heat, the temperature assumption can fail even with a perfectly sealed syringe.",
        "With light absorption, the linear quantity is absorbance. It is the negative base-ten logarithm of the transmitted fraction, so the fraction itself changes multiplicatively. Compare the baseline and adjusted measurements on both scales before comparing the size of each change.",
      ],
    },
    {
      title: "Heating can change a rate without specifying a yield",
      paragraphs: [
        "Arrhenius compares a rate coefficient at two absolute temperatures. It isolates one sensitivity to heating by preserving the activation energy and prefactor. A chemical rate law is still needed to describe what happens at particular concentrations.",
        "Equilibrium concerns the relative amounts that persist after opposing processes balance. A warm reaction can proceed faster and reach a different equilibrium at the same time, but the two effects need their own evidence. A short observation can blend rate and equilibrium into one apparent response.",
      ],
    },
    {
      title: "Ratios require measuring the right numerator",
      paragraphs: [
        "Buffer pH under the simple approximation depends on the base-to-acid ratio. Two preparations can share that ratio while containing very different total quantities available to accept a challenge. When testing capacity, measure what is added and track how the balance shifts.",
        "In Henry’s law the pressure input is the partial pressure of the gas you are following. In a mixed headspace, its partial pressure can change even at constant total pressure. To interpret fizzing after a pressure change separately, record how quickly gas escapes as well as what the model says about final dissolved concentration.",
      ],
    },
  ],
  deeper:
    "A clean optical calibration uses several known concentrations under the same wavelength and path length. Deviations at high readings may be instrumental or chemical. Examine blanks and the range of calibration before extending the line to an unfamiliar solution. One practical way to keep these quantities apart is to record readings at multiple times after a change. A reversible pressure-volume measurement needs time for temperature to settle. A dissolving gas may approach equilibrium slowly. Optical measurements of a reacting solution add another step: check that the detected wavelength gives a usable signal for the species being followed.",
  reflection:
    "What further measurement would separate reaction speed from the final equilibrium in a change you can observe?",
  checks: [
    "Check which variables are held fixed in a named chemical law.",
    "Use partial pressure for the specific gas in a solution equilibrium.",
    "Confirm whether an optical measurement is transmission or log absorbance.",
    "Separate buffer pH from total capacity at that pH.",
  ],
  tasks: [
    "Halve volume and check which quantity stays constant.",
    "Compare absorbance and percent transmission after doubling concentration.",
    "Vary temperature and compare sensitivity at two activation energies.",
    "Set equal and ten-to-one mixtures and compare model pH.",
    "Drop partial pressure and inspect how much equilibrium concentration changes.",
  ],
});
