import { expect, test } from "@playwright/test";

test("auction article leads to a playable target with reset", async ({
  page,
}) => {
  await page.goto("/insights/vickrey-auction-worked-examples");
  await page
    .locator('a[href="/effects/second-price-auction-surplus"]')
    .first()
    .click();
  const board = page.locator(".atlas-lab");
  await expect(board).toContainText("below the goal");
  await board.getByText("Pin current result").click();
  const dial = board.getByRole("slider");
  await dial.press("Home");
  for (let i = 1; i < 27; i++) await dial.press("ArrowRight");
  await expect(board).toContainText("Target reached");
  await page
    .getByRole("button", { name: "Reset", exact: true })
    .first()
    .click();
  await expect(board).toContainText("below the goal");
  await expect(board).not.toContainText("Pinned inputs");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
