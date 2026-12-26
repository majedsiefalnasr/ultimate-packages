import { describe, expect, it } from "vitest";
import { style } from "../src/message";

describe("message style", () => {
  it("carries structural, severity, icon, close, and transition rules under the u- prefix", () => {
    expect(style).toContain(".u-message");
    expect(style).toContain(".u-message-content-wrapper");
    expect(style).toContain(".u-message-close-icon");
    expect(style).toContain(".u-message-enter-active");
    expect(style).toContain(".u-message-leave-active");
    expect(style).toContain("@keyframes u-animate-message-enter");
    expect(style).toContain("@keyframes u-animate-message-leave");
    expect(style).toContain("dt('message.text.font.weight')");
    expect(style).not.toContain(".p-");
  });
});
