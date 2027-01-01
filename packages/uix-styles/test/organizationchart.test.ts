import { describe, expect, it } from "vitest";
import { style } from "../src/organizationchart";

describe("uix-styles/organizationchart", () => {
  it("carries the node, toggle and token connector rules under the u- prefix", () => {
    expect(style).toContain(".u-organization-chart-node-content");
    expect(style).toContain("dt('organizationchart.connector.color')");
    expect(style).not.toContain(".p-");
  });
});
