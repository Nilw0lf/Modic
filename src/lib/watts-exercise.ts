export type Reading = { title: string; url: string };
export type ResponseOption = { label: string; consequence: string };
export type WattsExercise = {
  id: string;
  name: string;
  definition: string;
  reasoning: string;
  reading: Reading;
  tradition: Reading;
  scenario: string;
  options: [ResponseOption, ResponseOption];
  reveal: string;
  discussion: string;
  limitation: string;
  guideTitle: string;
  misconception: [string, string];
  question: [string, string];
  reflection: string;
};

export function wattsExercise(
  reading: Reading,
  tradition: Reading,
  id: string,
  name: string,
  definition: string,
  reasoning: string,
  scenario: string,
  choices: [string, string, string, string],
  reveal: string,
  discussion: string,
  limitation: string,
  guideTitle: string,
  misconception: [string, string],
  question: [string, string],
  reflection: string,
): WattsExercise {
  return {
    id,
    name,
    definition,
    reasoning,
    reading,
    tradition,
    scenario,
    options: [
      { label: choices[0], consequence: choices[1] },
      { label: choices[2], consequence: choices[3] },
    ],
    reveal,
    discussion,
    limitation,
    guideTitle,
    misconception,
    question,
    reflection,
  };
}
