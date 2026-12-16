import { describe, it, expect } from "vitest";
import { validateComponentMetadata } from "@ultimate/component-schema";
import { CHART_METADATA } from "../src/records/chart";
import { ALL_COMPONENTS } from "../src/index";

describe("Chart metadata record (ground truth: the Chart source of each framework)", () => {
  it("is valid against the schema", () => {
    expect(validateComponentMetadata(CHART_METADATA, ALL_COMPONENTS).valid).toBe(true);
  });

  it("records Angular's onDataSelect output and Vue's select and loaded emits", () => {
    expect(CHART_METADATA.api?.ng?.events.map((event) => event.frameworkName)).toEqual([
      "onDataSelect",
    ]);
    expect(CHART_METADATA.api?.vue?.events.map((event) => event.frameworkName)).toEqual([
      "select",
      "loaded",
    ]);
  });

  it("records no event for React, which exposes the chart through its ref", () => {
    expect(CHART_METADATA.api?.react?.events).toEqual([]);
  });

  it("records no generateLegend (absent from Chart.js 4, ADR-109)", () => {
    for (const framework of ["ng", "react", "vue"] as const) {
      const names = CHART_METADATA.api?.[framework]?.props.map((p) => p.name) ?? [];
      expect(names).not.toContain("generateLegend");
    }
  });
});
