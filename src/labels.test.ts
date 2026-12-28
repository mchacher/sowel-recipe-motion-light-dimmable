import { describe, it, expect } from "vitest";
import { createRecipe } from "./index.js";

// The app falls back to the raw group key when a language has no label for it.
describe("section labels", () => {
  const recipe = createRecipe();
  const groups = [...new Set(recipe.slots.flatMap((s) => (s.group ? [s.group] : [])))];

  it.each(["en", "fr"])("names every section in %s", (lang) => {
    expect(groups).toEqual(["slot1", "slot2", "slot3"]);
    for (const group of groups) {
      expect(recipe.i18n?.[lang]?.groups?.[group]).toMatch(/^(Time slot|Créneau horaire) \d$/);
    }
  });
});
