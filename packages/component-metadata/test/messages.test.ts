import { describe, expect, it } from "vitest";
import { validateComponentMetadata } from "@ultimate/component-schema";
import { MESSAGES_METADATA } from "../src/records/messages";
import { ALL_COMPONENTS } from "../src/index";

describe("MESSAGES_METADATA", () => {
  it("passes schema and cross-record validation", () => {
    const result = validateComponentMetadata(MESSAGES_METADATA, ALL_COMPONENTS);
    expect(result.valid, !result.valid ? result.errors.join("; ") : "").toBe(true);
  });

  it("is React-only with alert role and assertive live-region attributes", () => {
    expect(Object.keys(MESSAGES_METADATA.packages)).toEqual(["react"]);
    expect(MESSAGES_METADATA.accessibility.verifiedRoles).toContain("alert");
    expect(MESSAGES_METADATA.accessibility.verifiedAriaAttributes).toContain("aria-live");
    expect(MESSAGES_METADATA.accessibility.verifiedAriaAttributes).toContain("aria-atomic");
    expect(MESSAGES_METADATA.style.componentName).toBe("messages");
  });
});
