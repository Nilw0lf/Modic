import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/chemstates";
export const sources = [
  {
    title: "OpenStax Chemistry 2e",
    url: "https://openstax.org/details/books/chemistry-2e",
  },
  {
    title: "OpenStax University Physics, Volume 2",
    url: "https://openstax.org/details/books/university-physics-volume-2",
  },
];
export const context = {
  title: "Compare mixtures and reaction paths",
  description: "Work through solutions, stoichiometry and simple rate laws.",
  category: "chemistry",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "solution-dilution",
    "Solution Dilution",
    "Solution dilution lowers concentration by raising total volume while conserving the amount of the solute being followed.",
    "With no loss or reaction, C₁V₁=C₂V₂. The final total volume, including the initial stock, sets the new concentration.",
    "Compare how much stock and solvent are needed for an ideal aqueous dilution.",
    "Stock concentration is fixed at 1 mol/L and volumes are taken as additive. This is abstract arithmetic.",
    "Compare amount of solute with concentration. Changing volume alone leaves the amount intact.",
    [
      "Double a final dilution volume",
      "Start with 20 mL stock and a final volume of 100 mL.",
      200,
      "Total solute stays 20 mmol while concentration halves from 0.2 to 0.1 mol/L.",
    ],
    [
      "Final volume means the volume of solvent added.",
      "Final volume includes the stock and added solvent. Substituting only the solvent gives the wrong denominator.",
    ],
    [
      "Why choose amount as the conserved quantity?",
      "Concentration divides amount by volume and can change whenever that volume changes.",
    ],
    "When might volume additivity fail in a real solution?",
    models["solution-dilution"],
    sources[0],
  ),
  lesson(
    "limiting-reagent",
    "Limiting Reagent",
    "The limiting reagent is the reactant that first runs out if an ideal stoichiometric reaction proceeds to completion.",
    "For the symbolic reaction 2A+B→C, product cannot exceed either nA/2 or nB. Their minimum fixes the theoretical yield.",
    "Identify whether adding one more reactant would increase possible output.",
    "A single ideal reaction goes to completion. Side reactions, rates and reversibility are absent.",
    "A plateau means the other reagent has become limiting at fixed supply.",
    [
      "Add A past the stoichiometric boundary",
      "Begin with four moles A and three moles B.",
      8,
      "The bound rises from two to three moles C, then extra A is left unused.",
    ],
    [
      "The reactant with fewer moles must always be limiting.",
      "Compare moles relative to reaction coefficients. More moles can still be insufficient if more are needed per product.",
    ],
    [
      "Can both reagents limit at once?",
      "At the exact stoichiometric ratio, both are exhausted in the complete model.",
    ],
    "Which reagent would you add if the output stayed flat after adding A?",
    models["limiting-reagent"],
    sources[0],
  ),
  lesson(
    "first-order-reaction",
    "First-Order Reaction Kinetics",
    "A first-order reaction has a consumption rate proportional to the amount or concentration of one reactant under fixed conditions.",
    "Starting at 100% reactant, the remaining fraction is e⁻ᵏᵗ, while the instantaneous consumption rate falls with that fraction.",
    "Read the relationship between a rate constant, fraction remaining and half-life.",
    "One irreversible first-order step is assumed. There is no competing reaction or replenishment.",
    "A constant rate coefficient can coexist with a changing instantaneous reaction rate.",
    [
      "Wait one and then two half-lives",
      "Start at time one with a rate constant near ln 2 per time unit.",
      2,
      "The second interval halves the remaining amount again, leaving roughly a quarter of the starting amount.",
    ],
    [
      "A first-order rate always removes a constant amount each minute.",
      "The rate is proportional to what remains, so constant k corresponds to a constant fractional loss rule.",
    ],
    [
      "What plot would make ideal first-order data linear?",
      "The logarithm of positive concentration versus time is a straight line with slope −k under these assumptions.",
    ],
    "Which early and late measurements would reveal a departure from this law?",
    models["first-order-reaction"],
    sources[0],
  ),
  lesson(
    "reaction-quotient",
    "Reaction Quotient and Equilibrium Direction",
    "A reaction quotient uses current activities in the same ratio used to define an equilibrium constant.",
    "For A ⇌ B here Q=B/A. If Q<K the forward direction is favored thermodynamically under the stipulated conditions, with equality at two.",
    "Distinguish whether a mixture is on the reactant-rich or product-rich side of its equilibrium ratio.",
    "An ideal ratio model at fixed temperature with K=2 is used. The readout gives a relative reaction driving term, not a rate.",
    "The signed logarithm changes sign at Q=K. A zero value is the balance point for this example.",
    [
      "Move a mixture through equilibrium",
      "Start with equal activities for A and B.",
      4,
      "The ratio becomes twice the equilibrium ratio, reversing the signed driving term.",
    ],
    [
      "A large forward driving term specifies a fast reaction.",
      "Thermodynamic direction and activation barriers answer different questions. Kinetics set the timescale.",
    ],
    [
      "What if the measured ratio equals K?",
      "The net thermodynamic driving force vanishes, although forward and reverse microscopic processes can continue.",
    ],
    "Which additional observation would tell you how fast equilibrium is approached?",
    models["reaction-quotient"],
    sources[0],
  ),
  lesson(
    "raoults-law",
    "Raoult’s Law for an Ideal Solution",
    "Raoult’s law gives a component’s equilibrium partial vapor pressure as its liquid mole fraction times its pure vapor pressure.",
    "Total pressure is the sum of both partial pressures. A volatile component can have a larger vapor share than its liquid share.",
    "Compare liquid and vapor composition in a schematic separation example.",
    "An ideal binary liquid and ideal gas are assumed at fixed temperature, with pure vapor pressures of 80 and 20 kPa.",
    "Compare the adjustable mole fraction with the calculated vapor share before interpreting enrichment.",
    [
      "Make the more volatile component half the liquid",
      "Start with 20% of the more volatile component by mole.",
      50,
      "Its vapor share reaches 80% even though its liquid share is only 50%.",
    ],
    [
      "At equilibrium, every component has the same fraction in each phase.",
      "At equilibrium chemical potentials match. Different pure-component vapor pressures can make vapor and liquid composition differ.",
    ],
    [
      "What if the pure vapor pressures match?",
      "In an ideal solution, both vapor shares equal their liquid fractions when the pure vapor pressures are equal.",
    ],
    "Which non-ideal interaction might make the pressure curve nonlinear?",
    models["raoults-law"],
    sources[0],
  ),
];
