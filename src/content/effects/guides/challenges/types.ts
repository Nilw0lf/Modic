export type Round = {
  id: string;
  name: string;
  prompt: string;
  answer: string;
  alternative: string;
  reason: string;
  myth: string;
  question: string;
  reply: string;
  definition: string;
  hint: string;
};
export type ChallengeGroup = {
  category: string;
  title: string;
  related: string;
  rounds: Round[];
};
