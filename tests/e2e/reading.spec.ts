import { test, expect } from "@playwright/test";

for (const slug of [
  "second-price-auction-surplus",
  "bus-waiting-time-paradox",
  "first-price-auction-game",
  "takeaway-game-strategy",
  "bertrand-price-game",
  "two-dice-probability-quiz",
  "six-degrees-of-separation-puzzle",
  "free-trial-break-even-quiz",
  "simpsons-paradox-admissions-puzzle",
  "water-jug-challenge-with-two-jugs",
  "rebound-effect-energy-game",
  "plurality-vs-majority-election-game",
  "unit-price-per-100-grams",
  "round-cake-pan-conversion",
  "travel-time-savings",
  "plant-spacing-calculator",
  "print-resolution",
  "beat-duration",
  "roof-rainfall-collection",
  "best-of-three-victory",
  "speech-word-count",
  "party-attendance-estimate",
  "room-perimeter",
  "dice-sum-chances",
  "small-baseline-effect",
  "sun-angle-and-shadow",
  "knitting-gauge-width",
  "meter-reading-difference",
  "map-enlargement-effect",
  "markup-versus-margin",
  "species-list-overlap",
  "responsive-column-count",
  "difference-quotient",
  "nyquist-aliasing",
  "bending-beam-deflection",
  "newtons-law-of-cooling",
  "radiometric-half-life",
  "spring-neap-tides",
  "escape-velocity",
  "solution-dilution",
  "standardized-mean-difference",
  "data-leakage-split",
  "euclidean-algorithm",
  "consumer-price-index",
  "perpetuity-present-value",
  "power-vs-energy",
  "demographic-balancing-equation",
  "equal-temperament",
  "surface-area-volume-scaling",
  "mm1-queue",
  "terms-of-trade-index",
  "b-tree-fanout",
  "alan-watts-backwards-law",
  "alan-watts-skin-encapsulated-ego",
  "alan-watts-wu-wei",
  "alan-watts-zen-just-sitting",
  "hookes-law",
  "rc-time-constant",
  "hydrostatic-pressure",
  "thin-lens-equation",
  "boyles-law",
  "keplers-third-law",
  "runoff-coefficient",
  "dry-adiabatic-lapse-rate",
  "mendelian-monohybrid-cross",
  "trophic-transfer-efficiency",
  "hypergeometric-distribution",
  "cohens-kappa",
  "hash-table-load-factor",
  "jaccard-similarity",
  "network-density",
  "type-token-ratio",
  "price-elasticity-of-demand",
  "bond-yield-to-maturity",
  "bottleneck-throughput",
  "approval-voting",
  "doppler-effect",
  "ohms-law",
  "island-biogeography",
  "binary-search",
  "sampling-bias",
  "poisson-process",
  "chunking",
  "cognitive-dissonance",
  "correlated-equilibrium",
  "solow-growth",
  "put-call-parity",
  "newsvendor-problem",
  "strength-of-weak-ties",
  "brain-in-a-vat",
  "ebbinghaus-illusion",
  "misinformation-effect",
  "confidence-intervals",
  "loan-amortization",
  "common-knowledge",
  "paradox-of-enrichment",
  "a-star-search",
  "gettier-problem",
  "social-facilitation",
  "liking-and-recognition",
  "einstellung-effect",
  "shapley-value",
  "parrondos-paradox",
  "real-options",
  "confounding",
  "genetic-drift",
  "strategic-voting",
  "brachistochrone",
  "brier-score",
  "interleaving",
  "lindy-effect",
  "gamblers-ruin",
  "fat-tails",
  "base-rate-neglect",
  "monty-hall",
  "antifragility",
  "simpsons-paradox",
  "signal-detection",
  "braess-paradox",
  "framing-effect",
  "tullock-contest",
  "bass-diffusion",
  "stable-matching",
  "algorithmic-fairness",
  "mere-exposure-effect",
  "margin-calls",
  "bond-duration",
  "specific-knowledge",
  "veil-of-ignorance",
  "ship-of-theseus",
  "hedonic-adaptation",
]) {
  test(`${slug}: readable field notes and working contents`, async ({
    page,
  }) => {
    await page.goto(`/effects/${slug}`);
    const article = page.getByRole("article");
    await expect(
      article.getByRole("heading", { name: "A worked example", exact: true }),
    ).toBeVisible();
    await expect(article.locator(".reading-scenario li")).toHaveCount(3);
    await expect(
      article.getByRole("heading", {
        name: "A common misconception",
        exact: true,
      }),
    ).toBeVisible();
    await expect(article.locator(".reading-sources a").first()).toHaveAttribute(
      "href",
      /https?:|\/thinkers\//,
    );
    const contents = page.getByRole("navigation", { name: "On this page" });
    for (const href of await contents
      .locator("a")
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")!),
      )) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    await contents
      .getByRole("link", { name: "A worked example", exact: true })
      .click();
    await expect(page).toHaveURL(/#worked-example$/);
    await expect(page.locator("#worked-example")).toBeInViewport();
    const summary = article.locator(".reading-model summary");
    if (await summary.count()) {
      await summary.focus();
      await summary.press("Enter");
      await expect(article.locator("details")).toHaveAttribute("open", "");
      await expect(article.locator(".reading-model-body")).toBeVisible();
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.evaluate(
      () => (document.documentElement.dataset.theme = "dark"),
    );
    await expect(article.locator(".reading-takeaway")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  });
}

test("field notes and collapsed model details are available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${baseURL}/effects/lindy-effect`);
  await expect(page.locator(".reading-takeaway")).toContainText("Lindy Effect");
  await expect(page.locator(".reading-model")).not.toHaveAttribute("open");
  await page.locator(".reading-model summary").click();
  await expect(page.locator(".reading-model-body")).toContainText(
    "median remaining life",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Lindy/,
  );
  await context.close();
});
