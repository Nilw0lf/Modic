import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/structures";
export const sources = [
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
  {
    title: "OpenStax Calculus, Volume 1",
    url: "https://openstax.org/details/books/calculus-volume-1",
  },
];
export const context = {
  title: "Load a beam or lever",
  description: "Compare bending, stress, stiffness and mechanical advantage.",
  category: "physics",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "bending-beam-deflection",
    "Cantilever Beam Deflection",
    "Cantilever tip deflection measures how far a fixed-free beam moves under a specified load.",
    "For a small elastic deflection under a point tip load, FL³/(3EI) sets the displacement. Length enters cubically.",
    "Compare two supported shelf-like members under identical hypothetical loads.",
    "Uniform beam, small deflection, rigid support and fixed flexural rigidity of 2000 N·m² are assumed.",
    "Compare the displaced distance at equal tip force. It grows quickly with span.",
    [
      "Double a loaded cantilever’s span",
      "Start at a half-metre span with 100 N applied at the tip.",
      1,
      "The ideal deflection grows eightfold while the load stays the same.",
    ],
    [
      "A beam twice as long deflects twice as far.",
      "For this load and support arrangement, increasing span also changes the bending moment profile and its lever arms.",
    ],
    [
      "Would a load spread along the beam follow the same tip formula?",
      "No. Load distribution changes the bending moment profile and needs its own expression.",
    ],
    "Who would need to verify boundary conditions before using this with a real structure?",
    models["bending-beam-deflection"],
    sources[0],
  ),
  lesson(
    "youngs-modulus",
    "Young’s Modulus",
    "Young’s modulus is the ratio of axial stress to axial strain in the linear elastic regime.",
    "A higher modulus means less strain for the same stress. Strain times original length gives elongation.",
    "Compare stiffness of candidate materials without confusing it with failure strength.",
    "Uniform tension, initial length one metre and linear material response are assumed.",
    "The extension is derived from the axial strain, with GPa and MPa converted first.",
    [
      "Compare equal stresses in two materials",
      "Start at modulus 50 GPa and stress 20 MPa.",
      100,
      "Twice the modulus gives half the strain and extension.",
    ],
    [
      "A higher modulus always means higher breaking stress.",
      "Modulus describes initial stiffness. Failure strength is a separate material property measured under defined loading.",
    ],
    [
      "Would a shorter bar show the same extension?",
      "At the same stress it can have the same strain, but a shorter reference length produces less extension.",
    ],
    "Which variable changes when you replace material while preserving geometry?",
    models["youngs-modulus"],
    sources[0],
  ),
  lesson(
    "bending-section-depth",
    "Beam Section Depth and Inertia",
    "The second moment of area measures how cross-sectional area is distributed about a bending axis.",
    "For a rectangle of width b and depth h, centroidal I is bh³/12. Rotating an unequal section changes which dimension is cubed.",
    "Explain why rotating a rectangular member changes bending stiffness.",
    "Geometry is rectangular and the axes pass through its centroid. No loading or buckling is calculated.",
    "Compare the values about two perpendicular axes for the same section.",
    [
      "Turn a nominal 40-by-80 section",
      "Start at a height of 40 mm with width held at 40 mm.",
      80,
      "At 80 mm depth the main moment is four times the rotated one.",
    ],
    [
      "Rotating a section never changes stiffness because area stays constant.",
      "Bending depends on where area lies relative to the axis. Orientation can change its moment without changing area.",
    ],
    [
      "Why are the moments equal for a square?",
      "Swapping width and height gives identical geometry and identical second moments.",
    ],
    "Which bending direction matters in your example?",
    models["bending-section-depth"],
    sources[0],
  ),
  lesson(
    "ideal-lever-balance",
    "Lever and Torque Balance",
    "A lever balances when the signed torques around its pivot add to zero.",
    "For perpendicular forces, force times arm length gives torque. A longer effort arm lowers the effort needed for a given load torque.",
    "Place the pivot to trade movement range for force in a teaching example.",
    "A rigid massless lever and fixed 200 N load at a 0.25 m arm are assumed.",
    "Equal torques can arise from different forces because the distances differ.",
    [
      "Move the effort farther from the pivot",
      "Begin with a 0.5 m effort arm.",
      1,
      "Doubling effort arm halves the required effort. A small rotation also doubles the effort’s travel for the same load travel.",
    ],
    [
      "An ideal lever creates additional work.",
      "Reduced input force is exchanged for greater input travel under the same rotation.",
    ],
    [
      "What if a force pulls at an angle?",
      "Use its perpendicular moment arm or include the sine of the force–arm angle.",
    ],
    "Why might you choose a less advantageous ratio in a confined space?",
    models["ideal-lever-balance"],
    sources[0],
  ),
  lesson(
    "euler-buckling",
    "Euler Column Buckling",
    "Euler buckling is elastic loss of stability of an ideal slender column under compressive force.",
    "For pinned ends, π²EI/L² sets the first critical load. Doubling unsupported length quarters the ideal threshold.",
    "Understand why greater unsupported span can matter even when material and section remain unchanged.",
    "A straight slender column, perfect axial loading and ideal pins are assumed. This is not a design capacity.",
    "The threshold is an ideal bifurcation load. Real imperfections can reduce usable resistance.",
    [
      "Extend a slender pinned member",
      "Begin at one metre and EI of 1000 N·m².",
      2,
      "The ideal threshold becomes one quarter of the baseline.",
    ],
    [
      "A column can fail only when stress reaches the material’s crushing strength.",
      "Slender columns can lose geometric stability at lower material stress under compression.",
    ],
    [
      "Why do end supports affect buckling?",
      "They alter the allowed shape of bending and the effective length in the buckling expression.",
    ],
    "Which imperfections would you look for before trusting an ideal prediction?",
    models["euler-buckling"],
    sources[0],
  ),
];
