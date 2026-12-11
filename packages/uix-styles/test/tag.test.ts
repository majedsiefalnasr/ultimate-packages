import { describe, expect, it } from "vitest";
import { style } from "../src/tag";

describe("uix-styles/tag", () => {
  it("reads the Aura tag tokens, including the severity and icon ones", () => {
    expect(style).toContain("dt('tag.primary.background')");
    expect(style).toContain("dt('tag.border.radius')");
    expect(style).toContain("dt('tag.rounded.border.radius')");
    expect(style).toContain("dt('tag.icon.size')");
    expect(style).toContain("dt('tag.warn.background')");
    expect(style).toContain("dt('tag.contrast.color')");
  });

  it("uses only .u-tag* selectors", () => {
    expect(style).not.toMatch(/\.p-tag/);
    expect(style).toContain(".u-tag-rounded");
  });

  it("has no hard-coded colours or --u-tag fallbacks", () => {
    expect(style).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(style).not.toContain("--u-tag");
  });
});
