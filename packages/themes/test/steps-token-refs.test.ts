import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { toVariables } from "@ultimate/uix-styled";
import { auraPreset } from "../src/presets/aura";

const defined = new Set(
  toVariables({ steps: auraPreset.components.steps }, { prefix: "u" }).value.map((declaration) =>
    declaration.slice(0, declaration.indexOf(":")).trim()
  )
);

describe("Steps css token references", () => {
  it.each(["ng", "react", "vue"])("%s: every dt() resolves to an Aura steps token", (framework) => {
    const source = readFileSync(
      join(__dirname, `../../${framework}/src/steps/steps-style.ts`),
      "utf8"
    );
    const references = [...source.matchAll(/dt\('([^']+)'\)/g)].map((match) => match[1]);
    expect(references.length).toBeGreaterThan(0);
    expect(
      references.filter((reference) => !defined.has(`--u-${reference.replace(/\./g, "-")}`))
    ).toEqual([]);
  });
});
