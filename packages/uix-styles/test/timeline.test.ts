import { describe, expect, it } from "vitest";
import { style } from "../src/timeline";

describe("timeline style", () => {
  it("carries alignment, layout and marker rules under the u- prefix", () => {
    expect(style).toContain(".u-timeline-event-marker");
    expect(style).toContain(".u-timeline-alternate");
    expect(style).toContain(".u-timeline-horizontal");
    expect(style).toContain("dt('timeline.event.marker.size')");
    expect(style).not.toContain(".p-");
  });
});
