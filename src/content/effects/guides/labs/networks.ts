import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/networks";
export const sources = [
  {
    title: "Easley and Kleinberg, Networks, Crowds, and Markets",
    url: "https://www.cs.cornell.edu/home/kleinber/networks-book/",
  },
  {
    title: "MIT OpenCourseWare, Introduction to Algorithms",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
  },
];
export const context = {
  category: "complexity",
  title: "Inspect network structure",
  description:
    "Separate density, shared neighbors, path lengths and redundancy.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "network-density",
    "Network Density",
    "Network density is the fraction of possible edges that exist in a simple graph.",
    "An undirected graph with n vertices admits n(n−1)/2 edges. A fixed edge count therefore occupies a smaller fraction as the roster expands.",
    "Compare collaboration graphs of different sizes on a common scale.",
    "Simple undirected graphs are assumed. Edge count is held at six while vertex count changes.",
    "A sparser graph can have the same number of connections. Average degree measures a different denominator.",
    [
      "Add isolated vertices to a network",
      "Start with five vertices and six edges.",
      10,
      "A larger possible edge set lowers density even though active edges still number six.",
    ],
    [
      "Density tells you how many edges the graph contains.",
      "The same fraction can correspond to very different edge counts depending on the size of the vertex roster.",
    ],
    [
      "Can density tell me whether the graph is connected?",
      "Density alone generally cannot. You also need information about which vertices share edges.",
    ],
    "How would excluding isolated members bias a reported density?",
    models["network-density"],
    sources[0],
  ),
  lesson(
    "local-clustering-coefficient",
    "Local Clustering Coefficient",
    "The local clustering coefficient is the share of pairs of a vertex’s neighbors that are themselves linked.",
    "For k neighbors there are k(k−1)/2 possible links among them. The board holds three links among neighbors fixed.",
    "Distinguish a person’s number of contacts from how closely those contacts know each other.",
    "A simple undirected ego network is assumed. The center is connected to all selected neighbors.",
    "The central vertex’s own edges define its neighbors but do not count toward the neighbor-pair numerator.",
    [
      "Add contacts who know none of your existing neighbors",
      "Start at three neighbors, all connected to one another.",
      6,
      "The same three neighbor links now occupy only one fifth of the fifteen possible pairs.",
    ],
    [
      "High degree implies high clustering.",
      "Degree counts contacts. Clustering requires links among those contacts and can be zero at arbitrarily high degree.",
    ],
    [
      "Why are degrees below two special?",
      "There are no neighbor pairs, making the direct ratio undefined. Analysis libraries may adopt a convention.",
    ],
    "Would you describe a popular broker as having a tightly knit neighborhood without checking those pair links?",
    models["local-clustering-coefficient"],
    sources[0],
  ),
  lesson(
    "network-betweenness",
    "Betweenness Centrality",
    "Betweenness centrality sums the fraction of shortest paths between other vertices that pass through a selected vertex.",
    "In a star with n leaves, every pair of leaves has a unique shortest path through the hub, contributing one each.",
    "Estimate how much transit in a hub-and-spoke layout depends on the hub.",
    "An unweighted undirected star is assumed, with unordered source–destination pairs. Real traffic does not necessarily follow shortest paths.",
    "Raw hub betweenness rises quadratically, while the normalized share remains one in this topology.",
    [
      "Add spokes to a hub",
      "Start with four leaves attached to the same hub.",
      8,
      "The number of leaf pairs depending on the hub rises from six to twenty-eight.",
    ],
    [
      "Betweenness is simply degree written on a different scale.",
      "Betweenness depends on paths throughout the graph. Two vertices with equal degree can have different path roles.",
    ],
    [
      "What would a direct connection between two leaves change?",
      "The two leaves would have a shorter direct path, removing their pair’s contribution to hub betweenness.",
    ],
    "Where would extra links most reduce dependency on a hub you use?",
    models["network-betweenness"],
    sources[0],
  ),
  lesson(
    "network-diameter",
    "Network Diameter",
    "Network diameter is the maximum shortest-path distance among pairs of vertices in a connected graph.",
    "An n-vertex path has diameter n−1. Joining its endpoints into an unweighted cycle reduces diameter to floor(n/2).",
    "Compare worst-case hops before adding a simple backup link between endpoints.",
    "All links have equal length and nodes are connected. The model does not estimate demand or travel time.",
    "Compare extremes rather than typical paths. The same added link affects some pairs much more than others.",
    [
      "Turn a long chain into a loop",
      "Begin with six vertices and inspect both topologies.",
      10,
      "The path’s worst distance is nine hops while the cycle’s worst is five.",
    ],
    [
      "Diameter measures the longest walk anybody could take.",
      "A walk can revisit vertices indefinitely. Diameter uses shortest routes first and then takes their maximum.",
    ],
    [
      "Why does one endpoint link change many pairs?",
      "It offers a second direction around the graph, shortening routes that used to traverse much of the chain.",
    ],
    "Would the same added link matter as much if most trips were between neighbors?",
    models["network-diameter"],
    sources[0],
  ),
  lesson(
    "cycle-space-rank",
    "Cycle Space Dimension",
    "A graph’s cycle space dimension counts independent cycle directions over binary edge membership.",
    "Each added edge beyond a spanning tree contributes an independent cycle. For a connected graph, dimension is edges minus vertices plus one.",
    "Distinguish adding a backup connection from adding another endpoint.",
    "The board starts from a tree on the chosen roster, then adds possible non-tree edges up to a complete graph.",
    "Dimensionality is not the total count of cycles. Several different cycles can combine existing directions.",
    [
      "Add backup links to a tree",
      "Start with ten vertices and one extra link.",
      4,
      "Every extra edge contributes another independent direction. The four extras give cycle-space dimension four.",
    ],
    [
      "A graph with four independent cycles has exactly four simple cycles.",
      "Independent cycles can combine to create additional simple cycles depending on overlap.",
    ],
    [
      "What happens if a new vertex attaches by one edge?",
      "Both the edge and vertex counts rise by one, so the cycle dimension remains unchanged.",
    ],
    "Which independent backup link would matter most for a vulnerable part of your network?",
    models["cycle-space-rank"],
    sources[0],
  ),
];
