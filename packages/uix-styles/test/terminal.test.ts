import { describe, expect, it } from "vitest";
import { style } from "../src/terminal";

describe("terminal style", () => {
  it("carries the terminal, prompt, label, input, response, welcome and command rules under the u- prefix", () => {
    expect(style).toContain(".u-terminal");
    expect(style).toContain(".u-terminal-prompt");
    expect(style).toContain(".u-terminal-prompt-value");
    expect(style).toContain(".u-terminal-prompt-label");
    expect(style).toContain(".u-terminal-command-response");
    expect(style).toContain(".u-terminal-welcome-message");
    expect(style).toContain(".u-terminal-command");
    expect(style).toContain("dt('terminal.background')");
    expect(style).toContain("dt('terminal.prompt.gap')");
    expect(style).not.toContain(".p-");
  });
});
