import { describe, it, expect } from "vitest";
import { validateComponentMetadata } from "@ultimate/component-schema";
import { CHECKBOX_METADATA } from "../src/records/checkbox";
import { ALL_COMPONENTS } from "../src/index";

describe("Checkbox metadata record (ground truth: the Checkbox source of each framework)", () => {
  it("is valid against the schema", () => {
    expect(validateComponentMetadata(CHECKBOX_METADATA, ALL_COMPONENTS).valid).toBe(true);
  });

  it("records Angular's change output and leaves the focus and blur passthroughs out", () => {
    expect(CHECKBOX_METADATA.api?.ng?.events.map((event) => event.frameworkName)).toEqual([
      "onChange",
    ]);
  });

  it("records the real 'binary' boolean prop", () => {
    const ngPropNames = CHECKBOX_METADATA.api?.ng?.props.map((p) => p.name) ?? [];
    expect(ngPropNames).toContain("binary");
  });

  it("records no removed prop", () => {
    const ngPropNames = CHECKBOX_METADATA.api?.ng?.props.map((p) => p.name) ?? [];
    const reactPropNames = CHECKBOX_METADATA.api?.react?.props.map((p) => p.name) ?? [];
    expect(ngPropNames).not.toContain("label");
    expect(reactPropNames).not.toContain("tooltip");
    expect(reactPropNames).not.toContain("tooltipOptions");
  });
});
