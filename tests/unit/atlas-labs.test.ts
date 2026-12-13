import { describe, it, expect } from "vitest";
import { models as motion } from "@/lib/simulations/lab-models/motion";
import { models as electricity } from "@/lib/simulations/lab-models/electricity";
import { models as fluids } from "@/lib/simulations/lab-models/fluids";
import { models as optics } from "@/lib/simulations/lab-models/optics";
import { models as chemistry } from "@/lib/simulations/lab-models/chemistry";
import { models as astronomy } from "@/lib/simulations/lab-models/astronomy";
import { models as water } from "@/lib/simulations/lab-models/water";
import { models as atmosphere } from "@/lib/simulations/lab-models/atmosphere";
import { models as inheritance } from "@/lib/simulations/lab-models/inheritance";
import { models as ecosystems } from "@/lib/simulations/lab-models/ecosystems";
import { models as distributions } from "@/lib/simulations/lab-models/distributions";
import { models as measurement } from "@/lib/simulations/lab-models/measurement";
import { models as computing } from "@/lib/simulations/lab-models/computing";
import { models as retrieval } from "@/lib/simulations/lab-models/retrieval";
import { models as networks } from "@/lib/simulations/lab-models/networks";
import { models as linguistics } from "@/lib/simulations/lab-models/linguistics";
import { models as microeconomics } from "@/lib/simulations/lab-models/microeconomics";
import { models as finance } from "@/lib/simulations/lab-models/finance";
import { models as operations } from "@/lib/simulations/lab-models/operations";
import { models as voting } from "@/lib/simulations/lab-models/voting";
import { labEntries, labCollections, labGuides } from "@/data/atlas-labs";
import { insightsForEffect } from "@/content/insights";
import { labResults } from "@/lib/simulations/atlas-labs";

import { models as calculus } from "@/lib/simulations/lab-models/calculus";
import { models as signals } from "@/lib/simulations/lab-models/signals";
import { models as structures } from "@/lib/simulations/lab-models/structures";
import { models as thermal } from "@/lib/simulations/lab-models/thermal";
import { models as geology } from "@/lib/simulations/lab-models/geology";
import { models as oceans } from "@/lib/simulations/lab-models/oceans";
import { models as orbital } from "@/lib/simulations/lab-models/orbital";
import { models as chemstates } from "@/lib/simulations/lab-models/chemstates";
import { models as statistics } from "@/lib/simulations/lab-models/statistics";
import { models as modelevaluation } from "@/lib/simulations/lab-models/model-evaluation";
import { models as algorithms2 } from "@/lib/simulations/lab-models/algorithms2";
import { models as macro2 } from "@/lib/simulations/lab-models/macro2";
import { models as bonds2 } from "@/lib/simulations/lab-models/bonds2";
import { models as grid } from "@/lib/simulations/lab-models/grid";
import { models as demography } from "@/lib/simulations/lab-models/demography";
import { models as music } from "@/lib/simulations/lab-models/music";
import { models as geometry } from "@/lib/simulations/lab-models/geometry";
import { models as queues2 } from "@/lib/simulations/lab-models/queues2";
import { models as trade2 } from "@/lib/simulations/lab-models/trade2";
import { models as storage } from "@/lib/simulations/lab-models/storage";
import {
  wattsExercises,
  wattsCollections,
  wattsGuides,
} from "@/content/effects/guides/watts";
const models = {
  ...calculus,
  ...signals,
  ...structures,
  ...thermal,
  ...geology,
  ...oceans,
  ...orbital,
  ...chemstates,
  ...statistics,
  ...modelevaluation,
  ...algorithms2,
  ...macro2,
  ...bonds2,
  ...grid,
  ...demography,
  ...music,
  ...geometry,
  ...queues2,
  ...trade2,
  ...storage,
  ...motion,
  ...electricity,
  ...fluids,
  ...optics,
  ...chemistry,
  ...astronomy,
  ...water,
  ...atmosphere,
  ...inheritance,
  ...ecosystems,
  ...distributions,
  ...measurement,
  ...computing,
  ...retrieval,
  ...networks,
  ...linguistics,
  ...microeconomics,
  ...finance,
  ...operations,
  ...voting,
};
describe("interactive quantitative models", () => {
  it("links each model and guide to a five-stop path and a companion article", () => {
    const slugs = labEntries.map((entry) => entry.id).sort();
    expect(slugs).toHaveLength(200);
    expect(Object.keys(models).sort()).toEqual(slugs);
    expect(Object.keys(labGuides).sort()).toEqual(slugs);
    expect(labCollections.flatMap((path) => path.slugs).sort()).toEqual(slugs);
    for (const slug of slugs)
      expect(insightsForEffect(slug), slug).not.toHaveLength(0);
  });

  it("links all twenty Alan Watts activities to guides, paths and articles", () => {
    const slugs = wattsExercises.map((exercise) => exercise.id).sort();
    expect(slugs).toHaveLength(20);
    expect(Object.keys(wattsGuides).sort()).toEqual(slugs);
    expect(wattsCollections.flatMap((path) => path.slugs).sort()).toEqual(
      slugs,
    );
    for (const slug of slugs)
      expect(insightsForEffect(slug), slug).toHaveLength(1);
  });

  it("returns finite metrics anywhere on the advertised input grids", () => {
    for (const [slug, model] of Object.entries(models)) {
      const domains = model.dials.map(([, min, max, initial, step = 1]) => {
        expect((initial - min) / step, slug).toBeCloseTo(
          Math.round((initial - min) / step),
        );
        expect(initial >= min && initial <= max, slug).toBe(true);
        return Array.from(
          { length: Math.floor((max - min) / step + 1e-8) + 1 },
          (_, i) => Number((min + i * step).toFixed(8)),
        );
      });
      for (const a of domains[0])
        for (const b of domains[1] ?? [0]) {
          const metrics = labResults(model, [a, b]);
          expect(Number.isFinite(metrics[model.trace]?.[1]), slug).toBe(true);
          for (const [, value] of metrics)
            expect(Number.isFinite(value), slug).toBe(true);
        }
    }
  });

  it.each([
    ["rc-time-constant", 10, 10, 5 * (1 - 1 / Math.E)],
    ["poiseuilles-law", 2, 20, ((16 * Math.PI * 1e-12 * 20) / 0.008) * 1e6],
    ["stream-mass-balance", 4, 40, 30],
    ["keplers-third-law", 4, 1, 8],
    ["genetic-linkage", 50, 0, 25],
    ["kaplan-meier-estimator", 4, 1, 60],
    ["dynamic-array-amortization", 17, 0, 48 / 17],
    ["discounted-cumulative-gain", 1, 0, 1],
    ["price-elasticity-of-demand", 30, 0, -1],
    ["futures-hedge-basis-risk", 85, 100, 95],
    ["safety-stock-service-level", 20, 20, 84.1345],
    ["supermajority-threshold", 75, 0, 23],
  ] as const)(
    "matches an independently worked result for %s",
    (slug, a, b, expected) => {
      expect(labResults(models[slug], [a, b])[0][1]).toBeCloseTo(expected, 4);
    },
  );
});
