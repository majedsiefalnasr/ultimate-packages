import { describe, it, expect } from "vitest";
import { style } from "../src/ripple";

describe("ripple style", () => {
  it("defines structural host, ink, active, disabled, and keyframe rules", () => {
    expect(style).toContain(".u-ripple");
    expect(style).toContain("overflow: hidden");
    expect(style).toContain("position: relative");
    expect(style).toContain(".u-ink");
    expect(style).toContain("background: dt('ripple.background')");
    expect(style).toContain("border-radius: 100%");
    expect(style).toContain("pointer-events: none");
    expect(style).toContain(".u-ink-active");
    expect(style).toContain("animation: u-ripple 0.4s linear");
    expect(style).toContain(".u-ripple-disabled .u-ink");
    expect(style).toContain("@keyframes u-ripple");
  });
});
