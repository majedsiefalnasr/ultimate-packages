import { describe, expect, it } from "vitest";
import { style } from "../src/stepper";

describe("stepper style", () => {
  it("carries header, separator, panel and vertical rules under the u- prefix", () => {
    expect(style).toContain(".u-step-header");
    expect(style).toContain(".u-stepper-separator");
    expect(style).toContain(".u-step-item .u-step-panel-content");
    expect(style).toContain(".u-step-panel[hidden]");
    expect(style).toContain("dt('stepper.step.number.size')");
    expect(style).not.toContain(".p-");
  });
});
