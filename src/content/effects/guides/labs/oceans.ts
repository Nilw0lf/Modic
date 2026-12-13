import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/oceans";
export const sources = [
  {
    title: "NOAA National Ocean Service, Ocean Facts",
    url: "https://oceanservice.noaa.gov/facts/",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  title: "Explore tides and ocean flow",
  description: "Read tidal superposition and simplified ocean dynamics.",
  category: "earth",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "spring-neap-tides",
    "Spring and Neap Tides",
    "Spring and neap tides are the larger and smaller ranges that recur as lunar and solar tidal contributions align and offset.",
    "In a two-wave envelope, an ideal solar component combines with unit lunar amplitude. Relative phase sets the total amplitude by vector addition.",
    "Explain why tidal ranges differ across the lunar cycle without invoking the seasons.",
    "Both components are simplified and no coast, weather, bathymetry or local timing is represented.",
    "Compare the envelope at aligned and opposite phases. It is a range proxy, independent of absolute water level.",
    [
      "Move from reinforcing to opposing tide components",
      "Begin at zero phase difference and relative solar amplitude 0.45.",
      180,
      "Opposition yields smaller amplitude, but the unequal components do not cancel completely.",
    ],
    [
      "Spring tides occur only in spring.",
      "Spring refers to the larger range in this usage and occurs repeatedly with lunar–solar alignment.",
    ],
    [
      "Does the model predict whether high tide in a harbor occurs at noon?",
      "A local phase and hydrodynamic model are needed for timing. This envelope only combines ideal components.",
    ],
    "Which local measurements would you add to connect this to an actual coastline?",
    models["spring-neap-tides"],
    sources[0],
  ),
  lesson(
    "coriolis-parameter",
    "Coriolis Parameter by Latitude",
    "The Coriolis parameter is twice a planet’s rotation rate times the sine of latitude, as used for horizontal motion under the traditional approximation.",
    "Its sign changes across the equator and magnitude grows toward the poles.",
    "Interpret why a fixed horizontal speed gives different Coriolis acceleration scales at different latitudes.",
    "Earth rotation is fixed at 7.292115×10⁻⁵ rad/s. A local horizontal approximation is used.",
    "Use the sign to distinguish hemispheres and magnitude to compare strength.",
    [
      "Cross the equator at the same speed",
      "Begin at 30° north and 10 m/s.",
      -30,
      "The parameter reverses sign at equal southern latitude, while acceleration magnitude is unchanged.",
    ],
    [
      "Coriolis has the same signed influence at every latitude.",
      "The sine factor gives hemisphere dependence and vanishes at the equator in this horizontal model.",
    ],
    [
      "Does the zero horizontal parameter mean the full three-dimensional effect is always absent there?",
      "No. This form retains the vertical component of rotation for horizontal dynamics and leaves other components out.",
    ],
    "What would a much shorter travel time change about the importance of this correction?",
    models["coriolis-parameter"],
    sources[0],
  ),
  lesson(
    "shallow-water-wave-speed",
    "Shallow-Water Wave Speed",
    "The linear shallow-water speed is the propagation speed of sufficiently long surface waves relative to water depth.",
    "The formula √(gh) puts speed under square-root scaling with depth. A specified crest spacing then gives a passage period.",
    "Compare long-wave travel across two uniform basins.",
    "Depth is uniform and the fixed wavelength in the board is 200 km, long relative to every offered depth. Amplitude is small and friction omitted.",
    "At fixed wavelength, faster propagation means shorter interval between crests at one point.",
    [
      "Send a long wave into deeper water",
      "Start at depth 1000 m.",
      4000,
      "A fourfold depth gives twice the shallow-water propagation speed.",
    ],
    [
      "Every water wave travels at this speed.",
      "Shorter waves relative to depth are dispersive and require a wavelength-dependent model.",
    ],
    [
      "Why distinguish travel speed from water-particle speed?",
      "Wave phase propagates even when individual parcels mostly oscillate near their mean positions.",
    ],
    "Would you keep the wavelength fixed in a real refraction problem with fixed period?",
    models["shallow-water-wave-speed"],
    sources[0],
  ),
  lesson(
    "mixed-layer-warming",
    "Ocean Mixed-Layer Warming",
    "A mixed-layer heat budget divides net surface heat input by the heat capacity of the water mixed beneath a unit area.",
    "At fixed heat flux Q over one day, temperature change is Q times 86400 divided by density, specific heat and layer depth.",
    "Explain why a shallow mixed layer can warm faster under equal surface forcing.",
    "Layer is perfectly mixed, with density 1025 kg/m³ and heat capacity 3990 J/(kg·K). No advection or mixing-depth feedback.",
    "Compare heating per day and total heat input. Only the heat capacity changes with depth.",
    [
      "Spread heat through more water",
      "Start with a ten-metre layer and 100 W/m² net heat input.",
      40,
      "The same one-day heat input produces one quarter of the temperature change.",
    ],
    [
      "A deeper layer receives less energy per square metre at equal flux.",
      "The supplied energy per area stays fixed. It is distributed across more mass beneath each square metre.",
    ],
    [
      "What if entrainment brings in cooler deep water?",
      "That adds a heat exchange term and can alter both the layer thickness and its warming.",
    ],
    "Which temperature profile could test the well-mixed assumption?",
    models["mixed-layer-warming"],
    sources[0],
  ),
  lesson(
    "conservative-salinity-mixing",
    "Conservative Salinity Mixing",
    "A conservative mixing calculation accounts for total dissolved salt and total water mass before computing the mixture’s salt mass fraction.",
    "Mix water at 35 g/kg with 5 g/kg using the selected mass share, then weight each salinity by its contribution.",
    "Read a simplified estuary endmember mixture on a common mass basis.",
    "Both endmembers are fixed, no salt added or lost, and mixing is complete. Salinity here is a simple mass fraction.",
    "The linear midpoint is valid at equal masses, irrespective of volume differences.",
    [
      "Replace some seawater with a low-salinity source",
      "Start at 20% of the lower-salinity source by mass.",
      50,
      "At equal mass shares the model mixture reaches 20 g/kg.",
    ],
    [
      "A 50% share by volume necessarily gives the same result.",
      "If densities differ, volume shares and mass shares differ. This calculation weights by mass.",
    ],
    [
      "Could a third source share the same observed salinity?",
      "Yes. A single conservative tracer may be insufficient to separate multiple unknown endmember shares.",
    ],
    "What second tracer could help distinguish your candidate sources?",
    models["conservative-salinity-mixing"],
    sources[0],
  ),
];
