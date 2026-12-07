import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/operations";
export const sources = [
  {
    title: "MIT OpenCourseWare, Supply Chain Planning",
    url: "https://ocw.mit.edu/courses/15-762j-supply-chain-planning-spring-2011/",
  },
  {
    title: "NIST Engineering Statistics Handbook",
    url: "https://www.itl.nist.gov/div898/handbook/",
  },
];
export const context = {
  category: "operations",
  title: "Manage capacity and process variation",
  description:
    "Inspect bottlenecks, yield, redundancy, control limits and safety stock.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "bottleneck-throughput",
    "Bottleneck Throughput",
    "A process bottleneck is the stage whose effective capacity limits sustainable throughput in a serial flow under the model assumptions.",
    "For three stages with capacities 12, x and 20 jobs per hour, ideal steady throughput is the minimum if work is available.",
    "Decide where adding another workstation would affect a small production line.",
    "Work is plentiful, capacities are deterministic and there are unlimited buffers. Setup, failures and variability are omitted.",
    "Throughput follows the middle stage until it reaches the fixed slowest stage. Beyond that the curve levels off.",
    [
      "Improve a slow middle station",
      "Start with middle capacity eight jobs per hour.",
      16,
      "Throughput rises to twelve and the first stage becomes the constraint.",
    ],
    [
      "Improving any station always improves total output.",
      "Once another stage binds, extra capacity downstream cannot raise ideal throughput unless the binding constraint changes.",
    ],
    [
      "Could a non-bottleneck improvement still be valuable?",
      "It could improve resilience, quality or turnaround in a richer system. This board measures steady throughput only.",
    ],
    "What queues or downtime should you inspect before declaring a bottleneck?",
    models["bottleneck-throughput"],
    sources[0],
  ),
  lesson(
    "rolled-throughput-yield",
    "Rolled Throughput Yield",
    "Rolled throughput yield is the chance a unit passes all process steps first time, given the conditional pass rates along its path.",
    "The board multiplies one selected first-pass rate by two equal downstream pass rates. Rework is a separate process.",
    "Assess end-to-end first-pass quality when each station looks individually strong.",
    "Three sequential checks are used with fixed conditional pass shares and no rework in the main path.",
    "The full-path yield is lower than any of its stage yields unless other stages are perfect.",
    [
      "Inspect small losses over three stations",
      "Start with 90% at the first stage and 95% at each later stage.",
      100,
      "Even a perfect first stage leaves end-to-end yield at 90.25% because later stages still reject some arrivals.",
    ],
    [
      "Three stages at 95% imply the whole line yields 95%.",
      "Multiplying conditional pass probabilities gives about 85.7% first-pass yield for three 95% stages.",
    ],
    [
      "Why distinguish first-pass from shipped yield?",
      "Repair and retry may salvage units for shipping while still consuming time and resources. First-pass yield excludes that rescue.",
    ],
    "Where would you focus investigation if the total yield hid a weak handoff?",
    models["rolled-throughput-yield"],
    sources[1],
  ),
  lesson(
    "parallel-redundancy-common-cause",
    "Common-Cause Failure in Redundancy",
    "A common-cause failure can disable every redundant component during the same mission.",
    "Condition on a shared outage first. Otherwise two channels fail independently with the chosen per-channel probability; the system fails only if both do.",
    "Check how adding redundancy can leave exposure to a shared dependency.",
    "Two equivalent channels and one binary common-cause event are used. Probabilities are invented and constant for the mission.",
    "Compare system failure with squared component risk and inspect common-cause risk as a floor.",
    [
      "Reduce individual failures without fixing the shared dependency",
      "Start at ten percent conditional failure and two percent common-cause outage.",
      0,
      "Even perfectly reliable individual channels leave two percent overall failure because both depend on the shared condition.",
    ],
    [
      "Duplicating a channel always squares total system failure probability.",
      "Squaring requires independent failure modes. Shared events contribute a separate common term.",
    ],
    [
      "How could a backup avoid the same cause of failure?",
      "Independent power, paths or suppliers may help if they break the specific shared dependency identified in the model.",
    ],
    "What single shared dependency would you remove before adding another copy?",
    models["parallel-redundancy-common-cause"],
    sources[1],
  ),
  lesson(
    "three-sigma-control-limits",
    "Three-Sigma Control Limits",
    "Three-sigma control limits define a statistical monitoring band around a process baseline under stated assumptions.",
    "The board places symmetric limits at a chosen multiple of known process standard deviation around a mean of 50, then checks a fixed reading of 57.",
    "Separate a monitoring threshold from customer specifications in a synthetic production example.",
    "Process centre and spread are treated as known. No run rules, inferred alarm rate or changing baseline are modeled.",
    "Lower estimated spread narrows the limits and can make the same observed reading flag.",
    [
      "Check a reading after narrowing the monitoring band",
      "Start with standard deviation three and limits at three times that spread.",
      2,
      "The upper limit drops from 59 to 56, making reading 57 exceed it.",
    ],
    [
      "A point within control limits always meets the customer’s tolerance.",
      "Control limits describe expected process behavior. Specification limits come from product or service requirements.",
    ],
    [
      "Does one signal identify the cause of a process problem?",
      "It can justify investigation, but many mechanisms or a chance excursion can produce a signal.",
    ],
    "How would a gradual drift look different from a single threshold break?",
    models["three-sigma-control-limits"],
    sources[1],
  ),
  lesson(
    "safety-stock-service-level",
    "Safety Stock and Cycle Service Level",
    "Safety stock is a buffer above expected lead-time demand intended to reduce stockout risk during replenishment.",
    "In the ideal normal model, service level is a standard normal cumulative probability evaluated at safety stock divided by lead-time demand SD.",
    "Compare buffer sizes for the same uncertainty, then vary uncertainty to test a fixed policy.",
    "Lead-time demand is approximately normal with mean 100 units and chosen SD. Service here is the chance no stockout occurs in one cycle.",
    "Check the service probability alongside reorder point. This probability does not give the share of demand units filled.",
    [
      "Add a one-standard-deviation buffer",
      "Start with zero buffer and lead-time demand SD of 20.",
      20,
      "The probability rises from 50% to about 84.1% in the teaching normal model.",
    ],
    [
      "A cycle service level of 95% means five percent of units go unfilled.",
      "It counts cycles with any stockout. Missing unit volumes and fill rate depend on how severe shortages are.",
    ],
    [
      "Why does the same inventory buffer perform differently if variability grows?",
      "A fixed buffer covers fewer standard deviations at greater spread, reducing the no-stockout probability in this normal model.",
    ],
    "What forecast failures would make normal demand a poor approximation?",
    models["safety-stock-service-level"],
    sources[0],
  ),
];
