import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/chemistry";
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
  category: "chemistry",
  title: "Follow chemical amounts and equilibria",
  description:
    "Compare gas compression, light absorption, rates, buffers and dissolved gas.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "boyles-law",
    "Boyle’s Law",
    "Boyle’s law states that ideal-gas pressure is inversely proportional to volume at fixed temperature and amount.",
    "For a sealed ideal gas held at constant temperature, PV stays fixed. Compression increases wall collisions per unit area and time.",
    "Estimate changes across a slow syringe compression with the opening capped.",
    "Temperature stays fixed and the gas is ideal. Rapid heating and leakage are excluded.",
    "The pressure ratio follows reciprocal volume, so equal volume reductions need not give equal pressure changes.",
    [
      "Compress a sealed gas by half",
      "Begin with 2 L and product PV = 200 kPa·L.",
      1,
      "Halving volume raises pressure from 100 to 200 kPa at the fixed temperature.",
    ],
    [
      "The same law applies unchanged during rapid insulated compression.",
      "Fast compression can heat gas. Holding temperature fixed is a defining condition for this curve.",
    ],
    [
      "What is the observable signature of fixed PV?",
      "Multiply each paired pressure and volume. The product should remain consistent across the range within measurement error.",
    ],
    "How could you give a real syringe time to reach thermal equilibrium?",
    models["boyles-law"],
    sources[0],
  ),
  lesson(
    "beer-lambert-law",
    "Beer–Lambert Law",
    "The Beer–Lambert law makes absorbance proportional to optical path length and absorbing concentration in a linear regime.",
    "Absorbance A = εlc is logarithmic. Transmitted fraction is 10⁻ᴬ, so the same concentration increment multiplies transmission.",
    "Design an absorbance comparison for diluted samples in identical cuvettes.",
    "Monochromatic light and a uniform non-scattering solution are assumed. Stray light and concentration-dependent chemistry are omitted.",
    "Follow absorbance on the line and transmission in the readout. Doubling absorbance squares transmission as a fraction.",
    [
      "Double a dilute concentration",
      "Begin at 1 mmol/L with a 1 cm cuvette and coefficient 0.4 per mmol/L·cm.",
      2,
      "Absorbance doubles from 0.4 to 0.8. Transmission falls from about 40% to about 16%.",
    ],
    [
      "Absorbance 0.8 means eighty percent of light is blocked.",
      "Absorbance is a base-ten logarithm. At 0.8 the transmitted fraction is about 0.158.",
    ],
    [
      "Can path length mimic more concentration?",
      "Yes. Doubling path length has the same modeled effect as doubling concentration with the same absorber and wavelength.",
    ],
    "Why might a dilution series help identify instrument saturation?",
    models["beer-lambert-law"],
    sources[0],
  ),
  lesson(
    "arrhenius-equation",
    "Arrhenius Equation",
    "The Arrhenius equation models a rate coefficient as a prefactor times exp(−Ea/RT).",
    "A positive activation energy makes the exponential larger as absolute temperature rises. The board divides by the coefficient at 300 K.",
    "Compare temperature sensitivity of two illustrative reactions without assuming their absolute rates.",
    "Activation energy and prefactor are fixed per curve. Mechanism changes, transport and equilibrium are omitted.",
    "Read a relative rate coefficient, not amount of product or how long a system reaches equilibrium.",
    [
      "Warm a model reaction",
      "Start at 300 K with activation energy 50 kJ/mol.",
      330,
      "The ratio exceeds one. Higher activation energy would make the same warming produce a larger relative change.",
    ],
    [
      "Heating every reaction by the same amount doubles its rate.",
      "The ratio depends on starting temperature and activation energy. A universal doubling rule need not apply.",
    ],
    [
      "Can I recover actual rate from this relative curve alone?",
      "You still need the reference coefficient and a rate law with reactant conditions to infer an actual rate.",
    ],
    "What conditions could make a measured rate depart from Arrhenius behavior?",
    models["arrhenius-equation"],
    sources[0],
  ),
  lesson(
    "henderson-hasselbalch-equation",
    "Henderson–Hasselbalch Equation",
    "The Henderson–Hasselbalch equation expresses the pH of an ideal weak acid–conjugate base pair using pKa and their ratio.",
    "For the chosen base-to-acid ratio, pH = pKa + log₁₀(ratio). A tenfold ratio change moves pH by one unit.",
    "Compare buffer recipes while separating pH from buffering capacity.",
    "Concentration ratios approximate activities. Dilution limits, ionic strength and other equilibria are omitted.",
    "Equal acid and base gives pH equal to pKa. A higher ratio raises pH logarithmically.",
    [
      "Move one pH unit above pKa",
      "Start at equal base and acid with pKa 4.8.",
      10,
      "A tenfold base-to-acid ratio yields pH 5.8 in this ideal comparison.",
    ],
    [
      "The ratio alone tells me how much acid the buffer can absorb.",
      "Total amounts matter for capacity. Identical ratios can describe weak and strong buffers in the everyday capacity sense.",
    ],
    [
      "Does doubling both concentrations change the calculated pH?",
      "It preserves the ratio and hence the ideal pH, although real activity effects could change at higher concentrations.",
    ],
    "When would reporting final pH alone hide a difference between formulations?",
    models["henderson-hasselbalch-equation"],
    sources[0],
  ),
  lesson(
    "henrys-law",
    "Henry’s Law",
    "Henry’s law relates a dissolved gas concentration at equilibrium to its gas-phase partial pressure at fixed temperature in the dilute regime.",
    "Using the concentration-per-pressure convention, C = kP. Changing partial pressure changes equilibrium concentration proportionally.",
    "Separate the equilibrium direction after opening a fizzy drink from how fast bubbles appear.",
    "Temperature and coefficient stay fixed. No reaction, transfer kinetics or nucleation is represented.",
    "The line compares equilibria. A move along it does not specify how quickly a new equilibrium is reached.",
    [
      "Reduce pressure above a liquid",
      "Start at partial pressure 4 bar and coefficient 20 mmol/L/bar.",
      1,
      "The equilibrium concentration drops to one quarter of the original value.",
    ],
    [
      "An observed fast bubble rate is the Henry coefficient.",
      "The coefficient describes equilibrium solubility. Bubble formation depends on kinetics and nucleation as well.",
    ],
    [
      "Do I use total pressure when a mixture is above the liquid?",
      "Use the partial pressure of the gas of interest under the idealized convention used on the board.",
    ],
    "Which change in a drink experiment would primarily alter kinetics?",
    models["henrys-law"],
    sources[0],
  ),
];
