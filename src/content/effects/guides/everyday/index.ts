import type { Entry } from "@/data/expansion";
import type { EverydayCase } from "./types";
import { guide } from "../types";
import { labValue } from "@/lib/simulations/atlas-labs";
import { topic as shopping } from "./shopping";
import { topic as kitchen } from "./kitchen";
import { topic as travel } from "./travel";
import { topic as garden } from "./garden";
import { topic as photos } from "./photos";
import { topic as sound } from "./sound";
import { topic as water } from "./water";
import { topic as sports } from "./sports";
import { topic as writing } from "./writing";
import { topic as events } from "./events";
import { topic as housing } from "./housing";
import { topic as games } from "./games";
import { topic as news } from "./news";
import { topic as sky } from "./sky";
import { topic as craft } from "./craft";
import { topic as energy } from "./energy";
import { topic as maps } from "./maps";
import { topic as markets } from "./markets";
import { topic as nature } from "./nature";
import { topic as design } from "./design";
export const topics = [
  shopping,
  kitchen,
  travel,
  garden,
  photos,
  sound,
  water,
  sports,
  writing,
  events,
  housing,
  games,
  news,
  sky,
  craft,
  energy,
  maps,
  markets,
  nature,
  design,
];
const books = {
  math: [
    "Contemporary Mathematics",
    "contemporary-mathematics",
    "Ratios, rounding and everyday comparisons",
  ],
  arithmetic: [
    "Prealgebra 2e",
    "prealgebra-2e",
    "Unit conversions, fractions and percentages",
  ],
  physics: [
    "College Physics 2e",
    "college-physics-2e",
    "Motion, light and physical measurements",
  ],
  stats: [
    "Introductory Statistics 2e",
    "introductory-statistics-2e",
    "Probability, averages and sampling",
  ],
  biology: ["Biology 2e", "biology-2e", "Populations, habitats and ecology"],
  economy: [
    "Principles of Economics 3e",
    "principles-economics-3e",
    "Prices, costs and incentives",
  ],
  sky: [
    "Astronomy 2e",
    "astronomy-2e",
    "Distances and apparent motion in the sky",
  ],
};
const subjects: Record<string, (keyof typeof books)[]> = {
  Shopping: ["economy", "arithmetic"],
  Kitchen: ["arithmetic", "math"],
  Travel: ["physics", "math"],
  Garden: ["biology", "math"],
  Photos: ["physics", "math"],
  Sound: ["math", "physics"],
  Water: ["physics", "arithmetic"],
  Sports: ["stats", "math"],
  Writing: ["arithmetic", "math"],
  Events: ["math", "stats"],
  Housing: ["math", "arithmetic"],
  Games: ["stats", "math"],
  News: ["stats", "arithmetic"],
  Sky: ["sky", "physics"],
  Craft: ["arithmetic", "math"],
  Energy: ["physics", "economy"],
  Maps: ["math", "physics"],
  Markets: ["economy", "arithmetic"],
  Nature: ["biology", "stats"],
  Design: ["math", "physics"],
};
export function references(key: string) {
  return subjects[key].map((id) => {
    const [title, path, note] = books[id];
    return {
      title: "OpenStax · " + title,
      url: "https://openstax.org/details/books/" + path,
      note,
    };
  });
}
export const everydayCases = topics.flatMap((topic) => topic.cases);
export function compare(item: EverydayCase) {
  const { min, max, start, step, calculate } = item;
  const ticks = Array.from(
    { length: 1 + (max - min) / step },
    (_, i) => min + i * step,
  );
  const first = calculate(start);
  const target =
    ticks.find(
      (x) => x > start && labValue(calculate(x)) !== labValue(first),
    ) ??
    ticks
      .reverse()
      .find((x) => x < start && labValue(calculate(x)) !== labValue(first)) ??
    start;
  const second = calculate(target);
  return { target, first, second };
}
export const everydayGuides = Object.fromEntries(
  everydayCases.map((item) => {
    const { name, label, start, output, rule, claim, correction, tip } = item;
    const { target, first, second } = compare(item);
    const result = `At ${label.toLowerCase()} = ${target}, the reading for “${output}” moves from ${labValue(first)} to ${labValue(second)}.`;
    return [
      item.id,
      guide(
        rule,
        correction,
        result,
        [
          `Try ${name.toLowerCase()} with two settings`,
          `Begin with “${label}” at ${start}. Check the starting result of ${labValue(first)} for “${output}”.`,
          `Predict whether “${output}” will rise or fall when you set “${label}” to ${target}. Check your prediction against ${labValue(second)}.`,
          tip,
        ],
        [claim, correction],
        [`How can I check the assumptions behind ${name.toLowerCase()}?`, tip],
        `When might someone assume “${claim.slice(0, -1)}” and what would you show them first?`,
      ),
    ];
  }),
);
export const everydayEntries: Entry[] = topics.flatMap((topic) =>
  topic.cases.map((item, index) => ({
    id: item.id,
    name: item.name,
    title: item.name,
    description: item.rule,
    idea: item.rule,
    categories: [topic.category],
    question: `What happens to “${item.output}” when you change “${item.label}”?`,
    mechanism: item.correction,
    example: item.tip,
    limitation: `This example varies only “${item.label}”. All other conditions in the example stay fixed.`,
    controls: [],
    preset: {},
    challenge: "Predict the change and check your answer",
    source: references(topic.key)[0],
    related: [1, 2, 9].map(
      (offset) => topic.cases[(index + offset) % topic.cases.length].id,
    ),
  })),
);
