import beautyContest from "./beauty-contest";
import tullockContest from "./tullock-contest";
import medianVoter from "./median-voter";
import hotellingLocation from "./hotelling-location";
import nashBargaining from "./nash-bargaining";
import vickreyAuction from "./vickrey-auction";
import stackelbergCompetition from "./stackelberg-competition";
import publicGoods from "./public-goods";
import matchingPennies from "./matching-pennies";
import coordinationGame from "./coordination-game";
import berksonsParadox from "./berksons-paradox";
import inspectionParadox from "./inspection-paradox";
import lawOfSmallNumbers from "./law-of-small-numbers";
import randomSampling from "./random-sampling";
import allaisParadox from "./allais-paradox";
import zenosParadox from "./zenos-paradox";
import soritesParadox from "./sorites-paradox";
import prospectiveMemory from "./prospective-memory";
import fittsLaw from "./fitts-law";
import friendshipParadox from "./friendship-paradox";
import jevonsParadox from "./jevons-paradox";
import cobwebModel from "./cobweb-model";
import lawOfTheMinimum from "./law-of-the-minimum";
import kingmansApproximation from "./kingmans-approximation";
import colonelBlotto from "./colonel-blotto";
import type { Playbook, Round } from "./types";
import { labValue } from "@/lib/simulations/atlas-labs";
export const books: Playbook[] = [
  beautyContest,
  tullockContest,
  medianVoter,
  hotellingLocation,
  nashBargaining,
  vickreyAuction,
  stackelbergCompetition,
  publicGoods,
  matchingPennies,
  coordinationGame,
  berksonsParadox,
  inspectionParadox,
  lawOfSmallNumbers,
  randomSampling,
  allaisParadox,
  zenosParadox,
  soritesParadox,
  prospectiveMemory,
  fittsLaw,
  friendshipParadox,
  jevonsParadox,
  cobwebModel,
  lawOfTheMinimum,
  kingmansApproximation,
  colonelBlotto,
];
export function scenario(r: Round) {
  const { start, min, max, calculate, label, output, name, rule } = r;
  const show = (x: number) => labValue(calculate(x));
  const goal = [
    start * 2,
    Math.floor(start / 2),
    Math.round((max + start) / 2),
    min,
    max,
    ...Array.from({ length: max - min + 1 }, (_, i) => i + min),
  ].find((x) => x >= min && x <= max && show(x) !== show(start));
  if (goal === undefined) throw Error(name);
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const target = calculate(goal);
  const question = `Can you get “${output}” to ${show(goal)} by changing “${label}”?`;
  const limitation = `Illustrative figures for ${name.toLowerCase()}. Only “${label}” varies. The graph samples the range and the readout rounds results.`;
  return {
    ...r,
    id,
    question,
    goal,
    target,
    initial: show(start),
    final: show(goal),
    limitation,
    description: `${rule} Try the interactive calculator and compare two outcomes.`,
  };
}
export const playbooks = books.map((book) => ({
  ...book,
  cases: book.rounds.map(scenario),
}));
export const cases = playbooks.flatMap((book) => book.cases);
