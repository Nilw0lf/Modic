import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/computing";
export const sources = [
  {
    title: "MIT OpenCourseWare, Introduction to Algorithms",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
  },
  {
    title: "University of Wisconsin, Operating Systems: Three Easy Pieces",
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
  },
];
export const context = {
  category: "algorithms",
  title: "Measure work and decision costs",
  description:
    "Explore search, storage, hashing and processor policies through small workloads.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "hash-table-load-factor",
    "Hash Table Load Factor",
    "A hash table’s load factor is the number of stored items divided by the number of buckets or slots.",
    "With separate chaining and independent uniform assignments, expected occupied buckets equal m times one minus the chance a given bucket is empty after n items.",
    "Plan how doubling the bucket array changes expected collision crowding for a fixed workload.",
    "Hash assignments are uniform, independent and with replacement. Chaining is assumed; no adversarial keys or probing rules are modeled.",
    "Separate expected non-first assignments from the raw load factor. Some buckets can be empty even at a load factor of one.",
    [
      "Compare two loads at fixed capacity",
      "Begin with 16 buckets and eight keys.",
      24,
      "Keys now outnumber buckets, and some chaining is unavoidable even in the best allocation.",
    ],
    [
      "A load factor below one guarantees no collisions.",
      "Distinct keys can hash to the same slot before every slot is occupied. Random occupancy makes collisions possible immediately.",
    ],
    [
      "Can load factor exceed one in an open-addressed table?",
      "Standard open addressing needs a free slot for a further insert. Chaining supports loads above one by storing lists or equivalent structures.",
    ],
    "What distribution of bucket lengths would make an average misleading?",
    models["hash-table-load-factor"],
    sources[0],
  ),
  lesson(
    "dynamic-array-amortization",
    "Dynamic Array Amortized Cost",
    "Amortized analysis bounds average operation cost over a sequence, including occasional expensive array growth.",
    "Appending costs one write. When full, the buffer doubles and copies the old capacity. The copy bursts form a geometric sum.",
    "Understand why occasional copy spikes can coexist with low average append costs.",
    "Capacity begins at one. Only appends occur, each copy and write costs one work unit, and allocation overhead is omitted.",
    "The cumulative mean jumps just after a growth. It describes a sequence, not a latency promise for an individual append.",
    [
      "Inspect the growth from sixteen to thirty-two",
      "Start at exactly sixteen appended items.",
      17,
      "The next append copies sixteen old items as well as writing the new one. Average cumulative work rises abruptly.",
    ],
    [
      "Amortized constant time means every append costs a constant.",
      "Growth can make one append linear in existing size. The amortized claim distributes rare costs across a sequence.",
    ],
    [
      "Why use a multiplicative growth step?",
      "The cumulative copies form a geometric sum rather than copying almost the full array after every small fixed increment.",
    ],
    "What metric would you track if a single rare copy caused a visible pause?",
    models["dynamic-array-amortization"],
    sources[0],
  ),
  lesson(
    "cache-hit-rate",
    "Cache Hit Rate and Access Time",
    "Cache hit rate is the share of accesses served by a cache. Expected latency also depends on the separate hit and miss costs.",
    "The board weights hit latency of 1 ms and an all-in miss latency by their probabilities.",
    "Check whether a high hit rate still leaves a material average penalty when misses are expensive.",
    "Independent draws and fixed per-outcome costs are assumed. Tail clustering and queueing are omitted.",
    "A higher hit rate improves the mean, but the per-request miss time stays exactly the supplied value.",
    [
      "Improve a cache with expensive misses",
      "Start with 80% hits and all-in miss time 50 ms.",
      98,
      "The mean drops from 10.8 to 1.98 ms, while the miss cost is still 50 ms.",
    ],
    [
      "A 98% hit rate means any request takes about two milliseconds.",
      "That is a weighted average. Each request receives the fast or slow outcome in the model.",
    ],
    [
      "Why specify whether miss time includes the cache check?",
      "Adding the cache lookup again when the miss time is already all-in would count it twice.",
    ],
    "Which tail percentile matters if even brief slow requests are costly?",
    models["cache-hit-rate"],
    sources[1],
  ),
  lesson(
    "round-robin-scheduling",
    "Round-Robin Scheduling",
    "Round-robin scheduling gives each eligible job a bounded turn on a shared processor in cyclic order.",
    "The model has four equal long jobs. Each receives a quantum, then a fixed switch cost. First response for the fourth job and useful CPU fraction trade off.",
    "Explore why short time slices can improve responsiveness while increasing overhead.",
    "Four jobs are ready at time zero and keep running, with steady cyclic switches. No arrivals or priorities are modeled.",
    "A shorter quantum reduces waiting for a first turn. With overhead it also reduces productive share.",
    [
      "Shorten a shared processor’s turn",
      "Start with a 20 ms quantum and 2 ms context switch.",
      5,
      "The last job gets its first turn sooner, while a larger fraction of processor time goes to switching.",
    ],
    [
      "Smaller quantum always improves processor efficiency.",
      "A smaller quantum inserts more switches per unit of useful work when switches carry fixed overhead.",
    ],
    [
      "Why does the board keep all four jobs long-lived?",
      "That isolates the repeated-turn mechanism and keeps the comparison independent of job completion order.",
    ],
    "Would a throughput-sensitive batch job prefer the same slice as an interactive job?",
    models["round-robin-scheduling"],
    sources[1],
  ),
  lesson(
    "linear-search-early-exit",
    "Linear Search and Early Exit",
    "Linear search inspects candidates in sequence and can stop when it finds a matching entry.",
    "With uniform successful positions in a list of n records, successful scan cost averages (n+1)/2. A miss always requires n comparisons.",
    "Estimate cost when an unordered collection has many misses and cannot be indexed first.",
    "One target at most, equal comparison costs and uniformly distributed successful positions are assumed.",
    "A rising miss share changes mean comparisons even if successful searches behave identically.",
    [
      "Compare lookup workloads with different absence rates",
      "Begin with 20% misses among lookups in a 20-record list.",
      80,
      "Mean comparisons move toward the full scan length as more lookups miss.",
    ],
    [
      "Linear search always examines all entries.",
      "It scans the full list on a miss. A hit can stop early at the matching position.",
    ],
    [
      "What about a list whose most popular items appear first?",
      "Expected successful comparisons can fall below the uniform-position average if hits concentrate near the beginning.",
    ],
    "When would an index be worth its construction and maintenance cost?",
    models["linear-search-early-exit"],
    sources[0],
  ),
];
