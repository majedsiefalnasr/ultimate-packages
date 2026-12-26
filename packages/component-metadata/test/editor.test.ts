import { describe, expect, it } from "vitest";
import { validateComponentMetadata } from "@ultimate/component-schema";
import { EDITOR_METADATA } from "../src/records/editor";
import { ALL_COMPONENTS } from "../src/index";

describe("EDITOR_METADATA", () => {
  it("passes schema and cross-record validation", () => {
    const result = validateComponentMetadata(EDITOR_METADATA, ALL_COMPONENTS);
    expect(result.valid, !result.valid ? result.errors.join("; ") : "").toBe(true);
  });

  it("covers all three frameworks with toolbar and textbox roles", () => {
    expect(Object.keys(EDITOR_METADATA.packages).sort()).toEqual(["ng", "react", "vue"]);
    expect(EDITOR_METADATA.accessibility.verifiedRoles).toContain("toolbar");
    expect(EDITOR_METADATA.accessibility.verifiedRoles).toContain("textbox");
    expect(EDITOR_METADATA.style.componentName).toBe("editor");
  });
});
