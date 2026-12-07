import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/optics";
export const sources = [
  {
    title: "OpenStax University Physics, Volume 3",
    url: "https://openstax.org/details/books/university-physics-volume-3",
  },
  {
    title: "OpenStax Astronomy 2e",
    url: "https://openstax.org/details/books/astronomy-2e",
  },
];
export const context = {
  category: "physics",
  title: "Build intuition for optics",
  description:
    "Adjust image distance, diffraction, polarisation, resolution and spectral peaks.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "thin-lens-equation",
    "Thin Lens Equation",
    "The thin lens equation relates focal length to object and image distances for rays near the optical axis.",
    "With a 10 cm converging lens, image distance is 10d/(d−10) for the displayed object distances beyond focus.",
    "Predict where to place a screen for a sharp real image.",
    "The lens is thin and paraxial. Distortion, diffraction and objects inside focal length are omitted.",
    "An image sharply recedes as object distance approaches the focal length from outside.",
    [
      "Refocus a projection screen",
      "Begin with an object 30 cm from the lens.",
      20,
      "At twice focal length the inverted image is the same size and lies 20 cm behind the lens.",
    ],
    [
      "Object and image move in the same direction measured away from the lens.",
      "Moving the object toward focus moves the real image away from the lens under the thin-lens equation.",
    ],
    [
      "What happens for a very distant object?",
      "Image distance approaches focal length because the object term in the reciprocal equation becomes negligible.",
    ],
    "Where would you position a sensor for a distant scene?",
    models["thin-lens-equation"],
    sources[0],
  ),
  lesson(
    "single-slit-diffraction",
    "Single-Slit Diffraction",
    "Single-slit diffraction describes the spreading and dark minima created by interference across a finite aperture.",
    "For the first dark minimum, sin θ = λ/w. A narrower slit makes the central bright region wider.",
    "Compare expected first minima in a bench-top optical demonstration.",
    "Monochromatic coherent illumination, far-field geometry and one uniform slit are assumed.",
    "The calculated angle runs from the centre to one dark minimum. The central width uses both sides.",
    [
      "Narrow an illuminated slit",
      "Use 500 nm light through a 100 μm slit.",
      50,
      "Halving slit width approximately doubles the angle at these small values.",
    ],
    [
      "Narrowing a slit necessarily narrows the light pattern.",
      "A narrower aperture broadens angular spread because the first minimum requires a larger angle.",
    ],
    [
      "What happens if wavelength increases instead?",
      "At the same slit width the ratio of wavelength to width rises, pushing the first minimum outward.",
    ],
    "How would you identify the first minimum on a noisy screen?",
    models["single-slit-diffraction"],
    sources[0],
  ),
  lesson(
    "malus-law",
    "Malus’s Law",
    "Malus’s law gives the transmitted intensity through an ideal polariser for incident linearly polarised light.",
    "The field component along the polariser axis scales with cosine of the angle. Intensity scales with its square.",
    "Interpret changes when rotating one polarising filter relative to another.",
    "Input is fully linearly polarised. Filters are ideal and optical losses beyond projection are omitted.",
    "Halfway in angle gives half the intensity at 45 degrees because cos²45° is one half.",
    [
      "Rotate a polariser to 45 degrees",
      "Start with the axes aligned and incident intensity 100 units.",
      45,
      "Intensity falls to half even though the field amplitude retains approximately 71%.",
    ],
    [
      "Transmitted intensity scales with the cosine alone.",
      "The field amplitude follows the cosine. Intensity is proportional to squared amplitude.",
    ],
    [
      "What happens at ninety degrees?",
      "The ideal transmitted component is zero when the axes are perpendicular. Real filters permit some leakage.",
    ],
    "Would stacking another polariser always reduce transmission compared with crossed filters alone?",
    models["malus-law"],
    sources[0],
  ),
  lesson(
    "rayleigh-criterion",
    "Rayleigh Criterion",
    "The Rayleigh criterion is a conventional estimate for resolving two point sources through a circular aperture limited by diffraction.",
    "One peak falls near the other’s first dark ring at angular separation 1.22λ/D in radians.",
    "Compare ideal angular resolution for different telescope apertures.",
    "Ideal circular optics and monochromatic light are assumed. Noise, image reconstruction and seeing are omitted.",
    "A smaller threshold means that closer points could be distinguished under the chosen criterion.",
    [
      "Double a telescope aperture",
      "Begin with a 100 mm aperture collecting 550 nm light.",
      200,
      "The minimum angular separation in this convention halves.",
    ],
    [
      "Doubling aperture doubles the angular separation needed to resolve a pair.",
      "A larger aperture narrows the diffraction pattern. It reduces the required angular separation.",
    ],
    [
      "Does the criterion tell me what a real ground-based telescope resolves?",
      "It gives a diffraction estimate. Atmospheric disturbance, optics and detection can set a worse practical limit.",
    ],
    "When could improving a detector matter more than increasing aperture?",
    models["rayleigh-criterion"],
    sources[0],
  ),
  lesson(
    "wiens-displacement-law",
    "Wien’s Displacement Law",
    "Wien’s displacement law relates blackbody temperature to the wavelength of peak emission per unit wavelength.",
    "The wavelength peak obeys λmaxT ≈ 2,898 μm·K. Raising temperature shifts this peak to a shorter wavelength.",
    "Interpret why a hotter thermal source has a shorter peak wavelength.",
    "The spectrum is ideal and expressed per wavelength interval. The peak per frequency interval obeys a different relation.",
    "Compare the peak wavelength, which is a spectral location, separately from the total emitted flux.",
    [
      "Shift a thermal spectrum peak",
      "Start at 3000 K for a hypothetical blackbody.",
      6000,
      "Doubling temperature halves the peak wavelength and increases total flux by a factor of sixteen.",
    ],
    [
      "The source emits only at the peak wavelength.",
      "A blackbody emits across a broad spectrum. The peak is the highest spectral density in the chosen representation.",
    ],
    [
      "Why can the peak change when plotted by frequency?",
      "Changing from wavelength to frequency changes bin widths and spectral density, so maxima do not transform by inversion alone.",
    ],
    "What spectral range would your sensor need to distinguish the two curves?",
    models["wiens-displacement-law"],
    sources[0],
  ),
];
