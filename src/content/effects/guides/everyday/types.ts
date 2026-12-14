export type EverydayCase = {
  id: string;
  name: string;
  label: string;
  min: number;
  max: number;
  start: number;
  step: number;
  output: string;
  rule: string;
  claim: string;
  correction: string;
  tip: string;
  calculate: (value: number) => number;
};
export type EverydayTopic = {
  key: string;
  category: string;
  title: string;
  slug: string;
  intro: string;
  analysis: string;
  reflection: string;
  story: string;
  headings: string[];
  cases: EverydayCase[];
};
