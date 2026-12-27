import { describe, it, expect } from "vitest";
import { style } from "../src/splitter";

describe("splitter style", () => {
  it("styles the root, gutter, handle and panels from splitter tokens", () => {
    expect(style).toContain(".u-splitter-vertical");
    expect(style).toContain(".u-splitter-gutter-handle:focus-visible");
    expect(style).toContain("dt('splitter.gutter.background')");
    expect(style).toContain(".u-splitter-panel");
  });

  it("styles the resizing cursor and a nested splitter panel", () => {
    expect(style).toContain(".u-splitter-horizontal[data-resizing]");
    expect(style).toContain(".u-splitter-vertical[data-resizing]");
    expect(style).toContain(".u-splitter-panel-nested");
  });
});
