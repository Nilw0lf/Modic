import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/storage";
export const sources = [
  {
    title: "University of Wisconsin, Operating Systems: Three Easy Pieces",
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
  },
  {
    title: "MIT OpenCourseWare, Introduction to Algorithms",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
  },
];
export const context = {
  title: "Budget storage and data transfer",
  description: "Measure index fan-out, disks, bandwidth and space overhead.",
  category: "algorithms",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "b-tree-fanout",
    "B-Tree Fan-Out",
    "B-tree fan-out is the number of child links an internal node can have, letting wide pages reduce the number of levels searched.",
    "The board finds the smallest level count for an ideal fully packed tree whose leaves hold 64 keys each and internal nodes branch up to b times.",
    "Compare ideal index depths under different page branching assumptions.",
    "The toy is a packed leaf-key B+ layout. Real occupancy, key compression and caching are omitted.",
    "Each added level multiplies leaf capacity. Read total pages along a root-to-leaf path separately from key count.",
    [
      "Increase branching in a million-key index",
      "Begin at branching 8 and one million keys.",
      32,
      "The minimum packed depth falls because each level can cover many more leaf pages.",
    ],
    [
      "Multiplying fan-out by a fixed factor saves the same number of levels at every size.",
      "The result is logarithmic and integer-valued. Capacity changes may leave the required level count unchanged.",
    ],
    [
      "Does one additional level guarantee one additional disk read?",
      "A cached root or internal page may avoid storage access. Level count describes topology, not measured I/O.",
    ],
    "Which workload would let you measure real page occupancy?",
    models["b-tree-fanout"],
    sources[0],
  ),
  lesson(
    "bandwidth-delay-product",
    "Bandwidth–Delay Product",
    "Bandwidth–delay product is transmission rate multiplied by propagation or round-trip time, describing the volume in flight at that rate.",
    "With rate in megabits per second and round trip in milliseconds, their product divided by eight gives decimal kilobytes.",
    "Estimate the transmission window scale needed to keep a path busy in an ideal transport comparison.",
    "The rate and RTT are fixed. Protocol overhead, losses, congestion and path changes are omitted.",
    "Longer delay allows more unacknowledged data to be in flight at the same rate.",
    [
      "Double the round trip of a 100 Mbps path",
      "Begin at 20 ms round trip.",
      40,
      "The volume in flight doubles from 250 to 500 decimal kilobytes.",
    ],
    [
      "Bandwidth and latency measure the same property.",
      "Bandwidth is a rate and latency is a time. Their product is a quantity of data.",
    ],
    [
      "Why does a small window matter on a long path?",
      "The sender can exhaust its window before acknowledgments return, leaving usable capacity idle under the simplified assumptions.",
    ],
    "Which observation would distinguish a bandwidth bottleneck from a small flight window?",
    models["bandwidth-delay-product"],
    sources[0],
  ),
  lesson(
    "transfer-fixed-overhead",
    "Data Transfer with Fixed Overhead",
    "A simple transfer time combines per-request startup delay with bytes divided by steady throughput.",
    "For M megabytes at B MB/s and 0.08 s startup, total time is M/B+0.08 seconds.",
    "See why small requests can be latency-limited and large ones throughput-limited.",
    "No concurrency, compression, loss or rate variation is represented.",
    "Startup contribution remains fixed as payload increases. Effective rate approaches link rate for large payloads.",
    [
      "Increase a payload beyond startup scale",
      "Begin with one megabyte and 50 MB/s throughput.",
      10,
      "Transfer time grows, but effective throughput improves because startup is amortized across more bytes.",
    ],
    [
      "Actual throughput should always equal the configured link rate.",
      "If measuring wall-clock request completion, startup and other fixed costs lower effective throughput.",
    ],
    [
      "Would batching requests necessarily improve tail latency for individuals?",
      "Batching can reduce startup per byte while adding wait to assemble the batch, so measure the full experience.",
    ],
    "Which part would you time separately before optimizing a tiny response?",
    models["transfer-fixed-overhead"],
    sources[0],
  ),
  lesson(
    "storage-block-fragmentation",
    "Fixed Block Internal Fragmentation",
    "Internal fragmentation is unused space inside storage blocks already assigned to an object.",
    "A file of size s using blocks of size b occupies ceiling(s/b) blocks. Allocated space minus actual bytes is unused in the last block.",
    "Compare allocated and useful bytes for small records stored separately.",
    "Each object owns whole fixed blocks. Metadata, packing across files and compression are excluded.",
    "Unused space grows abruptly when a file barely crosses a block boundary.",
    [
      "Grow a file just past one block",
      "Begin with a four-KiB file on four-KiB blocks.",
      5,
      "An entire additional block is assigned while only one extra KiB is needed.",
    ],
    [
      "Allocating one byte always requires exactly one more byte of disk capacity.",
      "Allocation happens in blocks here. Incremental demand can be zero or one entire block depending on position.",
    ],
    [
      "When is internal fragmentation zero?",
      "The file must use a whole multiple of the specified allocation block size.",
    ],
    "Which file size distribution would make large blocks wasteful?",
    models["storage-block-fragmentation"],
    sources[0],
  ),
  lesson(
    "decimal-vs-binary-storage",
    "Decimal vs Binary Storage Units",
    "Decimal gigabytes and binary gibibytes represent different fixed counts of bytes.",
    "A label in decimal GB multiplies by 10⁹ bytes, while a GiB divides byte count by 2³⁰.",
    "Interpret two plausible size displays for the same device capacity.",
    "The byte count is exact for the label. File-system metadata and reserved capacity are ignored.",
    "The difference is unit conversion. Available usable space on a real formatted device can be smaller for other reasons.",
    [
      "Read one terabyte in gibibytes",
      "Start with a label of 500 decimal gigabytes.",
      1000,
      "The same capacity displays as about 931.3 GiB when measured in larger binary units.",
    ],
    [
      "The displayed gap proves the device lost physical bytes.",
      "Changing units changes the number reported for the same byte count. Verify what units the interface actually uses.",
    ],
    [
      "Which factor converts a GiB to decimal GB?",
      "A GiB is 1.073741824 decimal gigabytes, from the ratio of their byte definitions.",
    ],
    "How would you write a label to avoid ambiguity in a file transfer estimate?",
    models["decimal-vs-binary-storage"],
    sources[0],
  ),
];
