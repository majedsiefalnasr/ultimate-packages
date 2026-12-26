import { describe, expect, it } from "vitest";
import { style } from "../src/progressspinner";

describe("progressspinner style", () => {
  it("defines 100px structural geometry and camelCase Aura color tokens under the u- prefix", () => {
    expect(style).toContain(".u-progress-spinner");
    expect(style).toContain("width: 100px;height: 100px;");
    expect(style).toContain("dt('progressspinner.colorOne')");
    expect(style).toContain("dt('progressspinner.colorTwo')");
    expect(style).toContain("dt('progressspinner.colorThree')");
    expect(style).toContain("dt('progressspinner.colorFour')");
    expect(style).not.toContain(".p-");
  });
});
