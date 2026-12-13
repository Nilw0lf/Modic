import {
  context as insecurityContext,
  exercises as insecurity,
} from "./insecurity";
import { context as selfContext, exercises as self } from "./self";
import { context as taoContext, exercises as tao } from "./tao";
import { context as zenContext, exercises as zen } from "./zen";
import { guide, type ReaderGuide } from "../types";
import type { Entry } from "@/data/expansion";
import type { Thinker } from "@/types/catalog";
const groups = [
  { context: insecurityContext, exercises: insecurity },
  { context: selfContext, exercises: self },
  { context: taoContext, exercises: tao },
  { context: zenContext, exercises: zen },
];
export const wattsExercises = groups.flatMap((group) => group.exercises);
export const wattsThinker: Thinker = {
  id: "alan-watts",
  slug: "alan-watts",
  name: "Alan Watts",
  areaIds: ["philosophy", "watts"],
  description:
    "Alan Watts (1915–1973) was a writer and lecturer who interpreted Zen, Daoism and Indian philosophy for English-speaking audiences. This collection compares ideas from The Wisdom of Insecurity, The Book, The Way of Zen and Tao: The Watercourse Way, completed with Al Chung-liang Huang.",
};
export const wattsCollections = groups.map(({ context, exercises }) => ({
  ...context,
  slugs: exercises.map((exercise) => exercise.id),
}));
export const wattsEntries: Entry[] = groups.flatMap(({ exercises }) =>
  exercises.map((item) => ({
    id: item.id,
    name: item.name,
    title: item.name,
    description: item.definition,
    categories: ["watts", "philosophy"],
    thinker: wattsThinker.id,
    relationship: "DISCUSSED",
    attributionStatus: "provisional",
    question: item.scenario,
    controls: [],
    preset: {},
    challenge: "Choose an interpretation and reconsider it after the reveal",
    idea: item.definition,
    mechanism: item.reasoning,
    example: item.scenario,
    limitation: item.limitation,
    source: item.reading,
    format: "thought-experiment",
    related: exercises
      .filter((other) => other.id !== item.id)
      .slice(0, 3)
      .map((other) => other.id),
  })),
);
export const wattsGuides: Record<string, ReaderGuide> = Object.fromEntries(
  wattsExercises.map((item) => [
    item.id,
    guide(
      item.definition,
      item.reasoning,
      item.discussion,
      [
        item.guideTitle,
        `${item.scenario} Begin with “${item.options[0].label}.” ${item.options[0].consequence}`,
        `Reveal the new detail. ${item.reveal}`,
        `Compare with “${item.options[1].label}.” ${item.options[1].consequence} Decide whether you would keep or revise the first interpretation.`,
      ],
      item.misconception,
      item.question,
      item.reflection,
    ),
  ]),
);
export const wattsReadings = Object.fromEntries(
  wattsExercises.map((item) => [item.id, [item.tradition]]),
);
