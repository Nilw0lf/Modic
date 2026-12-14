import { test, expect } from "@playwright/test";
import { challengeGroups } from "../../src/content/effects/guides/challenges";
for (const group of challengeGroups) {
  test("Ten rounds · " + group.title, async ({ page }) => {
    const first = group.rounds[0];
    await page.goto("/effects/" + first.id);
    const board = page.locator(".challenge-game");
    for (const [i, round] of group.rounds.entries()) {
      await expect(board.getByRole("heading")).toHaveText(round.name);
      await board.getByText("Show hint", { exact: true }).click();
      await expect(board.getByText(round.hint, { exact: true })).toBeVisible();
      await board
        .getByRole("button", {
          name: i === 0 ? round.alternative : round.answer,
          exact: true,
        })
        .click();
      await expect(board.getByRole("status")).toContainText(round.reason);
      await board.locator("summary").click();
      await expect(board.getByText(round.reply, { exact: true })).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      if (i < 9) await board.getByText("Next round", { exact: true }).click();
    }
    await expect(board).toContainText("Final score · 9 / 10");
    await board.getByText("Play again", { exact: true }).click();
    await expect(board).toContainText("Round 1 of 10 · 0 correct");
  });
}
