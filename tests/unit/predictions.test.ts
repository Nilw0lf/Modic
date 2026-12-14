import { expect, it } from "vitest";
import { everydayCases, compare } from "@/content/effects/guides/everyday";
import { insightsForEffect } from "@/content/insights";
it("keeps all 200 predictions reachable and connected to their article", () => {
  expect(everydayCases).toHaveLength(200);
  for (const item of everydayCases) {
    const { first, second, target } = compare(item);
    expect(first, item.id).not.toBe(second);
    expect((target - item.min) % item.step, item.id).toBe(0);
    expect(insightsForEffect(item.id).length, item.id).toBeGreaterThan(0);
    for (let x = item.min; x <= item.max; x += item.step)
      expect(Number.isFinite(item.calculate(x)), item.id).toBe(true);
  }
});
