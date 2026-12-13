import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/algorithms2";
export const insight = releaseInsight(labs, sources, {
  extension: {
    title: "Count pages, bytes and seconds separately",
    paragraphs: [
      "An index can do few comparisons yet wait for several pages to arrive from storage. In [B-Tree Fan-Out](/effects/b-tree-fanout), try increasing the number of children an internal page can hold at fixed key count. Watch for a drop in the modeled page count. The result assumes packed pages. In a live index, observed occupancy, caching, and page size affect how many reads reach disk.",
      "Use [Storage Block Fragmentation](/effects/storage-block-fragmentation) to compare a four-KiB file with a five-KiB file on a system allocating four-KiB blocks. The extra KiB needs a whole additional block under this model. That accounting is separate from [Decimal vs Binary Storage](/effects/decimal-vs-binary-storage), where changing GB to GiB reports the same physical byte count in a different unit.",
      "On a network, [Bandwidth-Delay Product](/effects/bandwidth-delay-product) estimates how many bytes need to be in flight to fill a link while confirmations are outstanding. At 100 Mbps and a 20 ms round trip, that is 250 kB. Try doubling the round trip and check what happens to the in-flight requirement. [Transfer Fixed Overhead](/effects/transfer-fixed-overhead) adds a separate start-up cost. Compare small and large payloads at the same steady rate to decide when batching would make the most difference in the fictional transfer.",
    ],
  },
  slug: "euclidean-algorithm-two-pointer-heap-growth-cost",
  title: "Five Small Algorithm Traces That Reveal Where the Work Goes",
  topic: "Systems in practice",
  description:
    "Compare remainder steps, pair searches, run-length encoding, heap depth and pair enumeration.",
  intro:
    "The number of inputs is only part of an algorithm’s story. Two greatest-common-divisor problems with similarly sized values can take different numbers of remainder steps. A heap gains a level at discrete boundaries. A simple codec can grow a file whose symbol count never changed. Read the mechanism and the workload before interpreting the count.",
  takeaway:
    "Identify which operation is being counted and which property of the input lets the algorithm skip work.",
  setup:
    "Compare 48 and 24 with 54 and 24. The first input is a multiple of the second and finishes at the first zero remainder. The second leaves a smaller remainder and requires a few further steps.",
  analysis: [
    {
      title: "An invariant makes some questions smaller safely",
      paragraphs: [
        "A shared divisor survives replacing one integer by its remainder, so the procedure focuses on a smaller equivalent question. Counting every possible divisor ignores the useful relationship between successive states.",
        "A two-pointer sum on a sorted array uses order to make a different safe elimination. When the current sum is too low, pairing the smallest remaining value with any smaller partner cannot fix it. This tells the algorithm which end to move.",
      ],
    },
    {
      title: "Compression depends on arrangement",
      paragraphs: [
        "Run-length encoding works on adjacent repetitions. The same symbol inventory can be ordered into long runs or arranged as alternating values, yielding different storage lengths. For a useful estimate, define how a run count is stored and include any overhead.",
        "Compare a full compressed representation with the exact raw storage format you would otherwise use. Unit counts in the learning activity show the logic of a crossover without pretending that a real file decoder consumes one specific number of bytes.",
      ],
    },
    {
      title: "Growth can be continuous in one problem and stepwise in another",
      paragraphs: [
        "A complete heap adds a level when the node count crosses a power of two. Many insertions use a shorter route than that maximum. Measuring actual update work calls for examples that vary both new values and existing priorities.",
        "Checking every pair has a different growth pattern. Treating the interaction as symmetric halves the redundant checks relative to ordered comparisons. It preserves quadratic growth unless the algorithm also uses structure to discard some pairs.",
      ],
    },
  ],
  checks: [
    "State the tracked operation and why it matters.",
    "Inspect input properties such as order or adjacency.",
    "Compare a worst case with actual work on a single input.",
    "Keep multiplicative cost and asymptotic growth separate.",
  ],
  deep: "An operation count is a model of computation. Two implementations with the same comparisons can have different cache behavior, allocation costs or data-copying work. Use the trace to choose benchmark workloads and then measure the constraint that matters in the target application.",
  reflection:
    "Where could your data supply an invariant that lets a calculation stop early?",
  tasks: [
    "Change one input and compare GCD and division count.",
    "Change the target and compare work with a full pair scan.",
    "Raise run count and find when encoding expands.",
    "Compare just below and at a power of two.",
    "Double records and measure the increase in comparison work.",
  ],
});
