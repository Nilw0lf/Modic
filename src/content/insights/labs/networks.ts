import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/networks";

export const networksInsight = defineLabInsight(labs, sources, {
  slug: "network-density-clustering-betweenness-diameter",
  title: "Network Density, Clustering and Betweenness Explained",
  topic: "Networks & society",
  description:
    "Compare five graph statistics and see why a dense network can answer a different question from a tightly clustered or vulnerable one.",
  intro:
    "A network can gain many members without gaining any edges. One hub can sit on thousands of possible trips even if its neighborhood contains few links among the spokes. Five graph statistics describe different parts of that picture. This guide offers a way to choose by asking whether you care about contacts, local closure, routes, or redundancy.",
  takeaway:
    "Choose the roster and link definition first. Then decide whether your question concerns the whole graph, one neighborhood, or shortest routes.",
  setup:
    "Keep six undirected links in the network and vary the number of people in its roster. Imagine that the additional people are isolated. This is a controlled way to check what happens to the denominator without changing existing connections.",
  sections: [
    {
      title: "When the roster grows faster than connections",
      paragraphs: [
        "The number of possible undirected links grows roughly with the square of node count. The same edge count therefore looks much sparser in a larger community. A fair comparison needs a common rule for including people with no measured contacts.",
        "Local clustering narrows the scope to pairs among a person’s neighbors. Adding contacts who have never met one another can raise degree while lowering clustering. Calling that a decrease in social activity would miss the difference between expansion of the neighborhood and closure within it.",
      ],
    },
    {
      title: "The paths through a hub can grow much faster than its degree",
      paragraphs: [
        "Betweenness asks who lies along shortest connections between endpoints. A new spoke in a star adds more than one relevant pair because it can communicate through the hub with every existing spoke. The raw score therefore grows more quickly than the hub’s count of immediate contacts.",
        "In another layout, multiple routes can be equally short, spreading one origin-destination pair’s contribution. Weights, direction and actual route choices also matter. If your question is observed traffic, compare modeled routes with a flow record instead of treating graph topology as the demand dataset.",
      ],
    },
    {
      title: "Backup routes can change the extremes",
      paragraphs: [
        "Closing a chain into a ring cuts the worst shortest-path distance and can offer another path around a failure. Network diameter reports the longest shortest route, not average route length. If most travelers visit nearest neighbors, its improvement may matter less than the headline change suggests.",
        "An added link beyond a spanning tree increases independent cycle space. This is a count of redundant directions in a precise algebraic sense, not a full resilience score. The new edge might create a small loop on the periphery while leaving a vital bottleneck in place.",
      ],
    },
  ],
  deeper:
    "The units of an edge are a measurement decision. A message exchanged once, a friendship claim and a shared trip may all yield different graphs on the same people. State the observation window and whether edges are directed, weighted or aggregated before interpreting comparisons. A connected graph with a short diameter can still depend on a narrow bridge. Measure connectivity again after removing that bridge and see which groups can communicate. That extra check measures a response to a specific failure instead of inferring resilience from a statistic about the intact graph.",
  reflection:
    "Which missing link would most change a real network’s routes while barely changing its density?",
  checks: [
    "Include disconnected members consistently when comparing density.",
    "Use local clustering to ask about links among neighbors rather than contact volume.",
    "Trace candidate shortest routes before treating a vertex as a broker.",
    "Check the geography of backup paths alongside their count.",
  ],
  tasks: [
    "Enlarge the vertex roster without changing the edge count.",
    "Add contacts and compare clustering with degree.",
    "Increase spokes and compare raw and normalized hub scores.",
    "Compare the maximum shortest route in a chain and a ring.",
    "Compare tree links and independent cycle additions.",
  ],
});
