import { describe, expect, it } from "vitest";
import { style } from "../src/divider";

describe("divider style", () => {
  it("carries the layout, line type and rtl rules under the u- prefix", () => {
    expect(style).toContain(".u-divider-horizontal");
    expect(style).toContain(".u-divider-vertical");
    expect(style).toContain(".u-divider-dashed.u-divider-horizontal:before");
    expect(style).toContain(":dir(rtl)");
    expect(style).not.toContain(".p-");
  });
});
