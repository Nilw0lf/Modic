import PlaybookGame from "./PlaybookGame";
import { cases } from "@/content/effects/guides/playbooks/models";
import ChallengeGame from "./ChallengeGame";
import { challengeGroups } from "@/content/effects/guides/challenges";
import EverydayPrediction from "./EverydayPrediction";
import { everydayCases } from "@/content/effects/guides/everyday";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { atlasLabSimulations } from "./atlas-lab-registry";
import { wattsExercises } from "@/content/effects/guides/watts";
import WattsExercise from "./WattsExercise";
import { prismEntries } from "@/data/prism-expansion";
const PrismExperiment = dynamic(() => import("./prism/PrismExperiment"));
import { mosaicEntries } from "@/data/mosaic-expansion";
const MosaicExperiment = dynamic(() => import("./mosaic/MosaicExperiment"));
import { horizonEntries } from "@/data/horizons-expansion";
const HorizonsExperiment = dynamic(
  () => import("./horizons/HorizonsExperiment"),
  {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  },
);
import { depthEntries } from "@/data/depth-expansion";
const DepthExperiment = dynamic(() => import("./depth/DepthExperiment"), {
  loading: () => (
    <div className="simulation-loading">Preparing the experiment…</div>
  ),
});
import { newExperiments } from "@/data/expansion";
import { simpleEntries } from "@/data/simple-expansion";
import { discoveryEntries } from "@/data/discovery-expansion";
import { frontierEntries } from "@/data/frontier-expansion";
import { financeEntries } from "@/data/finance-expansion";
import { philosophyEntries } from "@/data/philosophy-expansion";
const PhilosophyExperiment = dynamic(
  () => import("./philosophy/PhilosophyExperiment"),
  {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  },
);
const FinanceExperiment = dynamic(() => import("./finance/FinanceExperiment"), {
  loading: () => (
    <div className="simulation-loading">Preparing the experiment…</div>
  ),
});
const FrontierExperiment = dynamic(
  () => import("./frontier/FrontierExperiment"),
  {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  },
);
const DiscoveryExperiment = dynamic(
  () => import("./discovery/DiscoveryExperiment"),
  {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  },
);
const SimpleExperiment = dynamic(() => import("./simple/SimpleExperiment"), {
  loading: () => (
    <div className="simulation-loading">Preparing the experiment…</div>
  ),
});
const EverydayExperiment = dynamic(
  () => import("./everyday/EverydayExperiment"),
  {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  },
);
export const simulations: Record<string, ComponentType> = {
  ...Object.fromEntries(
    everydayCases.map((item) => [
      item.id,
      function Prediction() {
        return <EverydayPrediction id={item.id} key={item.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    challengeGroups.flatMap((group) =>
      group.rounds.map((round, start) => [
        round.id,
        function Challenge() {
          return <ChallengeGame key={round.id} group={group} start={start} />;
        },
      ]),
    ),
  ),
  ...Object.fromEntries(
    cases.map(({ id }) => [
      id,
      function TargetGame() {
        return <PlaybookGame key={id} id={id} />;
      },
    ]),
  ),
  ...atlasLabSimulations,
  ...Object.fromEntries(
    wattsExercises.map((exercise) => [
      exercise.id,
      function WattsBoard() {
        return <WattsExercise key={exercise.id} exercise={exercise} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    prismEntries.map((entry) => [
      entry.id,
      function PrismConceptExperiment() {
        return <PrismExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    mosaicEntries.map((entry) => [
      entry.id,
      function MosaicConceptExperiment() {
        return <MosaicExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    horizonEntries.map((entry) => [
      entry.id,
      function HorizonConceptExperiment() {
        return <HorizonsExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    depthEntries.map((entry) => [
      entry.id,
      function DepthConceptExperiment() {
        return <DepthExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    philosophyEntries.map((entry) => [
      entry.id,
      function PhilosophyConceptExperiment() {
        return <PhilosophyExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    financeEntries.map((entry) => [
      entry.id,
      function FinanceConceptExperiment() {
        return <FinanceExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    frontierEntries.map((entry) => [
      entry.id,
      function FrontierConceptExperiment() {
        return <FrontierExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    discoveryEntries.map((entry) => [
      entry.id,
      function DiscoveryConceptExperiment() {
        return <DiscoveryExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    simpleEntries.map((entry) => [
      entry.id,
      function SimpleConceptExperiment() {
        return <SimpleExperiment id={entry.id} />;
      },
    ]),
  ),
  ...Object.fromEntries(
    newExperiments.map((entry) => [
      entry.id,
      function ConceptExperiment() {
        return <EverydayExperiment id={entry.id} />;
      },
    ]),
  ),
  "base-rate": dynamic(() => import("./foundations/BaseRate")),
  regression: dynamic(() => import("./foundations/Regression")),
  "power-laws": dynamic(() => import("./foundations/PowerLaws")),
  network: dynamic(() => import("./foundations/Network")),
  "gamblers-ruin": dynamic(() => import("./ruin/GamblerRuinSimulation"), {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  }),
  lindy: dynamic(() => import("./lindy/LindySimulation"), {
    loading: () => (
      <div className="simulation-loading">Preparing the experiment…</div>
    ),
  }),
};
