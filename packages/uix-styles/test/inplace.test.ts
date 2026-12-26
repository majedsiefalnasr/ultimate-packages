import { describe, expect, it } from "vitest";
import { style } from "../src/inplace";

describe("inplace style", () => {
  it("carries the display, disabled, hover, focus-visible and content rules under the u- prefix", () => {
    expect(style).toContain(".u-inplace-display");
    expect(style).toContain('.u-inplace-display[data-p-disabled="true"]');
    expect(style).toContain('.u-inplace-display:not([data-p-disabled="true"]):hover');
    expect(style).toContain(".u-inplace-display:focus-visible");
    expect(style).toContain(".u-inplace-content");
    expect(style).toContain("dt('inplace.padding')");
    expect(style).not.toContain(".p-");
  });
});
