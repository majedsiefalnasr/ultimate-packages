import { describe, it, expect } from "vitest";
import { style } from "../src/imagecompare";

describe("uix-styles/imagecompare", () => {
  it("clips the reveal from the logical start, with a 50% initial reveal", () => {
    expect(style).toContain(
      ".u-image-compare > span{clip-path: polygon(0 0, dt('imagecompare.scope.x', '50%') 0, dt('imagecompare.scope.x', '50%') 100%, 0 100%);}"
    );
    expect(style).toContain(
      ".u-image-compare:dir(rtl) > span{clip-path: polygon(calc(100% - dt('imagecompare.scope.x', '50%')) 0, 100% 0, 100% 100%, calc(100% - dt('imagecompare.scope.x', '50%')) 100%);}"
    );
  });

  it("positions the image and clip carrier relative to the root", () => {
    expect(style).toMatch(/\.u-image-compare\s*\{[^}]*position:\s*relative;/);
    expect(style).toMatch(/\.u-image-compare img\s*\{[^}]*position:\s*absolute;/);
    expect(style).toContain(".u-image-compare > span{position: absolute;inset: 0;}");
    expect(style).not.toContain("top: auto");
  });

  it("styles the native range thumbs and focus indicators with Aura tokens", () => {
    for (const thumb of ["::-webkit-slider-thumb", "::-moz-range-thumb"]) {
      expect(style).toContain(`.u-image-compare-slider${thumb}`);
      expect(style).toContain(`.u-image-compare-slider:focus-visible${thumb}`);
      expect(style).toContain(`.u-image-compare-slider:hover${thumb}`);
    }
    expect(style).toContain("dt('imagecompare.handle.size')");
    expect(style).toContain("dt('imagecompare.handle.focus.ring.color')");
    expect(style).toContain("dt('imagecompare.handle.hover.size')");
    // E1-B1: keep the upstream Firefox border-style reference unchanged.
    expect(style).toContain("dt('imagecompare.handle.border.style')");
  });
});
