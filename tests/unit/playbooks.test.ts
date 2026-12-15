import { it, expect } from "vitest";
import { cases, playbooks } from "@/content/effects/guides/playbooks/models";
import { playbookInsights } from "@/content/insights/playbooks";
import { labValue } from "@/lib/simulations/atlas-labs";
it("offers ten reachable challenges per linked playbook", () => {
  expect(new Set(cases.map((r) => r.id)).size).toBe(250);
  expect(playbookInsights).toHaveLength(25);
  playbooks.forEach((b, i) => {
    expect(b.cases).toHaveLength(10);
    for (const r of b.cases) {
      expect(JSON.stringify(playbookInsights[i].sections)).toContain(
        "](/effects/" + r.id + ")",
      );
      expect(r.start).toBeGreaterThanOrEqual(r.min);
      expect(r.start).toBeLessThanOrEqual(r.max);
      expect(r.initial).not.toBe(r.final);
      const values = Array.from({ length: r.max - r.min + 1 }, (_, n) =>
        r.calculate(r.min + n),
      );
      expect(values.every(Number.isFinite), r.id).toBe(true);
      expect(values.map((v) => labValue(v))).toContain(r.final);
    }
  });
});
