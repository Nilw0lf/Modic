import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/algorithms2";
export const sources = [
  {
    title: "MIT OpenCourseWare, Introduction to Algorithms",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
  },
  {
    title: "OpenStax Calculus, Volume 1",
    url: "https://openstax.org/details/books/calculus-volume-1",
  },
];
export const context = {
  title: "Compare discrete algorithm costs",
  description: "Trace recurrence, comparison, compression and number theory.",
  category: "algorithms",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "euclidean-algorithm",
    "Euclidean Algorithm for GCD",
    "The Euclidean algorithm computes a greatest common divisor by repeatedly replacing the larger problem with divisor and remainder.",
    "A divisor common to a and b is common to b and a mod b, so each step shortens the remainder without changing the target.",
    "Find shared divisors efficiently and use the result to reduce ratios.",
    "Only positive integer inputs are used. The work counter counts divisions with remainder, including the final zero.",
    "A remainder of zero ends the process. Adjacent sizes need not imply equal work.",
    [
      "Find the greatest shared divisor of 54 and 24",
      "Begin with 48 and 24.",
      54,
      "The changed pair requires more divisions and has a smaller greatest common divisor.",
    ],
    [
      "You have to try every smaller candidate divisor.",
      "The invariant allows skipping candidates by replacing them with remainders.",
    ],
    [
      "Why does the process always stop for positive integers?",
      "Nonzero remainders are strictly smaller than their divisors, creating a decreasing sequence of positive integers.",
    ],
    "Where could simplifying a ratio make a later calculation easier?",
    models["euclidean-algorithm"],
    sources[0],
  ),
  lesson(
    "two-pointer-pair-count",
    "Two-Pointer Pair Sum",
    "A two-pointer scan for a target sum can discard impossible pairs using the order of a sorted list.",
    "On a sorted list, a small sum cannot be fixed by lowering the largest candidate, and a large sum cannot be fixed by raising the smallest candidate.",
    "Compare the number of pairs checked with a brute-force scan for the same target.",
    "The board uses the fixed list [1, 3, 4, 7, 9, 12] and stops at one match or exhaustion.",
    "The number of checks varies with target even though the list is fixed.",
    [
      "Find a one-step target in a six-number list",
      "Begin with target eleven.",
      13,
      "The outer values already add to thirteen, so both search variants can stop according to their order.",
    ],
    [
      "A pair-sum scan can safely move either end in any order.",
      "The correct direction follows from sorted order and how the current sum differs from target.",
    ],
    [
      "Would this scan find every matching pair with duplicates?",
      "The displayed version stops at a single match. Counting all index pairs requires explicit duplicate handling.",
    ],
    "How would a missing sorted-order guarantee change your choice?",
    models["two-pointer-pair-count"],
    sources[0],
  ),
  lesson(
    "run-length-encoding",
    "Run-Length Encoding",
    "Run-length encoding represents repeated adjacent symbols by a symbol and its run length.",
    "For a fixed 60-symbol sequence organized into r runs, the simple codec allocates two storage units per run.",
    "Estimate when adjacency makes a repetition codec save space.",
    "One storage unit each for count and symbol is assumed with no headers or maximum count constraints.",
    "The number of runs matters more than the total number of occurrences of a particular symbol.",
    [
      "Turn a compressible sequence into many short runs",
      "Begin with ten runs covering 60 symbols.",
      40,
      "The encoded size rises past the raw size when two units per run exceed sixty.",
    ],
    [
      "Repeated symbols always compress under run-length encoding.",
      "They have to be adjacent in long enough runs. Alternating repeated symbols can expand the representation.",
    ],
    [
      "What breaks the simple byte comparison in a real codec?",
      "Headers, variable-length counts, byte widths or escape codes can change the encoded cost per run.",
    ],
    "Which ordering change would preserve symbol frequencies but harm run compression?",
    models["run-length-encoding"],
    sources[0],
  ),
  lesson(
    "binary-heap-height",
    "Binary Heap Height",
    "The height of a complete binary heap is the maximum number of parent links between its root and a node.",
    "Adding a new level requires reaching a power-of-two size. The height is floor(log₂ n) for a nonempty complete heap.",
    "Predict the longest upward path in a priority-queue representation.",
    "The heap is complete and node moves are counted by levels, not memory operations.",
    "At size 16 a new level appears, increasing the longest path by one.",
    [
      "Cross a power-of-two heap boundary",
      "Begin with fifteen elements.",
      16,
      "The height changes from three to four even though only one element was added.",
    ],
    [
      "Doubling heap size doubles height.",
      "A complete binary tree roughly doubles capacity for each extra level, so height grows logarithmically.",
    ],
    [
      "Does every insertion have to move four levels when height is four?",
      "No. A new key may already satisfy the heap property or stop before reaching the root.",
    ],
    "Which insert order would cause more upward adjustments?",
    models["binary-heap-height"],
    sources[0],
  ),
  lesson(
    "nested-loop-triangular-work",
    "Triangular Loop Work",
    "Triangular loop work sums a number of inner iterations that rises by one for each outer iteration.",
    "A loop enumerating all unordered pairs of n records checks n(n−1)/2 pairs. A full ordered comparison checks n(n−1).",
    "Estimate what happens when a deduplication or comparison job doubles its input.",
    "Every distinct pair is checked with equal cost and no pruning or early exit.",
    "Both counts grow quadratically, while the symmetry reduction removes about half the checks.",
    [
      "Double the record count from ten",
      "Start with ten records and inspect unordered work.",
      20,
      "The count rises from 45 to 190, slightly more than fourfold for these sizes.",
    ],
    [
      "One fewer inner check makes the algorithm linear.",
      "Each outer step still examines a growing number of partners. The total is the sum of those inner counts.",
    ],
    [
      "When can you use the unordered count?",
      "When comparison is symmetric and no self-pairs are required, each unordered pair represents two equivalent orders.",
    ],
    "What domain structure could let you avoid checking all pairs?",
    models["nested-loop-triangular-work"],
    sources[0],
  ),
];
