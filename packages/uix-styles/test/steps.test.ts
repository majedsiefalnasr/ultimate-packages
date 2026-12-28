import { describe, expect, it } from "vitest";
import { style } from "../src/steps";

describe("steps style", () => {
  it("carries the list and number rules under the u- prefix", () => {
    expect(style).toContain("dt('steps.item.number.size')");
    expect(style).toContain(".u-steps-item-disabled");
    expect(style).not.toContain(".p-");
  });
});
