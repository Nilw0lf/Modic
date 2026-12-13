import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/grid";
export const insight = releaseInsight(labs, sources, {
  extension: {
    title: "Compare spare capacity in a service queue",
    paragraphs: [
      "A service desk and a power system both have to handle demand that varies over time. Jobs at a desk can wait for service. For the electricity examples above, the system has to balance supply and demand as it operates. Use the analogy to ask how much spare capacity is available, then choose the appropriate model for the system.",
      "In the [M/M/1 Queue](/effects/mm1-queue), raise the average arrival rate from five to nine jobs an hour while the server still completes ten jobs an hour on average. The stationary mean time in the system rises from 12 to 60 minutes. In the [M/D/1 Queue](/effects/waiting-time-utilization-deterministic), hold the same rates and give every job the same service time. The mean wait before service is half the exponential-service case, and random arrivals still create delays.",
      "When every channel is busy, a request may be rejected or allowed to wait. Set a fixed offered load and add channels in [Erlang B Blocking](/effects/erlang-b-blocking). Then try the pooled waiting room in [Erlang C](/effects/erlang-c-delay). The probability of rejection or delay describes what a customer sees on arrival. Compare it with time spent waiting if your service targets specify minutes.",
      "If the work is a production target for one shift, begin with [Takt Time](/effects/takt-time). Divide available minutes by required units to set the planned pace. Compare that pace with the workstation’s cycle time, then ask whether setup and downtime were already deducted from available minutes.",
    ],
  },
  slug: "power-vs-energy-capacity-factor-load-factor-storage",
  title: "Power vs Energy: Read Five Electricity Metrics Without Mixing Units",
  topic: "Systems in practice",
  description:
    "Compare kilowatts and kilowatt-hours, utilization of generation, storage losses, peak demand and lifetime average cost.",
  intro:
    "Two devices can use the same total electricity while one draws much more power when it operates. A generator’s annual output can also look small beside its nameplate without telling you anything about conversion efficiency. Put time, energy and maximum demand into separate columns before deciding which electricity metric answers the question.",
  takeaway:
    "Use energy for a total, power for its rate, and the relevant reference capacity for a dimensionless comparison.",
  setup:
    "Start with a steady draw of half a kilowatt. Change its operating time from two hours to four. Write both the total energy and the unchanged instantaneous rate next to your result.",
  analysis: [
    {
      title: "Equal totals can put different demands on equipment",
      paragraphs: [
        "A device drawing half a kilowatt for four hours uses the same energy as one drawing two kilowatts for an hour. The larger draw matters for supply at the moment of use, and the period total matters for energy accounting.",
        "Capacity factor compares realized generation with full nameplate output over the same time. A peaking resource or a weather-dependent resource might operate below nameplate much of the time for reasons unrelated to the efficiency of converting an input into electricity.",
      ],
    },
    {
      title: "Storage moves energy through time and loses some in the process",
      paragraphs: [
        "Round-trip efficiency connects charge input and useful output across a complete storage cycle. A battery can help meet demand later even though less energy leaves than entered. The comparison demands both an amount and a time if a device must sustain a specified draw.",
        "Compare the energy reserve with the system’s discharge power rating. A high peak rate with small stored energy can only last briefly. A larger stock can be valuable for a long duration even when available power is limited.",
      ],
    },
    {
      title: "Peak and average cost ask different planning questions",
      paragraphs: [
        "A daily load factor combines average and peak. Two profiles with equal energy use can produce different infrastructure pressure when one concentrates demand into a sharper window. If the timing matters, retain a time trace instead of relying on the ratio.",
        "Levelized cost compares discounted payments with discounted production in one set of assumptions. A unit of electricity generated when there is excess supply can be useful differently from one generated at a shortfall. A simple lifetime average does not value those conditions.",
      ],
    },
  ],
  checks: [
    "Write kW and kWh as distinct quantities.",
    "Use the same period for actual and potential generation.",
    "Inspect charge and discharge amounts before comparing storage options.",
    "Keep peak timing separate from lifetime average cost.",
  ],
  deep: "The denominator of the levelized expression corresponds to the units that would produce discounted revenue at a constant price. Changing the discount rate changes the relative burden of an upfront investment and later energy. Read the curve with its commissioning date, horizon and operating-cost assumptions attached.",
  reflection:
    "Would shifting your biggest electrical load save energy, reduce the peak, or do both?",
  tasks: [
    "Change runtime and watch energy rather than rate.",
    "Compare nameplate-relative output and average power.",
    "Increase charge input and compare the delivered share.",
    "Increase peak demand while holding daily energy fixed.",
    "Raise discount rate and read the cost per discounted output.",
  ],
});
