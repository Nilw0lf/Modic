export type Round = {
  tip: string;
  name: string;
  label: string;
  min: number;
  max: number;
  start: number;
  output: string;
  rule: string;
  myth: string;
  reason: string;
  calculate: (x: number) => number;
};
export type Playbook = {
  category: string;
  anchor: string;
  title: string;
  intro: string;
  example: string;
  reflection: string;
  rounds: Round[];
};
