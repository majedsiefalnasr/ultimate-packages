import { describe, it, expect } from "vitest";
import { style } from "../src/checkboxgroup";

describe("uix-styles/checkboxgroup", () => {
  it("lays the group out inline, on the Ultimate selector", () => {
    expect(style).toMatch(/\.u-checkbox-group\s*\{\s*display:\s*inline-flex;\s*\}/);
    expect(style).not.toMatch(/\.p-checkbox/);
  });
});
