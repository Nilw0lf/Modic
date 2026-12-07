import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/computing";

export const computingInsight = defineLabInsight(labs, sources, {
  slug: "hash-load-factor-cache-hit-rate-amortized-cost",
  title:
    "Hash Tables, Caches and Amortized Cost: Read the Right Performance Metric",
  topic: "Systems in practice",
  description:
    "Compare load factor, occupancy, amortized dynamic arrays, cache misses and scheduling response times with five small workloads.",
  intro:
    "A structure can have low average work yet impose a visible delay during one operation. A cache can serve most calls quickly while misses remain expensive. A high load factor can leave some buckets empty. These examples separate expected work, one-operation latency and worst-case demands when evaluating a computing workload.",
  takeaway:
    "Start with the observable you care about: wasted bucket assignments, sequence-average work, miss latency, first response or scan length.",
  setup:
    "Use a teaching hash table with separate chaining and independent uniform assignments. Estimate occupied buckets after inserting several keys. The worked example holds array capacity fixed and changes load by adding keys.",
  sections: [
    {
      title: "Occupancy is about the distribution of keys",
      paragraphs: [
        "A table with sixteen keys and sixteen buckets has a load factor of one. That does not mean every bucket holds a key. Uniform random keys are placed independently, so collisions leave openings elsewhere. Tracking occupancy connects the average capacity number to the distribution of actual assignments.",
        "Dynamic-array growth uses a different idea about averages. Expensive copies are distributed across an append sequence for amortized analysis. The board still reports the work of the last append because that individual spike is what a latency-sensitive observer might notice.",
      ],
    },
    {
      title: "Separate cached and uncached access costs",
      paragraphs: [
        "Expected cache access time weights two outcomes by frequency. A miss time that already includes the lookup should enter as an all-in number. When the workload has a burst of misses, the mean under a fixed outcome model can miss queueing effects and tail behavior.",
        "A high hit rate is especially ambiguous when popular and rare items have different costs. Record how hit rate was measured and which requests are admitted to the comparison. Comparing two caches on different request mixes can attribute a workload difference to the data structure.",
      ],
    },
    {
      title: "Latency and useful work can move in opposite directions",
      paragraphs: [
        "With short processor time slices, a waiting job gets its first turn sooner. Switching repeatedly uses a larger fraction of the processor when every switch takes time. The tuned setting depends on whether the service values rapid initial response or sustained productive work.",
        "For a sequential lookup, a successful result can occur near the beginning of the list or only after many steps. An absent result needs an exhaustive scan. A data structure that is adequate for frequent early hits can perform poorly when the same collection is asked a different mix of queries.",
      ],
    },
  ],
  deeper:
    "Measurements should distinguish count-based cost from time. A copy count can explain scaling without converting cleanly into milliseconds on hardware with different allocation, caching or memory behavior. Use the board to predict which traces a benchmark should record. For a fair benchmark, replay the same recorded requests on both configurations. Label a warm-cache phase separately from startup and retain individual timings before summarising them. If the cost varies with item size, stratify the results so that a workload shift cannot masquerade as a cache improvement.",
  reflection:
    "Which rare operation would you measure separately if user experience depended on response time?",
  checks: [
    "Specify the request mix and whether repeated operations share resources.",
    "Check if measured miss time includes the initial cache lookup.",
    "Track a single expensive operation alongside sequence-average cost.",
    "Distinguish an ideal upper bound from observed hardware latency.",
  ],
  tasks: [
    "Raise load past one and compare occupancy and collision crowding.",
    "Cross an array growth boundary and compare average and last-append work.",
    "Pin 80% hits and compare the mean at 98%.",
    "Trade first-response time against useful processor time.",
    "Vary the miss share and compare expected with worst-case work.",
  ],
});
