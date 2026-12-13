import type { AtlasLab } from "@/content/effects/guides/lab-definition";
import { wattsGuides } from "@/content/effects/guides/watts";
import type { Reading, WattsExercise } from "@/lib/watts-exercise";
import type { Insight } from "../types";

type Brief = Pick<
  Insight,
  | "slug"
  | "title"
  | "description"
  | "topic"
  | "intro"
  | "takeaway"
  | "reflection"
> & {
  setup: string;
  analysis: Array<{ title: string; paragraphs: string[] }>;
  checks: string[];
  deep: string;
  tasks: string[];
  extension?: { title: string; paragraphs: string[] };
};
type Activity = AtlasLab | WattsExercise;
const link = (item: Activity) => `[${item.name}](/effects/${item.id})`;

export function releaseInsight(
  activities: Activity[],
  sources: Reading[],
  brief: Brief,
): Insight {
  const [first, second, third, fourth, fifth] = activities;
  const [firstSource, secondSource] = sources;
  const { setup, analysis, checks, deep, tasks, extension, ...article } = brief;
  const guide = (item: Activity) =>
    "readerGuide" in item ? item.readerGuide : wattsGuides[item.id];
  const assumptions = (item: Activity) => item.limitation;
  const contextual = (item: Activity) => {
    const notes = guide(item);
    return `${link(item)}. ${notes.definition} ${notes.readResult}`;
  };
  const worked = guide(first).scenario;
  return {
    ...article,
    published: "2026-12-13",
    sections: [
      {
        ...analysis[0],
        id: "main-idea",
        paragraphs: [
          ...analysis[0].paragraphs,
          contextual(first),
          contextual(second),
          `Source for the main idea: [${firstSource.title}](${firstSource.url}).`,
        ],
      },
      {
        id: "worked-example",
        title: worked.title,
        paragraphs: [setup],
        steps: worked.steps,
      },
      {
        ...analysis[1],
        id: "different-case",
        paragraphs: [
          ...analysis[1].paragraphs,
          contextual(third),
          guide(third).question.answer,
        ],
      },
      {
        ...analysis[2],
        id: "what-changes",
        paragraphs: [
          ...analysis[2].paragraphs,
          contextual(fourth),
          contextual(fifth),
          `Read more: [${secondSource.title}](${secondSource.url}).`,
        ],
        deeper: { title: "A closer look at the assumptions", text: deep },
      },
      {
        id: "compare-your-results",
        title: "Compare your results",
        paragraphs: [
          guide(second).question.answer,
          guide(fourth).question.answer,
          guide(fifth).question.answer,
        ],
      },
      ...(extension ? [{ ...extension, id: "related-models" }] : []),
      {
        id: "checklist",
        title: "What to check",
        paragraphs: [assumptions(first), assumptions(third)],
        checklist: checks,
      },
    ],
    experiments: activities.slice(0, 3).map((item, i) => ({
      slug: item.id,
      task: "options" in item ? item.guideTitle : tasks[i],
    })),
    sources: sources.slice(0, 2).map((source, i) => ({
      ...source,
      note:
        i === 0
          ? "Primary text or technical background for the comparison."
          : "Further context for the assumptions and terminology.",
    })),
  };
}
