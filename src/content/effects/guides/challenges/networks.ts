import type { ChallengeGroup } from "./types";
export const networks: ChallengeGroup = {
  category: "social",
  title: "Trace a social network",
  related: "friendship-paradox",
  rounds: [
    {
      id: "six-degrees-of-separation-puzzle",
      name: "Six Degrees of Separation Puzzle",
      prompt:
        "A message goes from Ada to Bo to Cam to Dee. A direct Bo to Dee link opens. How many links does the shortest trip now use?",
      answer: "Two",
      alternative: "Three",
      reason:
        "Network distance counts edges on a shortest path. Ada can reach Dee through Bo without passing through Cam.",
      myth: "Count everyone on the path.",
      question: "Do extra routes increase distance?",
      reply:
        "Adding an optional edge cannot make an existing shortest route longer.",
      definition:
        "Social distance measures the fewest connections between two people.",
      hint: "Trace the route using arrows and count the arrows rather than the names.",
    },
    {
      id: "network-bridge-game",
      name: "Network Bridge Game",
      prompt:
        "Two friend groups have many internal links and one shared connection between groups. Which removal separates the groups?",
      answer: "The shared connection",
      alternative: "A link inside a triangle",
      reason:
        "A bridge is an edge whose removal increases the number of connected components. A triangle offers a detour around any one edge.",
      myth: "The busiest looking link is essential.",
      question: "What if another cross link appears?",
      reply:
        "The original connection then has a detour and loses its bridge status.",
      definition:
        "A network bridge provides the sole route connecting two parts of a network.",
      hint: "Erase one link at a time and check whether a detour still exists.",
    },
    {
      id: "mutual-friends-puzzle",
      name: "Mutual Friends Puzzle",
      prompt:
        "Mia lists Jo, Lee and Kai. Ray lists Lee, Kai and Sam. How many distinct people are friends of both?",
      answer: "Two",
      alternative: "Four",
      reason:
        "Common neighbors are the intersection of two lists. Lee and Kai occur in both while the other two occur once.",
      myth: "Count every distinct name.",
      question: "What does four measure here?",
      reply: "Four is the size of the combined list after removing duplicates.",
      definition:
        "Mutual friends are the people connected to both members of a pair.",
      hint: "Circle each name that appears in both lists and count it once.",
    },
    {
      id: "social-network-clustering-quiz",
      name: "Social Network Clustering Quiz",
      prompt:
        "Your three friends could form three pairs. Two pairs know each other. What is your local clustering coefficient?",
      answer: "Two thirds",
      alternative: "One third",
      reason:
        "Local clustering measures the share of possible neighbor pairs that are connected. Two existing links fill three possible slots.",
      myth: "Count your own friendships too.",
      question: "Would one extra friendship close the group?",
      reply: "Connecting the missing pair would raise the share to one.",
      definition:
        "Local clustering describes how interconnected one person’s neighbors are.",
      hint: "Draw a line for every possible pair among the friends before counting real links.",
    },
    {
      id: "betweenness-centrality-game",
      name: "Betweenness Centrality Game",
      prompt:
        "Three leaves connect only to one hub. How many shortest paths between distinct unordered leaf pairs pass through it?",
      answer: "Three",
      alternative: "Six",
      reason:
        "Betweenness counts shortest paths that travel through a node. Three unordered pairs of leaves all require the hub.",
      myth: "Count each direction separately.",
      question: "When would six be appropriate?",
      reply:
        "Counting ordered trips instead of unordered pairs would double the total.",
      definition:
        "Betweenness measures how often a person lies on shortest routes between others.",
      hint: "Write each pair once and exclude routes that start or end at the hub.",
    },
    {
      id: "closeness-centrality-puzzle",
      name: "Closeness Centrality Puzzle",
      prompt:
        "Five houses stand in a chain. Choose a delivery base with the smallest total number of steps to the other houses.",
      answer: "Middle house",
      alternative: "End house",
      reason:
        "Closeness rewards short distances to the rest of a connected network. The middle totals six steps and an end totals ten.",
      myth: "The end can serve everyone just as quickly.",
      question: "What if the two ends connect?",
      reply: "The resulting ring gives every house the same distance pattern.",
      definition:
        "Closeness centrality uses distances from a node to other reachable nodes.",
      hint: "Add the trips from each possible base to the other four homes.",
    },
    {
      id: "network-effect-calculator-game",
      name: "Network Effect Calculator Game",
      prompt:
        "A chat group grows from four to five members. How many new one to one conversations become possible?",
      answer: "Four",
      alternative: "Five",
      reason:
        "Each newcomer can form one new pair with every existing member. A person cannot form a new two person conversation alone.",
      myth: "Every new pair has equal economic value.",
      question: "Does more connectivity ensure more activity?",
      reply:
        "Possible conversations can remain unused when people have no reason to talk.",
      definition:
        "A direct network effect can arise when new participants create potential interactions for existing users.",
      hint: "Draw only the links made possible by the latest arrival.",
    },
    {
      id: "viral-sharing-threshold",
      name: "Viral Sharing Threshold",
      prompt:
        "Each reader shares with four new people and one quarter of recipients pass it on. On average does the next generation of sharers grow?",
      answer: "It stays level",
      alternative: "It quadruples",
      reason:
        "The expected number of new sharers is reach times participation. Four opportunities at one quarter produce one expected successor.",
      myth: "An average of one guarantees survival.",
      question: "Could a generation have no successors?",
      reply:
        "All four recipients can decline even when the expected count equals one.",
      definition:
        "A sharing threshold marks the point where each sharer produces one new sharer on average.",
      hint: "Count distinct new recipients before applying the fraction who pass a message on.",
    },
    {
      id: "majority-illusion-game",
      name: "Majority Illusion Game",
      prompt:
        "One active account connects to five quiet accounts that have no other links. How many quiet accounts see an entirely active neighborhood?",
      answer: "Five",
      alternative: "One",
      reason:
        "A highly connected minority can dominate local views. Every quiet account sees only the hub although just one account is active.",
      myth: "Local feeds represent the population.",
      question: "What would change the local picture?",
      reply: "Adding links among quiet users gives each one a wider sample.",
      definition:
        "The majority illusion makes a rare trait appear common among immediate contacts.",
      hint: "Inspect what a single quiet account sees before counting all accounts.",
    },
    {
      id: "social-contagion-threshold",
      name: "Social Contagion Threshold",
      prompt:
        "A student joins when at least half of four friends join. One is already in. How many more are needed?",
      answer: "One",
      alternative: "Two",
      reason:
        "A threshold rule compares the active share with a cutoff. Two out of four reaches half and one friend already counts.",
      myth: "Half means strictly more than half.",
      question: "What if the rule says a majority?",
      reply: "Three friends would be required under a strict majority.",
      definition:
        "Social threshold models describe choices that depend on how many contacts have already acted.",
      hint: "Translate the stated percentage into a whole number of friends first.",
    },
  ],
};
