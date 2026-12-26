import { describe, expect, it } from "vitest";
import { style } from "../src/progressbar";

describe("progressbar style", () => {
  it("carries the determinate and indeterminate rules under the u- prefix", () => {
    expect(style).toContain("dt('progressbar.height')");
    expect(style).toContain(".u-progress-bar-indeterminate .u-progress-bar-value::before");
    expect(style).toContain("inset-inline-start");
    expect(style).not.toContain(".p-");
  });
});
