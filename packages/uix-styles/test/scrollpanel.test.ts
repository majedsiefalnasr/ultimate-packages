import { describe, expect, it } from "vitest";
import { style } from "../src/scrollpanel";

describe("uix-styles/scrollpanel", () => {
  it("shares the structural layout and interaction rules across frameworks", () => {
    expect(style).toContain(":where(.u-scroll-panel){display: block;}");
    expect(style).toContain(".u-scroll-panel{position: relative;}");
    expect(style).toContain(".u-scroll-panel-content-container");
    expect(style).toContain("float: left");
    expect(style).toContain(".u-scroll-panel-bar-hidden{visibility: hidden;}");
    expect(style).toContain(".u-scroll-panel:active .u-scroll-panel-bar");
    expect(style).not.toMatch(/\.p-scrollpanel/);
  });

  it("styles the bar focus ring from the scrollpanel.bar.focus.ring tokens", () => {
    const rule = style.match(/\.u-scroll-panel-bar:focus-visible\{[^}]*\}/)![0];
    expect(rule.match(/dt\('[^']+'\)/g)).toEqual([
      "dt('scrollpanel.bar.focus.ring.shadow')",
      "dt('scrollpanel.bar.focus.ring.width')",
      "dt('scrollpanel.bar.focus.ring.style')",
      "dt('scrollpanel.bar.focus.ring.color')",
      "dt('scrollpanel.bar.focus.ring.offset')",
    ]);
  });
});
