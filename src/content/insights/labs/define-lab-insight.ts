import type { Insight } from "../types";
import type { AtlasLab } from "@/content/effects/guides/lab-definition";

type Brief = Pick<
  Insight,
  | "slug"
  | "title"
  | "topic"
  | "description"
  | "intro"
  | "takeaway"
  | "reflection"
> & {
  setup: string;
  sections: { title: string; paragraphs: string[] }[];
  deeper: string;
  checks: string[];
  tasks: string[];
};

export function defineLabInsight(
  labs: AtlasLab[],
  sources: AtlasLab["source"][],
  { setup, sections, deeper, checks, tasks, ...article }: Brief,
): Insight {
  const [anchor, comparison, third, fourth, fifth] = labs;
  const readings = sources.slice(0, 2);
  const link = (lab: AtlasLab) => `[${lab.name}](/effects/${lab.id})`;
  return {
    ...article,
    published: "2026-12-07",
    sections: [
      {
        ...sections[0],
        id: "main-distinction",
        paragraphs: [
          ...sections[0].paragraphs,
          `Compare ${link(anchor)} and ${link(comparison)} directly. ${anchor.interpretation} ${comparison.interpretation}`,
          `Background reading: [${readings[0].title}](${readings[0].url}).`,
        ],
      },
      {
        id: "worked-example",
        title: `Worked example: ${anchor.readerGuide.scenario.title.toLowerCase()}`,
        paragraphs: [setup],
        steps: anchor.readerGuide.scenario.steps,
      },
      {
        ...sections[1],
        id: "compare-models",
        paragraphs: [
          ...sections[1].paragraphs,
          `Run ${link(third)} next. ${third.mechanism} ${third.limitation}`,
        ],
      },
      {
        ...sections[2],
        id: "interpret-results",
      },
      {
        id: "further-tests",
        title: "Two follow-up experiments",
        paragraphs: [
          `In ${link(fourth)}, ${tasks[3].charAt(0).toLowerCase() + tasks[3].slice(1)} ${fourth.readerGuide.scenario.steps[2]}`,
          `In ${link(fifth)}, ${tasks[4].charAt(0).toLowerCase() + tasks[4].slice(1)} ${fifth.readerGuide.scenario.steps[2]}`,
          `Further reading: [${readings[1].title}](${readings[1].url}).`,
        ],
        deeper: { title: "One assumption to test", text: deeper },
      },
      {
        id: "checklist",
        title: "What to check before applying the result",
        paragraphs: [`${comparison.limitation} ${fifth.limitation}`],
        checklist: checks,
      },
    ],
    experiments: [anchor, comparison, third].map((lab, i) => ({
      slug: lab.id,
      task: tasks[i],
    })),
    sources: readings.map((source, i) => ({
      ...source,
      note:
        i === 0
          ? "Background for the definitions and model assumptions."
          : "Further reading for comparison and applications.",
    })),
  };
}
