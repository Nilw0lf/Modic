import { expect, test } from "@playwright/test";
for (const id of [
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
]) {
  test("Predict and explore " + id, async ({ page }) => {
    await page.goto("/effects/" + id);
    const board = page.locator(".atlas-lab");
    await board.getByRole("button", { name: "Higher" }).click();
    await expect(board.locator('[role="status"]')).toBeVisible();
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(board.locator('[role="status"]')).toHaveCount(0);
    await board.getByRole("button", { name: "Explore the full graph" }).click();
    await board.getByRole("button", { name: "Pin current result" }).click();
    await board.getByRole("slider").press("End");
    await expect(board).not.toContainText(/NaN|Infinity/);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}
