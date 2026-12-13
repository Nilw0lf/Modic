import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/orbital";
export const sources = [
  {
    title: "OpenStax Astronomy 2e",
    url: "https://openstax.org/details/books/astronomy-2e",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  title: "Compare orbits and viewing geometry",
  description: "Read escape, orbital energy, phase and apparent size.",
  category: "astronomy",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "escape-velocity",
    "Escape Velocity",
    "Escape speed is the initial speed needed to reach arbitrarily large distance with zero limiting speed in an ideal gravitational field.",
    "Equating starting kinetic energy to gravitational binding gives √(2GM/r), which is √2 times circular speed at the same radius.",
    "Compare speed requirements at different distances from a mass like Earth.",
    "Earth GM is fixed at 398600 km³/s². No drag, atmosphere, rotation or engine burn is modeled.",
    "The radius is measured from the center. Equal radii set the same comparison between escape and circular speeds.",
    [
      "Compare surface-scale and higher radii",
      "Begin at 6400 km from Earth’s center in the ideal model.",
      12800,
      "Both speeds fall by a factor of √2 when radius doubles, preserving their ratio.",
    ],
    [
      "Escape speed is the orbital speed plus a fixed speed increment everywhere.",
      "Both speeds scale as the inverse square root of radius. Their ratio, rather than difference, stays fixed.",
    ],
    [
      "Can a continuously powered craft depart while always moving slower than local escape speed?",
      "Yes. Continued engine work changes its energy. The model concerns an unpowered trajectory after the start.",
    ],
    "Which assumptions break for motion near Earth’s surface?",
    models["escape-velocity"],
    sources[0],
  ),
  lesson(
    "orbital-specific-energy",
    "Specific Orbital Energy",
    "Specific orbital energy is mechanical energy per unit mass in an ideal two-body orbit.",
    "At a given radius it is v²/2−GM/r. Setting energy to zero gives the parabolic escape boundary.",
    "Classify a point-mass trajectory’s energy without knowing the object’s mass.",
    "The check uses a Newtonian point field. Direction, collisions and powered motion are omitted.",
    "A negative value means gravitationally bound in the ideal model if the path avoids collision.",
    [
      "Cross from negative to positive orbital energy",
      "Start at 8 km/s at radius 8000 km.",
      12,
      "The readout turns positive, which is consistent with an unbound trajectory in the ideal field.",
    ],
    [
      "Every bound trajectory at a radius is circular.",
      "Different speeds and directions can yield bound ellipses. A circular orbit also requires the appropriate tangential direction and speed.",
    ],
    [
      "Why does energy alone fail to specify an ellipse’s shape?",
      "Angular momentum adds geometric information that the signed energy does not encode by itself.",
    ],
    "What different trajectories could share the same speed and radius at one instant?",
    models["orbital-specific-energy"],
    sources[0],
  ),
  lesson(
    "lunar-phase-illumination",
    "Lunar Phase and Illuminated Fraction",
    "The illuminated fraction of the visible lunar disk changes with Sun–Moon–observer geometry.",
    "In ideal geometry, phase angle α at the Moon gives visible illuminated fraction (1+cos α)/2.",
    "Distinguish phase from an eclipse and interpret quarter phases as half-disk illumination.",
    "A spherical Moon and distant illuminating Sun are assumed. Surface texture and eclipse shadow are omitted.",
    "At 90 degrees the visible disk is half sunlit even though the Moon is at a quarter phase of its cycle.",
    [
      "Turn the view from full to quarter",
      "Start at phase angle zero, the full phase in this convention.",
      90,
      "The visible illuminated fraction falls from one to one half.",
    ],
    [
      "Ordinary lunar phases are caused by Earth’s shadow.",
      "Most phases are viewing geometry. Earth’s shadow causes a lunar eclipse only under special alignment.",
    ],
    [
      "Why are first and third quarters both half illuminated?",
      "Their phase angles have similar magnitude. The illuminated side and direction of change distinguish them.",
    ],
    "Which angle in the triangle would need to be measured for this convention?",
    models["lunar-phase-illumination"],
    sources[0],
  ),
  lesson(
    "angular-diameter",
    "Angular Diameter",
    "Angular diameter is the angular width an object subtends at the observer.",
    "A flat circular disk with diameter D perpendicular to the view and centered at distance d subtends 2 atan(D/(2d)).",
    "Compare how equal apparent sizes can come from objects at different distances.",
    "Flat disks and Euclidean geometry are used. Atmospheric distortion and perspective orientation are omitted.",
    "Angular diameter falls with distance. For small angles it is approximately D/d in radians.",
    [
      "Move the same disk twice as far",
      "Begin at distance 10 m with diameter one metre.",
      20,
      "The angle nearly halves because the width is small compared with the distance.",
    ],
    [
      "Equal angular sizes imply equal physical diameters.",
      "Physical size also depends on distance. Proportional size and distance changes can leave angular size unchanged.",
    ],
    [
      "At what point does the small-angle shortcut lose accuracy?",
      "When D/d becomes large enough that atan(x) departs noticeably from x at the required tolerance.",
    ],
    "Which independent observation would distinguish two equally wide objects?",
    models["angular-diameter"],
    sources[0],
  ),
  lesson(
    "diffraction-grating-equation",
    "Diffraction Grating Angles",
    "A diffraction grating produces constructive interference at angles where adjacent contributions differ by an integer number of wavelengths.",
    "At normal incidence the order m obeys sin θ=mλ/d. The board uses a grating spacing of 2000 nm.",
    "Identify which strong orders can exist for visible wavelengths and how they spread.",
    "Ideal normal incidence, monochromatic light and periodic small apertures are assumed. Intensity is omitted.",
    "Real angles exist only when the ratio’s magnitude is at most one. The board reports the farthest admitted order.",
    [
      "Shift a grating from green to red",
      "Start at 500 nm with order one selected.",
      700,
      "The first-order angle increases, while fewer orders fit before the sine bound is reached.",
    ],
    [
      "Every integer order must appear at some angle.",
      "The angle is impossible whenever the path-difference requirement makes the sine magnitude exceed one.",
    ],
    [
      "Do brighter fringes move further away from the center?",
      "Intensity and angular position depend on different parts of the optical model. Geometry fixes the ideal order locations.",
    ],
    "Why might spreading wavelengths be useful even if several orders overlap?",
    models["diffraction-grating-equation"],
    sources[0],
  ),
];
