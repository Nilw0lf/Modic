import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/chemstates";
export const insight = releaseInsight(labs, sources, {
  slug: "chemical-dilution-limiting-reagent-reaction-quotient-raoult",
  title: "Dilution, Limiting Reagents and Chemical Equilibrium",
  topic: "Systems in practice",
  description:
    "Follow solute amount, stoichiometric limits, first-order rates, reaction direction and vapor composition.",
  intro:
    "Chemistry problems often begin with an amount and end with a concentration, a composition or a statement about direction. The operations connecting those results are different. A dilution preserves solute amount, a reaction transforms it, and a liquid at equilibrium can have a vapor composition unlike its own. These boards let you inspect each ledger before combining them.",
  takeaway:
    "Track what is conserved before reading how fast a change occurs or which direction equilibrium favors.",
  setup:
    "Dilute the same stock amount to two final volumes. Write the stock volume separately from total final volume so the denominator matches the concentration you want.",
  analysis: [
    {
      title: "Dilution and stoichiometry constrain different totals",
      paragraphs: [
        "In an ideal dilution the number of solute units stays fixed. Doubling final volume halves concentration. That arithmetic cannot by itself tell you whether mixing changes the chemical form responsible for a reading.",
        "For a single symbolic reaction, the limiting reagent comes from comparing each supply with the amount consumed per unit product. Additional material stops helping when a different reagent controls the maximum. The plateau represents a structural constraint, not a slow process.",
      ],
    },
    {
      title: "A rate coefficient answers a time question",
      paragraphs: [
        "A first-order rate shrinks with the reactant remaining. Equal time intervals remove equal fractions of a smaller and smaller pool. Recording concentrations at several times lets you compare a straight line in log space with the possibility of a more complicated mechanism.",
        "A reaction quotient compares the current mixture with the equilibrium ratio. Its deviation can indicate favored direction under the chosen assumptions even if completion is extremely slow. An equilibrium benchmark and a time trace can both be necessary to interpret what you see.",
      ],
    },
    {
      title: "Liquid fraction and vapor fraction use different denominators",
      paragraphs: [
        "One volatile component can make up a larger fraction of the vapor than of the starting liquid. Use component partial pressure divided by total vapor pressure for the gas composition. A molecule’s presence in the liquid provides a different observational statement.",
        "For real mixtures inspect whether the ideal proportionality fits the measured range. Temperature, direct interactions and changes in the surrounding system can disturb simple comparisons. Preserve the experimental pressure and temperature conventions before combining numbers from different sources.",
      ],
    },
  ],
  checks: [
    "Separate stock volume, final volume and solute amount.",
    "Compare reagent supply per coefficient.",
    "Use a time series to make rate claims.",
    "Label the phase associated with each composition.",
  ],
  deep: "Holding a constant condition can be an experimental achievement. A sealed system, temperature control or a measurement interval can be needed before a simple ledger applies. Write down how the condition is kept fixed rather than relying on its appearance in the formula.",
  reflection:
    "Which variable in a mixture would you measure again before judging whether you have reached equilibrium?",
  tasks: [
    "Keep the stock amount and vary total volume.",
    "Cross the boundary where extra A stops helping.",
    "Compare equal intervals using the same rate constant.",
    "Find the sign change at the equilibrium ratio.",
    "Compare the two phase compositions at equal liquid shares.",
  ],
});
