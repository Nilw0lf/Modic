import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/geometry";
export const sources = [
  {
    title: "OpenStax Calculus, Volume 1",
    url: "https://openstax.org/details/books/calculus-volume-1",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  title: "Measure shapes and projections",
  description: "Connect scale, distance, angles and curvature.",
  category: "mathematics",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "surface-area-volume-scaling",
    "Surface Area to Volume Scaling",
    "The surface-area-to-volume ratio of a similar shape falls inversely with its characteristic length.",
    "A cube has area 6L² and volume L³, making their ratio 6/L.",
    "Compare geometric exchange area per unit volume for differently sized blocks.",
    "Cubes scale uniformly. Transport properties and material changes are omitted.",
    "Area increases with side length while available area per unit volume decreases.",
    [
      "Double the side of a cube",
      "Start with a two-centimetre side.",
      4,
      "Surface area quadruples, volume rises eightfold and their ratio halves.",
    ],
    [
      "Doubling total area means doubling available area for each cubic unit.",
      "Volume changes at a different rate, so area per unit volume can decline even as total area rises.",
    ],
    [
      "Does this scaling apply to other similar shapes?",
      "Yes, the inverse length scaling follows from dimensions, though the shape-specific multiplier is different.",
    ],
    "Which irregular surface might make smooth geometric area misleading?",
    models["surface-area-volume-scaling"],
    sources[0],
  ),
  lesson(
    "polygon-circle-approximation",
    "Polygon Approximation of a Circle",
    "Regular inscribed polygons approximate circle area and perimeter as their side count grows.",
    "Splitting the polygon into central triangles gives area n sin(2π/n)/2 for unit radius.",
    "Estimate the geometric loss when drawing curved boundaries with straight segments.",
    "Only equally spaced inscribed vertices and a unit circle are used.",
    "The perimeter and area approach their circle benchmarks from below.",
    [
      "Refine a circular outline",
      "Start with six sides to make a regular hexagon.",
      24,
      "Each chord becomes shorter and the total area closes the gap to π.",
    ],
    [
      "Increasing polygon sides always makes the total perimeter shorter.",
      "On an inscribed regular polygon, the sum of chords approaches the longer circumference from below.",
    ],
    [
      "Would a circumscribed polygon behave similarly?",
      "It also approaches the same circle but supplies an upper approximation under analogous regular construction.",
    ],
    "How fine would your boundary need to be to measure area reliably?",
    models["polygon-circle-approximation"],
    sources[0],
  ),
  lesson(
    "vector-projection",
    "Vector Projection",
    "A scalar projection measures the signed component of one vector along a specified direction.",
    "For a vector of magnitude m at angle θ to a unit axis, its projected component equals m cos θ.",
    "Resolve a force or displacement into the component relevant to a constraint.",
    "Only plane vectors and a fixed unit axis are represented.",
    "Projection turns negative beyond a right angle because the component points against the axis.",
    [
      "Rotate a vector past perpendicular",
      "Start with magnitude ten and angle sixty degrees.",
      120,
      "The component becomes negative five while the vector length stays ten.",
    ],
    [
      "A projected component is always positive because lengths are positive.",
      "The scalar projection records direction along the chosen axis, so its sign can be negative.",
    ],
    [
      "What if the reference vector is not a unit vector?",
      "Normalize it before taking a dot product to obtain a signed component in the original vector’s units.",
    ],
    "Where might a negative component be useful rather than an error?",
    models["vector-projection"],
    sources[0],
  ),
  lesson(
    "manhattan-vs-euclidean-distance",
    "Manhattan and Euclidean Distance",
    "Manhattan distance counts axis-aligned travel, while Euclidean distance measures the straight line between points.",
    "Displacements a and b give distances a+b and √(a²+b²) in the first quadrant.",
    "Choose a route metric for a street grid or an unobstructed site.",
    "Uniform blocks, no obstacles and no diagonal roads enter the grid model.",
    "A larger difference means straight-line distance omits more grid travel under the stated layout.",
    [
      "Compare a diagonal and a grid route",
      "Start with horizontal and vertical displacements of three and four.",
      0,
      "When only one axis changes, both distance measures agree.",
    ],
    [
      "The shortest path in a street grid always equals the straight line.",
      "A diagonal generally cuts across blocks. If travel must follow axes, the route is longer unless points share an axis.",
    ],
    [
      "Do different grid routes have to differ in length?",
      "All shortest monotone grid routes with the same displacement take the same total number of steps.",
    ],
    "How would an impassable block change the metric you use?",
    models["manhattan-vs-euclidean-distance"],
    sources[0],
  ),
  lesson(
    "parabola-curvature",
    "Parabola Curvature",
    "Curvature measures how quickly the tangent direction turns per unit of distance along a curve.",
    "For y=cx², curvature is 2c/(1+4c²x²)^(3/2) when c is positive.",
    "Locate where a smooth road-like profile bends most sharply.",
    "The board uses a plane parabola and geometric curvature, without a vehicle or changing speed.",
    "A parabola steepens as x grows, yet its curvature decreases away from the vertex.",
    [
      "Follow a curve away from its vertex",
      "Start at x=0 and c=0.5.",
      2,
      "The slope grows while curvature drops, so steepness and bending are distinct.",
    ],
    [
      "The steepest point always has the greatest curvature.",
      "Slope measures tangent direction. Curvature measures how quickly that direction changes along arc length.",
    ],
    [
      "What is the osculating radius?",
      "At nonzero curvature it is the reciprocal, describing the local circle that matches the curve’s bending.",
    ],
    "Where would your intuition confuse slope with curvature?",
    models["parabola-curvature"],
    sources[0],
  ),
];
