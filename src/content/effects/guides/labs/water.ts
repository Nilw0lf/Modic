import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/water";
export const sources = [
  {
    title: "USGS Water Science School",
    url: "https://www.usgs.gov/special-topics/water-science-school",
  },
  {
    title: "USGS Streamflow and the Water Cycle",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/streamflow-and-water-cycle",
  },
];
const rationalMethodSource = {
  title: "FHWA Hydraulic Design Series 4, section 2.5",
  url: "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/08090/HDS4_608.pdf#page=30",
};
export const context = {
  category: "earth",
  title: "Track water across a watershed",
  description:
    "Estimate runoff, catchment response, mixing and stream conditions.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "runoff-coefficient",
    "Runoff Coefficient",
    "A runoff coefficient is the fraction of rainfall assigned to direct runoff over a chosen event and area.",
    "The simple event water balance multiplies rainfall depth by area and the chosen runoff fraction.",
    "Compare hypothetical runoff volumes for two land-cover scenarios.",
    "The fraction is an input, not predicted. Timing, infiltration dynamics and evapotranspiration are lumped or omitted.",
    "Compare event total volume. Peak discharge still requires a time distribution.",
    [
      "Increase the runoff share in an event",
      "Start with 20 mm rain over one hectare and runoff fraction 0.3.",
      60,
      "Doubling the fraction doubles the runoff volume for the same rain.",
    ],
    [
      "The other water necessarily all enters groundwater.",
      "Some may be stored, evaporated or used by plants. This model only labels the portion assigned to runoff.",
    ],
    [
      "Why could the coefficient change during a storm?",
      "Soil saturation and rainfall intensity can alter how much is stored or infiltrates.",
    ],
    "Could two storms produce the same volume with different peak flows?",
    models["runoff-coefficient"],
    sources[0],
  ),
  lesson(
    "rational-method-runoff",
    "Rational Method for Peak Runoff",
    "The rational method estimates a small catchment’s peak discharge from rainfall intensity, area and a runoff coefficient.",
    "With area in hectares and intensity in millimetres per hour, multiplying by 0.002778 converts C i A into cubic metres per second.",
    "Compare hypothetical peak rates for storms of different intensities in one small catchment.",
    "Area is ten hectares. Rain is uniform over the relevant concentration time and the coefficient is constant.",
    "Read an estimated peak rate under the stipulations. The quantity does not report the whole storm volume.",
    [
      "Compare peak discharge under uniform storms",
      "Begin at 30 mm/h and a coefficient of 0.5.",
      60,
      "Peak rate doubles while area and runoff coefficient stay fixed.",
    ],
    [
      "Peak discharge determines total runoff volume on its own.",
      "Volume depends on the full discharge hydrograph and event duration, neither of which is supplied.",
    ],
    [
      "Why does rainfall duration enter the assumptions?",
      "Peak flow from the whole catchment requires rain lasting long enough for distant runoff to contribute.",
    ],
    "Which catchment assumption would fail for a highly localized storm?",
    models["rational-method-runoff"],
    rationalMethodSource,
  ),
  lesson(
    "stream-mass-balance",
    "Stream Mixing Mass Balance",
    "Conservative stream mixing computes downstream concentration by dividing total incoming mass flow by total water flow.",
    "Each tributary contributes its own discharge times concentration. The larger discharge receives more weight in the mixture.",
    "Compare dilution scenarios at a hypothetical confluence.",
    "Steady discharge, complete mixing and a nonreactive solute are assumed. Background inflow is 2 m³/s at 10 mg/L.",
    "Downstream concentration can decrease while total transported solute mass increases.",
    [
      "Mix unequal tributaries",
      "Start with an added tributary of 1 m³/s at 40 mg/L.",
      4,
      "A greater share of the mixture now comes from the concentrated tributary, so downstream concentration moves toward 40 mg/L.",
    ],
    [
      "Downstream concentration is the unweighted mean of the upstream concentrations.",
      "The unweighted mean is only right when the two flows are equal. Solute mass carried per second depends on discharge.",
    ],
    [
      "What would a reactive solute add to the ledger?",
      "Reaction can create or remove solute during transit, so the conservative balance would require a reaction term.",
    ],
    "Where downstream would a sample best reflect complete mixing?",
    models["stream-mass-balance"],
    sources[1],
  ),
  lesson(
    "stream-discharge",
    "Stream Discharge",
    "Stream discharge is the volume of water crossing a section per unit time.",
    "Multiplying wetted cross-sectional area by its average perpendicular speed integrates the flow in the uniform teaching case.",
    "Interpret why the same surface speed can correspond to different total volumes.",
    "Area and cross-section average speed are supplied directly. Natural flows vary across the cross-section.",
    "Discharge measures volume per time. Speed alone describes only motion of water.",
    [
      "Widen a modeled flow section",
      "Start with 2 m² area and mean speed 0.5 m/s.",
      4,
      "At identical mean speed, twice the area means twice the discharge.",
    ],
    [
      "A surface float directly measures stream discharge.",
      "It estimates a surface speed. Discharge still needs wetted area and a representative cross-section average.",
    ],
    [
      "Can a shallow fast stream match a deeper slow one?",
      "Yes. Matching area times the appropriate mean speed gives the same total volumetric discharge.",
    ],
    "Where would you sample velocity in a nonuniform channel?",
    models["stream-discharge"],
    sources[1],
  ),
  lesson(
    "reservoir-residence-time",
    "Reservoir Residence Time",
    "A nominal hydraulic residence time is reservoir volume divided by steady through-flow.",
    "At fixed storage, inflow balances outflow. More volume at equal flow increases the nominal time water spends in the system.",
    "Compare how long water might remain in two idealized storage basins.",
    "This is a steady bulk ratio. Short-circuiting, stratification and transient inflow produce a distribution of actual ages.",
    "Interpret the ratio as a nominal mean time in days, not a timer shared by every parcel.",
    [
      "Change water storage at a fixed through-flow",
      "Begin with 10,000 m³ of storage and 1000 m³/day flow.",
      20,
      "Doubling storage doubles nominal residence time from ten to twenty days.",
    ],
    [
      "Every drop exits exactly on the calculated day.",
      "The ratio describes bulk turnover. Individual paths and mixing can create widely different travel times.",
    ],
    [
      "How can two reservoirs share the same nominal time?",
      "Equal volume-to-flow ratios give the same nominal time even if their sizes and throughputs differ.",
    ],
    "Which inlet–outlet geometry might let part of the water bypass much of the volume?",
    models["reservoir-residence-time"],
    sources[0],
  ),
];
