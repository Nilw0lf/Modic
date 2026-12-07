import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/operations";

export const operationsInsight = defineLabInsight(labs, sources, {
  slug: "bottleneck-throughput-yield-safety-stock-operations",
  title:
    "Bottlenecks, First-Pass Yield and Safety Stock: Five Operations Tests",
  topic: "Systems in practice",
  description:
    "Find the binding stage in a process, trace quality losses and compare reliability, monitoring and inventory buffers through small models.",
  intro:
    "An equipment upgrade can increase a station’s output without changing the line’s total throughput. A process that looks good at each inspection can reject substantial work across its full route. A warehouse can hold a buffer and still experience shortages. These examples take separate measurements of capacity, quality, reliability and uncertainty so you can make the next operational test specific.",
  takeaway:
    "Find the mechanism that limits the outcome you care about. Throughput, defect accumulation, shared hazards, process signals and buffer coverage need different measurements.",
  setup:
    "Use three serial stations and keep the first and third capacities fixed. Refine only the middle station and see where the end-to-end measure stops responding. Keep a steady source of jobs so the modeled limit is capacity rather than demand.",
  sections: [
    {
      title: "Improve a constraint and look for its replacement",
      paragraphs: [
        "A process moves work through every required stage. If one station handles at most eight jobs per hour while the others accept twelve and twenty, that stage prevents the whole line from exceeding eight. Raising it beyond twelve simply hands the role to the next binding stage under the stated assumptions.",
        "Yield asks how many arrivals survive all the checks without rework. Conditional stage rates multiply because each later rate applies only to pieces that have reached that stage. A high yield quoted for isolated stations can coexist with a lower total first-pass rate.",
      ],
    },
    {
      title: "Shared causes limit the benefit of backups",
      paragraphs: [
        "If either of two channels is enough, independent channel failures have to coincide to bring down the system. A shared outage changes that calculation by creating a direct route to failure never addressed by adding an identical copy with identical dependencies.",
        "In a reliability review, write down the services both copies need. Then estimate how often their failures actually occur together. Geographic distance may help some hazards and leave others shared, such as a common upstream resource or identical operating procedure.",
      ],
    },
    {
      title: "Separate a statistical signal from service and quality targets",
      paragraphs: [
        "Control limits monitor a process relative to its baseline variation. Specifications ask whether an output meets a requirement. A value can fall inside a stable process’s limits and still fail a customer requirement. Investigate centering, variation and the specification separately.",
        "Safety stock answers a probability question about replenishment. Cycle service counts whether a stockout happens, while fill rate reports how much demand is filled. A mild leftover shortage and a severe one may count the same under the first measure. Include a second measure if severity affects your decision.",
      ],
    },
  ],
  deeper:
    "When an intervention protects multiple outcomes, keep a separate baseline for each. Oversizing a nonbinding stage may improve recovery after failures even if deterministic throughput is unchanged. To test that benefit, introduce an outage and record how quickly the line recovers. Check the period over which each rate was recorded. Capacity per hour during normal operation, yield per batch and cycle service per replenishment measure different units of exposure. Align the observation windows before combining them into a single operational claim.",
  reflection:
    "Which operational improvement would you prioritize differently if you measured missed units rather than how often shortages occur?",
  checks: [
    "Find the limiting station under the current demand and capacity assumptions.",
    "Count first-pass rejection separately from successful repair.",
    "Look for shared failure dependencies before interpreting redundancy.",
    "Pair service probabilities with the magnitude of shortages when it matters.",
  ],
  tasks: [
    "Raise the middle capacity through the bottleneck handoff.",
    "Improve one stage and see what downstream defects still cost.",
    "Reduce conditional channel risk and look for the common-cause floor.",
    "Keep the reading fixed and see when the process-monitoring signal changes.",
    "Compare a zero buffer and one equal to one standard deviation.",
  ],
});
