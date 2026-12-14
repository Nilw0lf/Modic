import { guide } from "../types";
import type { Entry } from "@/data/expansion";
import { auction } from "./auction";
import { strategy } from "./strategy";
import { prices } from "./prices";
import { dice } from "./dice";
import { networks } from "./networks";
import { choices } from "./choices";
import { data } from "./data";
import { logic } from "./logic";
import { resource } from "./resource";
import { vote } from "./vote";
export const challengeGroups = [
  auction,
  strategy,
  prices,
  dice,
  networks,
  choices,
  data,
  logic,
  resource,
  vote,
];
const networksBook = {
  title: "Easley and Kleinberg, Networks, Crowds, and Markets",
  url: "https://www.cs.cornell.edu/home/kleinber/networks-book/",
};
const probability = {
  title: "Penn State, Introduction to Probability Theory",
  url: "https://online.stat.psu.edu/stat414/",
};
const book = (title: string, path: string) => ({
  title: "OpenStax · " + title,
  url: "https://openstax.org/details/books/" + path,
});
const economics = book("Principles of Economics 3e", "principles-economics-3e");
const math = book("Contemporary Mathematics", "contemporary-mathematics");
const sources: Record<string, Entry["source"]> = {
  games: networksBook,
  markets: economics,
  probability,
  social: networksBook,
  behavior: economics,
  causality: book("Introductory Statistics 2e", "introductory-statistics-2e"),
  learning: math,
  complexity: math,
  collective: math,
};
export const challenges = challengeGroups.flatMap((group) => group.rounds);
export const challengeGuides = Object.fromEntries(
  challenges.map((r) => [
    r.id,
    guide(
      r.definition,
      r.hint,
      `The answer is “${r.answer}”. ${r.reason}`,
      [`Try the ${r.name.toLowerCase()}`, r.prompt, r.hint, r.reason],
      [r.myth, r.reason],
      [r.question, r.reply],
      `What would need to change in this example for “${r.alternative}” to make sense in the ${r.name.toLowerCase()}?`,
    ),
  ]),
);
export const challengeEntries: Entry[] = challengeGroups.flatMap((group) =>
  group.rounds.map((r, i) => ({
    id: r.id,
    name: r.name,
    title: r.name,
    description: r.definition,
    question: r.prompt,
    idea: r.reply,
    mechanism: r.reason,
    example: r.prompt,
    categories: [group.category],
    controls: [],
    preset: {},
    challenge: r.hint,
    format: "game",
    limitation:
      "This puzzle uses the stated rules and illustrative values. Changing the assumptions can change the outcome.",
    source: sources[group.category],
    related: [
      group.related,
      group.rounds[(i + 1) % 10].id,
      group.rounds[(i + 9) % 10].id,
    ],
  })),
);
export const challengeCollections = challengeGroups.map((group) => ({
  title: group.title,
  description: group.rounds[0].definition,
  slugs: group.rounds.map((r) => r.id),
}));
