import { expect, test } from "@playwright/test";
const modelSlugs = [
  "difference-quotient",
  "riemann-sums",
  "taylor-approximation-error",
  "newtons-method",
  "euler-method-error",
  "nyquist-aliasing",
  "decibels-power-ratio",
  "quantization-error",
  "moving-average-filter",
  "fourier-series-square-wave",
  "bending-beam-deflection",
  "youngs-modulus",
  "bending-section-depth",
  "ideal-lever-balance",
  "euler-buckling",
  "newtons-law-of-cooling",
  "thermal-mixing",
  "latent-heat-melting",
  "heat-pump-cop",
  "thermal-diffusion-timescale",
  "radiometric-half-life",
  "earthquake-magnitude-ratios",
  "seismic-p-s-arrival",
  "apparent-dip",
  "map-scale-ground-distance",
  "spring-neap-tides",
  "coriolis-parameter",
  "shallow-water-wave-speed",
  "mixed-layer-warming",
  "conservative-salinity-mixing",
  "escape-velocity",
  "orbital-specific-energy",
  "lunar-phase-illumination",
  "angular-diameter",
  "diffraction-grating-equation",
  "solution-dilution",
  "limiting-reagent",
  "first-order-reaction",
  "reaction-quotient",
  "raoults-law",
  "standardized-mean-difference",
  "weighted-mean",
  "rmse-vs-mae",
  "effective-sample-size-weights",
  "missing-data-bounds",
  "data-leakage-split",
  "ridge-shrinkage",
  "class-imbalance-baseline",
  "binary-log-loss",
  "calibration-gap",
  "euclidean-algorithm",
  "two-pointer-pair-count",
  "run-length-encoding",
  "binary-heap-height",
  "nested-loop-triangular-work",
  "consumer-price-index",
  "gdp-deflator",
  "real-wage-index",
  "unemployment-participation-rate",
  "quantity-equation",
  "perpetuity-present-value",
  "growing-perpetuity",
  "bond-current-yield",
  "annuity-payment-timing",
  "discount-factor-term-structure",
  "power-vs-energy",
  "capacity-factor",
  "battery-round-trip-efficiency",
  "grid-load-factor",
  "levelized-cost-energy",
  "demographic-balancing-equation",
  "age-dependency-ratio",
  "direct-age-standardization",
  "cohort-projection",
  "cohort-size-echo",
  "equal-temperament",
  "musical-beats",
  "cents-pitch-ratio",
  "polyrhythm-alignment",
  "rhythmic-swing-ratio",
  "surface-area-volume-scaling",
  "polygon-circle-approximation",
  "vector-projection",
  "manhattan-vs-euclidean-distance",
  "parabola-curvature",
  "mm1-queue",
  "erlang-b-blocking",
  "erlang-c-delay",
  "waiting-time-utilization-deterministic",
  "takt-time",
  "terms-of-trade-index",
  "purchasing-power-parity",
  "real-exchange-rate",
  "trade-balance-accounting",
  "simple-tariff-wedge",
  "b-tree-fanout",
  "bandwidth-delay-product",
  "transfer-fixed-overhead",
  "storage-block-fragmentation",
  "decimal-vs-binary-storage",
];
const wattsSlugs = [
  "alan-watts-backwards-law",
  "alan-watts-wisdom-of-insecurity",
  "alan-watts-present-moment",
  "alan-watts-self-improvement-paradox",
  "alan-watts-seeking-happiness",
  "alan-watts-skin-encapsulated-ego",
  "alan-watts-genuine-fake",
  "alan-watts-game-of-black-and-white",
  "alan-watts-nonduality",
  "alan-watts-figure-and-world",
  "alan-watts-wu-wei",
  "alan-watts-watercourse-way",
  "alan-watts-ziran",
  "alan-watts-useful-emptiness",
  "alan-watts-chinese-farmer-parable",
  "alan-watts-zen-just-sitting",
  "alan-watts-zen-koan",
  "alan-watts-map-and-territory",
  "alan-watts-zen-ordinary-life",
  "alan-watts-attempted-spontaneity",
];

for (const slug of modelSlugs) {
  test(`${slug}: compare and reset a model`, async ({ page }) => {
    await page.goto(`/effects/${slug}`);
    const board = page.locator(".atlas-lab");
    const first = board.getByRole("slider").first();
    const initial = await first.inputValue();
    const max = await first.getAttribute("max");
    await board.getByRole("button", { name: "Pin current result" }).click();
    await first.press(initial === max ? "Home" : "End");
    await expect(first).not.toHaveValue(initial);
    await expect(board.getByText("Open marker: pinned result")).toBeVisible();
    await expect(board).not.toContainText(/NaN|Infinity/);
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    );
    expect(noOverflow).toBeTruthy();
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(first).toHaveValue(initial);
    await expect(board.getByText("Open marker: pinned result")).toHaveCount(0);
  });
}

for (const slug of wattsSlugs) {
  test(`${slug}: choice, reveal and revision`, async ({ page }) => {
    await page.goto(`/effects/${slug}`);
    const board = page.locator(".watts-board");
    const first = board
      .getByRole("group", { name: "Your first interpretation" })
      .getByRole("button")
      .first();
    await first.click();
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await expect(board.getByRole("status")).toHaveCount(1);
    await board.getByRole("button", { name: "Reveal the new detail" }).click();
    await expect(board.getByRole("status")).toHaveCount(2);
    await expect(first).toBeDisabled();
    const revise = board.getByRole("button", {
      name: "Revise my interpretation",
    });
    await revise.click();
    await expect(revise).toHaveAttribute("aria-pressed", "true");
    await expect(board.locator("[aria-live]")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(first).toBeEnabled();
    await expect(board.getByRole("status")).toHaveCount(0);
  });
}
