import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe("package exports", () => {
  it("barrel and base entry points build", () => {
    expect(existsSync(join(__dirname, "..", "dist", "index.mjs"))).toBe(true);
    expect(existsSync(join(__dirname, "..", "dist", "base", "index.mjs"))).toBe(true);
    expect(existsSync(join(__dirname, "..", "dist", "badge", "index.mjs"))).toBe(true);
  });
  it("exports editor as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/editor");
    expect(style).toContain(".u-editor-toolbar");
    expect(existsSync(join(__dirname, "..", "dist", "editor", "index.d.mts"))).toBe(true);
  });
  it("exports imagecompare as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/imagecompare");
    expect(style).toContain(".u-image-compare");
    expect(existsSync(join(__dirname, "..", "dist", "imagecompare", "index.d.mts"))).toBe(true);
  });

  it("exports scrollpanel as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/scrollpanel");
    expect(style).toContain(".u-scroll-panel-content-container");
    expect(existsSync(join(__dirname, "..", "dist", "scrollpanel", "index.d.mts"))).toBe(true);
  });

  it("exports divider as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/divider");
    expect(style).toContain(".u-divider-horizontal");
    expect(existsSync(join(__dirname, "..", "dist", "divider", "index.d.mts"))).toBe(true);
  });
  it("exports skeleton as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/skeleton");
    expect(style).toContain(".u-skeleton-wave::after");
    expect(existsSync(join(__dirname, "..", "dist", "skeleton", "index.d.mts"))).toBe(true);
  });
  it("exports message as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/message");
    expect(style).toContain(".u-message-content-wrapper");
    expect(style).toContain(".u-message-enter-active");
    expect(existsSync(join(__dirname, "..", "dist", "message", "index.d.mts"))).toBe(true);
  });

  it("exports timeline as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/timeline");
    expect(style).toContain(".u-timeline-event-connector");
    expect(existsSync(join(__dirname, "..", "dist", "timeline", "index.d.mts"))).toBe(true);
  });

  it("exports stepper as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/stepper");
    expect(style).toContain(".u-step-panel-content-wrapper");
    expect(existsSync(join(__dirname, "..", "dist", "stepper", "index.d.mts"))).toBe(true);
  });

  it("exports ripple as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/ripple");
    expect(style).toContain(".u-ink");
    expect(existsSync(join(__dirname, "..", "dist", "ripple", "index.d.mts"))).toBe(true);
  });

  it("exports organizationchart as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/organizationchart");
    expect(style).toContain(".u-organization-chart-node-content");
    expect(existsSync(join(__dirname, "..", "dist", "organizationchart", "index.d.mts"))).toBe(
      true
    );
  });

  it("exports splitter as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/splitter");
    expect(style).toContain(".u-splitter-gutter");
    expect(existsSync(join(__dirname, "..", "dist", "splitter", "index.d.mts"))).toBe(true);
  });

  it("exports toast as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/toast");
    expect(style).toContain(".u-toast-message");
    expect(existsSync(join(__dirname, "..", "dist", "toast", "index.d.mts"))).toBe(true);
  });

  it("exports inplace as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/inplace");
    expect(style).toContain(".u-inplace-display");
    expect(existsSync(join(__dirname, "..", "dist", "inplace", "index.d.mts"))).toBe(true);
  });

  it("exports progressbar as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/progressbar");
    expect(style).toContain(".u-progress-bar");
    expect(existsSync(join(__dirname, "..", "dist", "progressbar", "index.d.mts"))).toBe(true);
  });

  it("exports steps as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/steps");
    expect(style).toContain(".u-steps-list");
    expect(existsSync(join(__dirname, "..", "dist", "steps", "index.d.mts"))).toBe(true);
  });
  it("exports terminal as an independent subpath", async () => {
    const { style } = await import("@ultimate/uix-styles/terminal");
    expect(style).toContain(".u-terminal");
    expect(existsSync(join(__dirname, "..", "dist", "terminal", "index.d.mts"))).toBe(true);
  });
});
