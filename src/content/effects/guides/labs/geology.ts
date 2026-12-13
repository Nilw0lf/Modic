import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/geology";
export const sources = [
  {
    title: "USGS, Geologic Time: Radiometric Time Scale",
    url: "https://pubs.usgs.gov/gip/geotime/radiometric.html",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  title: "Read geological and spatial evidence",
  description: "Compare dating, shaking amplitudes, bedding and maps.",
  category: "earth",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "radiometric-half-life",
    "Radiometric Half-Life",
    "A radioactive half-life is the elapsed time that halves the expected remaining parent population under a constant decay rate.",
    "After n half-lives the expected parent share is 2⁻ⁿ. An age calculation also depends on initial conditions and system closure.",
    "Explain why a small remaining fraction points to multiple elapsed half-lives in the ideal case.",
    "No initial daughter correction, contamination, loss or exchange is modeled. Only remaining parent fraction is shown.",
    "Each further half-life halves the remaining share, not the original quantity again.",
    [
      "Read a three-half-life sample",
      "Start with one elapsed half-life.",
      3,
      "The expected remaining parent share falls from one half to one eighth.",
    ],
    [
      "One half-life tells exactly when each individual atom decays.",
      "Individual decay time is random. The equation describes an expected fraction for a population.",
    ],
    [
      "Why does geochronology care whether a sample stayed closed?",
      "Escape or gain of parent or daughter material can change observed ratios independently of radioactive decay.",
    ],
    "What other field evidence would support a radiometric date?",
    models["radiometric-half-life"],
    sources[0],
  ),
  lesson(
    "earthquake-magnitude-ratios",
    "Earthquake Magnitude Ratios",
    "A magnitude difference expresses a logarithmic comparison of earthquake size under a specified measurement convention.",
    "For a common local-magnitude amplitude comparison, one unit means an amplitude ratio of ten. A separate teaching energy scaling uses about 10^(1.5ΔM).",
    "Interpret numerical magnitudes without treating them as percentages or local damage scores.",
    "The board uses idealized comparison rules. Instrument correction, depth, distance, duration and local ground conditions are omitted.",
    "An amplitude factor and an energy factor describe different quantities. Read both explicitly.",
    [
      "Compare a one-unit and two-unit magnitude gap",
      "Begin with a one-unit difference.",
      2,
      "The amplitude factor becomes 100 and the approximate energy factor becomes 1000.",
    ],
    [
      "A magnitude-six earthquake must produce twice the local shaking of magnitude three.",
      "Magnitude is logarithmic and describes source size with specific conventions. Local shaking also depends on distance and ground conditions.",
    ],
    [
      "Does this board predict damage to a building?",
      "No. Local hazard and vulnerability need additional observations and engineering context.",
    ],
    "How would you explain why equal-magnitude events can feel different in two locations?",
    models["earthquake-magnitude-ratios"],
    sources[0],
  ),
  lesson(
    "seismic-p-s-arrival",
    "P–S Arrival Time and Distance",
    "The P–S arrival difference is the elapsed time between faster compressional waves and slower shear waves from one event.",
    "In a homogeneous toy medium the time gap is distance times (1/vS−1/vP).",
    "Convert an arrival gap into a teaching source-distance estimate.",
    "Wave speeds are fixed at 6 and 3.5 km/s. Paths are direct, with no layered Earth or source-depth inference.",
    "In this model a longer arrival gap means a longer shared wave travel distance.",
    [
      "Compare gaps at one station",
      "Begin with a ten-second gap.",
      20,
      "Doubling the gap doubles the computed distance in the constant-speed comparison.",
    ],
    [
      "One gap gives a unique epicenter location.",
      "A scalar distance alone does not give direction. Several stations and a suitable travel-time model are needed.",
    ],
    [
      "What assumption connects the two paths in this calculation?",
      "Both phases traverse the same modeled path length. Real velocity structures can bend the paths differently.",
    ],
    "How would a wrong S-wave speed change your distance estimate?",
    models["seismic-p-s-arrival"],
    sources[0],
  ),
  lesson(
    "apparent-dip",
    "True and Apparent Dip",
    "True dip is a planar bed’s steepest downward angle, while apparent dip is its slope in a chosen vertical section.",
    "If the section makes angle φ from strike, tan(apparent dip)=tan(true dip) sin φ.",
    "Read a geological cross-section whose direction is oblique to bedding.",
    "The bed is planar over the area of interest and angles are between zero and ninety degrees.",
    "A section parallel to strike gives zero slope. A perpendicular section recovers true dip.",
    [
      "Rotate a cross-section toward dip direction",
      "Start with a section 30° from strike and true dip of 40°.",
      90,
      "The observed section slope rises until it agrees with the true dip angle.",
    ],
    [
      "Every drawing across a bed displays its true dip.",
      "An oblique vertical section misses part of the true gradient, making its apparent slope shallower.",
    ],
    [
      "Which reading would remain the same when you rotate the section line?",
      "The physical bed’s true dip stays fixed. Apparent dip changes with viewing direction.",
    ],
    "Which site measurement would let you recover true dip from an oblique profile?",
    models["apparent-dip"],
    sources[0],
  ),
  lesson(
    "map-scale-ground-distance",
    "Map Scale and Ground Distance",
    "A representative fraction of 1:N means one map unit corresponds to N ground units in the same units.",
    "Multiplying a map segment in centimetres by the denominator gives ground centimetres, which can be converted to kilometres.",
    "Compare how the same printed line length represents different distances on two maps.",
    "Scale is uniform and the measurement is planar. Projection variation and terrain travel are omitted.",
    "A larger denominator means more ground distance per centimetre and conventionally a smaller map scale.",
    [
      "Change from a local to a regional map",
      "Start with a 1:25,000 map and measure four centimetres.",
      50,
      "A four-centimetre distance becomes two kilometres when the denominator doubles.",
    ],
    [
      "A map with a bigger denominator is called large scale.",
      "A large-scale map depicts features larger on paper and has a smaller representative denominator.",
    ],
    [
      "Can I use the printed scale after freely resizing an image?",
      "The printed ratio may cease to apply. An embedded scale bar that resizes with the map can still be useful.",
    ],
    "Does your question need horizontal map distance or actual path length?",
    models["map-scale-ground-distance"],
    sources[0],
  ),
];
