import { guide } from "./types";
import {
  labResults,
  labValue,
  type LabModel,
} from "@/lib/simulations/atlas-labs";

type Source = { title: string; url: string };
export type LabContext = {
  category: string;
  source: Source;
  title: string;
  description: string;
};

export function field(context: LabContext) {
  return (
    id: string,
    name: string,
    definition: string,
    mechanism: string,
    application: string,
    limitation: string,
    interpretation: string,
    walkthrough: [
      title: string,
      setup: string,
      adjustment: number,
      conclusion: string,
    ],
    misconception: [claim: string, correction: string],
    question: [question: string, answer: string],
    reflection: string,
    model: LabModel,
    source: Source = context.source,
  ) => {
    const [title, setup, adjusted, conclusion] = walkthrough;
    const initial = model.dials.map((dial) => dial[3]);
    const changed = [adjusted, ...initial.slice(1)];
    const expected = (values: number[]) => {
      const [label, value, unit] = labResults(model, values)[model.trace];
      return `${label} is ${labValue(value, unit)}`;
    };
    const range = model.dials[0];
    return {
      id,
      name,
      definition,
      mechanism,
      application,
      limitation,
      interpretation,
      category: context.category,
      source,
      context,
      model,
      readerGuide: guide(
        definition,
        mechanism,
        interpretation,
        [
          title,
          `${setup} At reset, ${expected(initial)} in the teaching model.`,
          `Set ${range[0]} to ${adjusted}, holding the other inputs fixed. ${expected(changed)} at this setting.`,
          conclusion,
        ],
        misconception,
        question,
        reflection,
      ),
    };
  };
}
export type AtlasLab = ReturnType<ReturnType<typeof field>>;
