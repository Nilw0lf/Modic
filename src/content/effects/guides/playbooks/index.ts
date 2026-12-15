import { labValue } from "@/lib/simulations/atlas-labs";
import type { Entry } from "@/data/expansion";
import { guide } from "../types";
import { playbooks, cases } from "./models";
const book = (title: string, path: string) => ({
  title: "OpenStax · " + title,
  url: "https://openstax.org/details/books/" + path,
});
const math = book("Contemporary Mathematics", "contemporary-mathematics");
const economics = book("Principles of Economics 3e", "principles-economics-3e");
const stats = book("Introductory Statistics 2e", "introductory-statistics-2e");
const networks = {
  title: "Networks, Crowds, and Markets",
  url: "https://www.cs.cornell.edu/home/kleinber/networks-book/",
};
const probability = {
  title: "Penn State · Probability Theory",
  url: "https://online.stat.psu.edu/stat414/",
};
export const readings: Record<string, Entry["source"][]> = {
  games: [networks, economics],
  social: [networks, math],
  collective: [math, networks],
  markets: [economics, math],
  causality: [stats, probability],
  probability: [probability, stats],
  complexity: [math, probability],
  learning: [probability, math],
  behavior: [math, stats],
};
export const playbookGuides = Object.fromEntries(
  cases.map((r) => {
    const {
      label,
      output,
      name,
      rule,
      reason,
      initial,
      final,
      start,
      goal,
      myth,
    } = r;
    const low = output.toLowerCase();
    const trend = r.target > r.calculate(start) ? "rises" : "falls";
    return [
      r.id,
      guide(
        rule,
        reason,
        `Read the vertical axis as ${low}. Between settings ${start} and ${goal}, the value ${trend} from ${initial} to ${final}.`,
        [
          `Test the ${name.toLowerCase()} example`,
          `Set “${label}” to ${start}. Pin the starting result of ${initial} for comparison.`,
          `Move “${label}” to ${goal} with the other assumptions unchanged.`,
          `Check that “${output}” now reads ${final}. Try a nearby setting to see whether the change continues.`,
        ],
        [myth, reason],
        [
          `How can I reproduce a result of ${final} for ${name.toLowerCase()}?`,
          `Use ${goal} for “${label}”. ${rule}`,
        ],
        `${r.tip} What would you expect to change in the ${name.toLowerCase()} example?`,
      ),
    ];
  }),
);
export const playbookEntries: Entry[] = playbooks.flatMap((b) =>
  b.cases.map((r, i) => ({
    id: r.id,
    name: r.name,
    title: r.name,
    categories: [b.category],
    description: r.rule,
    question: r.question,
    idea: r.rule,
    mechanism: `The calculation accepts whole values from ${r.min} to ${r.max} for “${r.label}”. At the lower end, “${r.output}” reads ${labValue(r.calculate(r.min))}. At the upper end it reads ${labValue(r.calculate(r.max))}. Intermediate results can differ from both.`,
    example: b.example,
    limitation: r.limitation,
    controls: [],
    preset: {},
    challenge: r.question,
    source: readings[b.category][0],
    related: [b.anchor, b.cases[(i + 1) % 10].id, b.cases[(i + 9) % 10].id],
    format: "calculator" as const,
  })),
);
export const playbookCollections = playbooks.map((b) => ({
  title: b.title,
  description: b.intro,
  slugs: b.cases.map((r) => r.id),
}));
