import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/overlay-badge/overlay-badge.ts
 * - Vue: packages/vue/src/overlay-badge/BaseOverlayBadge.ts, packages/vue/src/overlay-badge/OverlayBadge.vue
 *
 * Exists in Angular and Vue only; React has no `overlay-badge` directory. Angular declares `value`,
 * `severity`, `badgeSize`, `badgeDisabled`, `badgeStyle` and `badgeStyleClass`. Vue declares `value`,
 * `severity` and `size`. Neither declares an event or sets a role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const OVERLAY_BADGE_METADATA: ComponentMetadata = {
  name: "OverlayBadge",
  category: "Misc",
  description: "A wrapper that overlays a badge on the corner of its content.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/overlay-badge/overlay-badge.ts",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/overlay-badge/BaseOverlayBadge.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "string | number | null | undefined", required: false },
        {
          name: "severity",
          type: '"secondary" | "info" | "success" | "warn" | "danger" | "contrast" | null | undefined',
          required: false,
        },
        {
          name: "badgeSize",
          type: '"small" | "large" | "xlarge" | null | undefined',
          required: false,
        },
        { name: "badgeDisabled", type: "boolean", default: "false", required: false },
        {
          name: "badgeStyle",
          type: "Record<string, string | number> | null | undefined",
          required: false,
        },
        { name: "badgeStyleClass", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "String | Number", default: "null", required: false },
        { name: "severity", type: "String", default: "null", required: false },
        { name: "size", type: "String", default: "null", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "overlaybadge" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/overlay-badge/overlay-badge.ts",
      "packages/ng/src/overlay-badge/overlay-badge-style.ts",
    ],
  },
};
