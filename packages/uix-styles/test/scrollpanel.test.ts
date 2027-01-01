import { describe, expect, it } from "vitest";
import { style } from "../src/scrollpanel";

describe("uix-styles/scrollpanel", () => {
  it("shares the structural layout and interaction rules across frameworks", () => {
    expect(style).toContain(".u-scroll-panel{display: block;position: relative;}");
    expect(style).toContain(".u-scroll-panel-content-container");
    expect(style).toContain("float: left");
    expect(style).toContain(".u-scroll-panel-bar-hidden{visibility: hidden;}");
    expect(style).toContain(".u-scroll-panel:active .u-scroll-panel-bar");
    expect(style).not.toMatch(/\.p-scrollpanel/);
  });
});
