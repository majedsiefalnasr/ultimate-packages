import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/badge/badge.ts (UBadge class, `input()` signal API)
 * - React: packages/react/src/badge/badge.tsx (UBadgeProps interface)
 * - Vue: packages/vue/src/badge/base-badge.ts (createBaseBadge's `props` object)
 *
 * Verified per framework:
 * - Angular declares `badgeSize`, the deprecated `size`, `severity`, `value` and
 *   `badgeDisabled`.
 * - React declares `value`, `severity`, `size`, `unstyled`, `pt` and `ptOptions`
 *   and extends the native span attributes.
 * - Vue declares `value`, `severity` and `size`.
 * - No framework declares an event.
 *
 * No accessibility facts are recorded: none of the three sources sets a role or
 * an aria attribute.
 */
export const BADGE_METADATA: ComponentMetadata = {
  name: "Badge",
  category: "Misc",
  description:
    "A small status or count label with severity and size modifiers; an empty value renders a dot.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/badge/badge.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/badge/badge.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/badge/base-badge.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "badgeSize", type: '"small" | "large" | "xlarge" | null', required: false },
        { name: "size", type: '"small" | "large" | "xlarge" | null', required: false },
        {
          name: "severity",
          type: '"secondary" | "info" | "success" | "warn" | "danger" | "contrast" | null',
          required: false,
        },
        { name: "value", type: "string | number | null", required: false },
        { name: "badgeDisabled", type: "boolean", default: "false", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "string | number | null | undefined", required: false },
        { name: "severity", type: "BadgeSeverity | null | undefined", required: false },
        { name: "size", type: '"small" | "large" | "xlarge" | null | undefined', required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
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
  style: {
    componentName: "badge",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/badge/badge.ts",
      "packages/ng/src/badge/badge-style.ts",
    ],
  },
};
