import { test, expect } from "@playwright/test";

const labs = [
  "hookes-law",
  "simple-pendulum",
  "centripetal-acceleration",
  "angular-momentum-conservation",
  "terminal-velocity",
  "rc-time-constant",
  "transformer-turns-ratio",
  "magnetic-lorentz-force",
  "fourier-heat-conduction",
  "stefan-boltzmann-law",
  "hydrostatic-pressure",
  "poiseuilles-law",
  "reynolds-number",
  "pascals-principle",
  "darcys-law",
  "thin-lens-equation",
  "single-slit-diffraction",
  "malus-law",
  "rayleigh-criterion",
  "wiens-displacement-law",
  "boyles-law",
  "beer-lambert-law",
  "arrhenius-equation",
  "henderson-hasselbalch-equation",
  "henrys-law",
  "keplers-third-law",
  "exoplanet-transit-depth",
  "stellar-parallax",
  "distance-modulus",
  "hubble-lemaitre-law",
  "runoff-coefficient",
  "rational-method-runoff",
  "stream-mass-balance",
  "stream-discharge",
  "reservoir-residence-time",
  "dry-adiabatic-lapse-rate",
  "barometric-formula",
  "relative-humidity",
  "solar-incidence-angle",
  "simple-surface-energy-balance",
  "mendelian-monohybrid-cross",
  "incomplete-dominance",
  "independent-assortment",
  "genetic-linkage",
  "x-linked-recessive-inheritance",
  "trophic-transfer-efficiency",
  "exponential-decomposition",
  "species-evenness",
  "habitat-edge-effect",
  "root-shoot-ratio",
  "hypergeometric-distribution",
  "negative-binomial-distribution",
  "poisson-binomial-distribution",
  "chebyshevs-inequality",
  "union-bound",
  "cohens-kappa",
  "coefficient-of-variation",
  "standard-error-of-measurement",
  "kaplan-meier-estimator",
  "detection-probability-repeated-surveys",
  "hash-table-load-factor",
  "dynamic-array-amortization",
  "cache-hit-rate",
  "round-robin-scheduling",
  "linear-search-early-exit",
  "jaccard-similarity",
  "cosine-similarity",
  "tf-idf",
  "mean-reciprocal-rank",
  "discounted-cumulative-gain",
  "network-density",
  "local-clustering-coefficient",
  "network-betweenness",
  "network-diameter",
  "cycle-space-rank",
  "type-token-ratio",
  "weighted-edit-distance",
  "bigram-smoothing",
  "surprisal-perplexity",
  "herfindahl-word-concentration",
  "price-elasticity-of-demand",
  "price-ceiling-shortage",
  "lerner-index",
  "two-part-tariff",
  "cross-price-elasticity",
  "bond-yield-to-maturity",
  "option-delta-basic",
  "futures-hedge-basis-risk",
  "operating-leverage",
  "cash-conversion-cycle",
  "bottleneck-throughput",
  "rolled-throughput-yield",
  "parallel-redundancy-common-cause",
  "three-sigma-control-limits",
  "safety-stock-service-level",
  "approval-voting",
  "borda-count",
  "score-voting",
  "malapportionment-vote-weight",
  "supermajority-threshold",
];

for (const slug of labs) {
  test(`${slug}: controls update the graph and reset the comparison`, async ({
    page,
  }) => {
    await page.goto(`/effects/${slug}`);
    const board = page.locator(".atlas-lab");
    await expect(board).toBeVisible();
    const dial = board.getByRole("slider").first();
    const initial = await dial.inputValue();
    const graphPoint = board.locator("figure.prism-plot > svg > circle").last();
    const position = await graphPoint.getAttribute("cx");
    await board.getByRole("button", { name: "Pin current result" }).click();
    const bound = Number(await dial.getAttribute("max"));
    await dial.press(Number(initial) === bound ? "Home" : "End");
    await expect(dial).not.toHaveValue(initial);
    await expect(graphPoint).not.toHaveAttribute("cx", position!);
    await expect(board.locator(".prism-panel")).toContainText("Pinned inputs");
    await expect(board).not.toContainText(/NaN|Infinity/);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(dial).toHaveValue(initial);
    await expect(board.locator(".prism-panel")).toHaveCount(0);
  });
}
