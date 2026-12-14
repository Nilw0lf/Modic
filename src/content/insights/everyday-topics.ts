import {
  topics,
  references,
  everydayGuides,
  compare,
} from "@/content/effects/guides/everyday";
import type { EverydayCase } from "@/content/effects/guides/everyday/types";
import type { Insight } from "./types";
import { labValue } from "@/lib/simulations/atlas-labs";

function comparison(item: EverydayCase, index: number) {
  const { label, start, output, rule, tip, correction } = item;
  const { target, first, second } = compare(item);
  const link = `[${item.name}](/effects/${item.id})`;
  const change = [
    `Move “${label}” from ${start} to ${target}. The reading for “${output}” goes from ${labValue(first)} to ${labValue(second)}.`,
    `For “${label}”, try ${start} first and then ${target}. Compare the figures for “${output}” at each setting, ${labValue(first)} and ${labValue(second)} respectively.`,
    `With “${label}” set to ${start}, you get ${labValue(first)} for “${output}”. A setting of ${target} gives ${labValue(second)}.`,
    `Look at “${output}” before and after changing “${label}” from ${start} to ${target}. Can you explain the shift from ${labValue(first)} to ${labValue(second)}?`,
    `The starting value of ${labValue(first)} for “${output}” becomes ${labValue(second)} as “${label}” moves from ${start} to ${target}.`,
  ][index % 5];
  return [`${link}. ${rule} ${change} ${correction}`, tip];
}
export const everydayInsights: Insight[] = topics.map((topic) => {
  const { title, slug, key, intro, story, cases, headings } = topic;
  const sources = references(key);
  const worked = everydayGuides[cases[0].id].scenario;
  return {
    title,
    slug,
    topic: "Everyday questions",
    published: "2026-12-14",
    intro,
    description: intro.split(". ").slice(0, 2).join(". ") + ".",
    takeaway: topic.analysis.split(". ")[0] + ".",
    reflection: topic.reflection,
    sections: [
      {
        id: "worked-example",
        title: worked.title,
        paragraphs: [story, topic.analysis],
        steps: worked.steps,
      },
      ...headings.map((heading, i) => ({
        id: "comparison-" + (i + 1),
        title: heading,
        paragraphs: cases
          .slice(i * 2, i * 2 + 2)
          .flatMap((item, j) => comparison(item, i * 2 + j)),
      })),
      {
        id: "check-your-assumptions",
        title: "What to check before using the numbers",
        paragraphs: sources.map(
          (source) =>
            `[${source.title}](${source.url}) covers ${source.note.toLowerCase()}. `,
        ),
        checklist: [2, 5, 9].map(
          (i) =>
            `Test the claim “${cases[i].claim}” by changing ${cases[i].label.toLowerCase()} and watching the result.`,
        ),
        deeper: {
          title: "Where the example stops",
          text: `The figures here are illustrative. ${cases[8].rule} Try replacing that assumption with an observation of your own. Which of the conclusions would still hold?`,
        },
      },
    ],
    experiments: [0, 4, 8].map((i) => ({
      slug: cases[i].id,
      task: cases[i].tip,
    })),
    sources,
  };
});
