import { describe, expect, it } from "vitest";
import { style } from "../src/radiobutton";

describe("uix-styles/radiobutton", () => {
  it("reads the Aura radiobutton tokens, including the size and disabled ones", () => {
    expect(style).toContain("dt('radiobutton.width')");
    expect(style).toContain("dt('radiobutton.checked.background')");
    expect(style).toContain("dt('radiobutton.focus.ring.color')");
    expect(style).toContain("dt('radiobutton.invalid.border.color')");
    expect(style).toContain("dt('radiobutton.sm.width')");
    expect(style).toContain("dt('radiobutton.lg.width')");
    expect(style).toContain("dt('radiobutton.icon.disabled.color')");
  });

  it("has no hard-coded colours or --u-radiobutton fallbacks", () => {
    expect(style).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(style).not.toContain("--u-radiobutton");
  });
});
