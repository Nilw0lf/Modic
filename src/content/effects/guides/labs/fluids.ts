import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/fluids";
export const sources = [
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
  {
    title: "USGS Water Science School, groundwater",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/groundwater-what-groundwater",
  },
];
export const context = {
  category: "physics",
  title: "Read flow and pressure",
  description:
    "Compare static pressure, viscous flow, dimensionless regimes and porous media.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "hydrostatic-pressure",
    "Hydrostatic Pressure",
    "Hydrostatic pressure is the pressure field in a resting fluid under gravity.",
    "In an incompressible fluid, pressure rises with depth by density times gravity times depth, because each lower layer supports the fluid above.",
    "Compare sensor readings at different depths in a tank.",
    "The fluid is at rest, with fixed density and standard gravity. The surface is exposed to 101.325 kPa.",
    "Gauge pressure starts at zero. Absolute pressure adds the surface atmospheric pressure.",
    [
      "Lower a pressure gauge",
      "Begin at 2 m in a liquid of density 1000 kg/m³.",
      4,
      "The gauge pressure doubles while absolute pressure also contains atmospheric pressure.",
    ],
    [
      "A wider tank increases pressure at the same depth.",
      "At a point in a connected resting uniform liquid, depth determines gauge pressure regardless of the container’s width.",
    ],
    [
      "Why might the total force on the bottom differ between tanks?",
      "Pressure at a given depth can agree while total force changes because the bottom areas differ.",
    ],
    "When would density variation matter for a deeper profile?",
    models["hydrostatic-pressure"],
    sources[0],
  ),
  lesson(
    "poiseuilles-law",
    "Hagen–Poiseuille Law",
    "The Hagen–Poiseuille law describes steady laminar flow of a Newtonian fluid through a long circular tube.",
    "Volumetric flow equals πr⁴ΔP/(8μL). Viscous resistance makes radius a fourth-power influence under fixed pressure drop.",
    "Understand why a small constriction can strongly reduce flow in a model capillary.",
    "A rigid 1 m tube, viscosity 0.001 Pa·s and fully developed laminar flow are assumed. Entrance effects are absent.",
    "Compare flow under identical pressure drops. The relation becomes unreliable if the flow no longer meets its laminar assumptions.",
    [
      "Widen a model capillary",
      "Start with radius 1 mm and pressure drop 20 Pa.",
      2,
      "Twice the radius gives sixteen times the flow under these assumptions.",
    ],
    [
      "Twice the radius yields four times the flow because area quadruples.",
      "Area grows by four, and mean velocity also grows by four at fixed pressure gradient in this model.",
    ],
    [
      "Why hold pressure drop constant in the comparison?",
      "A pump that holds flow fixed would instead change pressure drop. The two experiments ask different questions.",
    ],
    "Could an actual pump keep the same pressure as the tube changes?",
    models["poiseuilles-law"],
    sources[0],
  ),
  lesson(
    "reynolds-number",
    "Reynolds Number",
    "Reynolds number is the dimensionless ratio of inertial to viscous effects for a selected flow scale.",
    "It is ρvD/μ for a pipe based on mean speed v and diameter D. Changing speed or diameter can change regime even with the same fluid.",
    "Compare a laboratory flow with a geometrically similar system using a dimensionless quantity.",
    "Density 1000 kg/m³ and viscosity 0.001 Pa·s are fixed. Geometry and disturbances matter for transition.",
    "Compare the number across settings. A pipe may transition near a range, and no exact universal threshold is implemented.",
    [
      "Find a matched Reynolds number",
      "Use speed 0.1 m/s and diameter 10 mm.",
      0.2,
      "At fixed diameter the number doubles. Halving diameter then recovers the earlier ratio.",
    ],
    [
      "Matching speed ensures dynamically similar flows.",
      "Viscosity, density and length scale also enter. Other relevant dimensionless numbers and geometry may need to match.",
    ],
    [
      "Why does this measure have no units?",
      "The dimensions in density times speed times length cancel those in dynamic viscosity.",
    ],
    "Which length scale would you choose for a shape other than a pipe?",
    models["reynolds-number"],
    sources[0],
  ),
  lesson(
    "pascals-principle",
    "Pascal’s Principle",
    "Pascal’s principle states that a pressure change applied to confined static fluid is transmitted throughout the fluid.",
    "With ideal pistons at equal elevation, force equals pressure times area. A tenfold area gives tenfold force with one-tenth the displacement for equal moved volume.",
    "Trace the trade-off in a hydraulic lift demonstration.",
    "An incompressible fluid, negligible elevation and friction, and 50 N applied force are assumed.",
    "Compare force multiplication with output travel. Input and output work agree in the ideal model.",
    [
      "Amplify force with a large piston",
      "Start with area ratio one and input travel 20 cm.",
      10,
      "The larger piston exerts 500 N while moving 2 cm. The ideal work stays at 10 J.",
    ],
    [
      "Hydraulics multiply work as well as force.",
      "The larger force acts over a proportionally shorter distance because the same fluid volume moves.",
    ],
    [
      "What would friction change in a real lift?",
      "Some input energy would be dissipated. The useful output work would be lower than the ideal prediction.",
    ],
    "Would a lift’s designer care more about force or travel for your case?",
    models["pascals-principle"],
    sources[0],
  ),
  lesson(
    "darcys-law",
    "Darcy’s Law",
    "Darcy’s law relates flow through a porous medium to hydraulic conductivity and the gradient in hydraulic head.",
    "Specific discharge is conductivity times head drop divided by length. It describes flow per bulk cross-sectional area.",
    "Compare possible flows through idealised soil samples using the same head drop.",
    "The medium is saturated, homogeneous and within the linear Darcy regime. Porosity and unsaturated flow are omitted.",
    "Specific discharge is not pore-water speed. Compare it at fixed conductivity and varying head gradient.",
    [
      "Increase the head drop through soil",
      "Begin with a 0.2 m head drop across a 2 m sample.",
      0.6,
      "Tripling the head gradient triples discharge per bulk area in the model.",
    ],
    [
      "Darcy flux is the exact speed of water in a pore.",
      "The bulk-area flux includes solid area. Estimating average pore velocity also requires effective porosity.",
    ],
    [
      "Does conductivity tell me discharge without the gradient?",
      "No. A high conductivity with zero head gradient gives zero flow in this model.",
    ],
    "What head measurements would you need before comparing two sites?",
    models["darcys-law"],
    sources[1],
  ),
];
