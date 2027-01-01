import { describe, expect, it } from "vitest";
import { style } from "../src/toast";

describe("toast style", () => {
  it("styles every severity with the u- prefix only", () => {
    for (const severity of ["info", "success", "warn", "error", "secondary", "contrast"]) {
      expect(style).toContain(`.u-toast-message-${severity}`);
    }
    expect(style).not.toMatch(/\.p-/);
  });

  it("ships the enter and leave motion the components apply", () => {
    expect(style).toContain(".u-toast-message-enter-active");
    expect(style).toContain(".u-toast-message-leave-active");
    expect(style).toContain("@keyframes u-animate-toast-leave");
  });
});
