import { describe, it, expect } from "vitest";
import { style } from "../src/editor";

describe("uix-styles/editor", () => {
  it("styles the toolbar and content surfaces with Aura tokens under u- classes", () => {
    expect(style).toContain("dt('editor.toolbar.background')");
    expect(style).toContain("dt('editor.content.border.color')");
    expect(style).toContain(".u-editor-toolbar-button[aria-pressed='true']");
    expect(style).not.toMatch(/\.p-|\.ql-/);
  });
});
