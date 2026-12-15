import { describe, it, expect } from "vitest";
import { effects, categories, thinkers } from "@/lib/catalog";
import { collectionSummary, chooseLiveEffect } from "@/lib/search/discovery";
import { filterEffects } from "@/lib/search/filter";
import { effectSchema } from "@/types/catalog";
describe("discovery", () => {
  it("calculates all collection counts from metadata", () => {
    expect(collectionSummary(effects)).toBe(
      "1119 ideas · 1111 interactive · 8 in development",
    );
    expect(collectionSummary([])).toBe(
      "0 ideas · 0 interactive · 0 in development",
    );
  });
  it("chooses only live effects, including both ends of the random range", () => {
    expect(chooseLiveEffect(effects, () => 0)?.id).toBe("monty-hall");
    expect(chooseLiveEffect(effects, () => 0.9999)?.id).toBe("network");
    expect(
      chooseLiveEffect(effects.filter((e) => e.status === "planned")),
    ).toBeUndefined();
  });
  it("supports format filtering and validates experiment types", () => {
    expect(
      filterEffects(
        effects,
        categories,
        thinkers,
        "",
        "all",
        "thought-experiment",
      ).map((e) => e.id),
    ).toEqual([
      "sunk-cost-fallacy",
      "anchoring-bias",
      "present-bias",
      "buridans-ass",
      "marys-room",
      "gettier-problem",
      "chinese-room",
      "repugnant-conclusion",
      "cognitive-dissonance",
      "psychological-reactance",
      "brain-in-a-vat",
      "twin-earth",
      "non-identity-problem",
      "utility-monster",
      "new-riddle-of-induction",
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
      "ergodicity",
    ]);
    expect(
      effectSchema.safeParse({ ...effects[0], experimentType: "unknown" })
        .success,
    ).toBe(false);
  });
});
