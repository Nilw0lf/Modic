import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/grid";
export const sources = [
  {
    title: "U.S. Energy Information Administration, Electricity Explained",
    url: "https://www.eia.gov/energyexplained/electricity/",
  },
  {
    title: "OpenStax University Physics, Volume 2",
    url: "https://openstax.org/details/books/university-physics-volume-2",
  },
];
export const context = {
  title: "Compare electric supply and demand",
  description: "Explore power, generation, storage and grid accounting.",
  category: "energy",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "power-vs-energy",
    "Power vs Energy",
    "Power is the rate of transferring energy, while energy adds that rate across time.",
    "For a steady device using P kilowatts for t hours, total use is Pt kilowatt-hours.",
    "Compare electricity use by appliances with different runtime and draw.",
    "Power is constant during a run. Idle use, tariff tiers and changing output are omitted.",
    "Equal energy can come from a high draw for a short time or lower draw for longer.",
    [
      "Run a half-kilowatt unit twice as long",
      "Begin at runtime two hours and draw 0.5 kW.",
      4,
      "Energy doubles from one to two kWh while instantaneous draw is unchanged.",
    ],
    [
      "Kilowatts and kilowatt-hours describe the same quantity.",
      "Kilowatts measure rate. Multiplying by hours produces energy in kilowatt-hours.",
    ],
    [
      "Why does a system operator care about both quantities?",
      "A device can raise simultaneous peak demand without using much total energy, placing a different constraint on supply.",
    ],
    "Which equipment contributes more to your total use than its wattage suggests?",
    models["power-vs-energy"],
    sources[0],
  ),
  lesson(
    "capacity-factor",
    "Electricity Capacity Factor",
    "Capacity factor is actual generation divided by generation possible at full nameplate power over the same interval.",
    "A fixed plant rating and one-day window turn delivered energy into a percentage of the theoretical full-load maximum.",
    "Compare units with different nameplate sizes using the same observation period.",
    "A 2 MW rating over 24 hours supplies the denominator. Reasons for reduced output are not inferred.",
    "The same total energy can represent different utilization relative to different rated capacities.",
    [
      "Compare working days at different delivered energy",
      "Begin at daily output 12 MWh from a plant rated at 2 MW.",
      24,
      "Capacity factor rises from 25% to 50% because the 48 MWh denominator is unchanged.",
    ],
    [
      "A low capacity factor proves low conversion efficiency.",
      "Capacity factor compares actual and rated production over time. Efficiency compares output energy with energy input.",
    ],
    [
      "Can a well-maintained resource have a low capacity factor?",
      "Yes. Dispatch, weather or maintenance schedules can limit generation without indicating inefficiency.",
    ],
    "Which part of the denominator would you confirm before comparing projects?",
    models["capacity-factor"],
    sources[0],
  ),
  lesson(
    "battery-round-trip-efficiency",
    "Battery Round-Trip Efficiency",
    "Round-trip efficiency compares discharged useful energy with the energy used to charge storage over a complete cycle.",
    "For charged energy E and fixed efficiency η, returned energy equals ηE and the difference is lost from the output budget.",
    "Estimate delivered rather than input energy for a simple storage comparison.",
    "A constant efficiency is used. No power limit, aging, operating temperature or standby loss is separately accounted for.",
    "Efficiency changes energy delivered at the same charge amount; it does not imply peak discharge power.",
    [
      "Charge the same device using more input energy",
      "Begin with 10 kWh and 80% round-trip efficiency.",
      20,
      "Output and losses both double because the same efficiency is applied to twice the charge energy.",
    ],
    [
      "Eighty percent round-trip efficiency means each half cycle is eighty percent efficient.",
      "Round-trip efficiency combines both halves. If both had the same efficiency, each would be the square root of the round-trip value.",
    ],
    [
      "Can a useful storage system still lose energy on every cycle?",
      "Yes. Shifting usable energy through time can matter even when the cycle consumes more energy than it delivers.",
    ],
    "What power or duration constraint would you check next?",
    models["battery-round-trip-efficiency"],
    sources[0],
  ),
  lesson(
    "grid-load-factor",
    "Electrical Load Factor",
    "Load factor is average demand divided by peak demand for a specified period.",
    "Daily energy divided by 24 hours sets mean power. Increasing peak at the same energy lowers the load factor.",
    "Compare two demand profiles with identical daily energy but different peak infrastructure needs.",
    "Daily energy is 120 MWh. The adjustable peak is at least the mean. No load duration curve is reconstructed.",
    "A lower factor means the fixed total was delivered below a larger peak on average.",
    [
      "Raise the peak while preserving daily energy",
      "Begin at a 10 MW peak.",
      20,
      "Mean demand stays 5 MW, and load factor falls from 50% to 25%.",
    ],
    [
      "Matching daily energy means both profiles require the same peak supply.",
      "Total use does not specify coincidence in time. A narrower spike can require more immediate supply.",
    ],
    [
      "Can the same load factor hide different peak timing?",
      "Yes. The ratio ignores when peaks occur or how many separate peaks the period contains.",
    ],
    "How could shifting flexible demand lower the peak without reducing total use?",
    models["grid-load-factor"],
    sources[0],
  ),
  lesson(
    "levelized-cost-energy",
    "Levelized Cost of Energy",
    "Levelized cost of energy divides discounted lifetime cost by discounted electricity delivered.",
    "A toy plant pays capital cost immediately and receives constant annual output while paying fixed annual operating cost over 20 years.",
    "Identify why financing assumptions move a lifetime average cost comparison.",
    "No taxes, degradation, fuel variation, externalities or grid value are included. All yearly flows occur at year-end.",
    "An increasing rate reduces the weight on later energy, increasing cost per unit when upfront capital is fixed.",
    [
      "Raise the financing discount used for a hypothetical plant",
      "Begin at five percent with fixed annual generation.",
      10,
      "The discounted stream shrinks and spreads upfront cost over fewer present-value units of energy.",
    ],
    [
      "Lower levelized cost proves a project is more valuable to a grid.",
      "Timing, reliability, location and system integration affect value. The ratio is one cost comparison under stated boundaries.",
    ],
    [
      "Why discount the energy stream as well as costs?",
      "The ratio solves for a constant price whose discounted revenue covers the discounted costs, so the revenue’s energy quantities carry time weights.",
    ],
    "Which uncertain input would you stress before interpreting a project comparison?",
    models["levelized-cost-energy"],
    sources[0],
  ),
];
