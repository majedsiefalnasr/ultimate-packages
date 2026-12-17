import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/tag/tag.ts
 * - React: packages/react/src/tag/tag.tsx
 * - Vue: packages/vue/src/tag/BaseTag.ts, packages/vue/src/tag/Tag.vue
 *
 * All three frameworks declare `severity`, `value`, `icon` and `rounded`; the severity `warning` is treated
 * as `warn`. React also declares `children`, `unstyled`, `pt` and `ptOptions`. No framework declares an
 * event.
 * No accessibility facts are recorded: none of the three sources sets a role or an aria attribute on the
 * component itself.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TAG_METADATA: ComponentMetadata = {
  name: "Tag",
  category: "Misc",
  description:
    "A small label with a severity color, an optional icon and an optional rounded shape.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/tag/tag.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/tag/tag.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/tag/BaseTag.ts" },
  },
  api: {
    ng: {
      props: [
        {
          name: "severity",
          type: '"success" | "secondary" | "info" | "warn" | "warning" | "danger" | "contrast" | undefined',
          required: false,
        },
        { name: "value", type: "string | undefined", required: false },
        { name: "icon", type: "string | undefined", required: false },
        { name: "rounded", type: "boolean", default: "false", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "severity",
          type: '"success" | "secondary" | "info" | "warn" | "warning" | "danger" | "contrast" | undefined',
          required: false,
        },
        { name: "value", type: "string | undefined", required: false },
        { name: "icon", type: "React.ReactNode", required: false },
        { name: "rounded", type: "boolean | undefined", default: "false", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "severity", type: "String", default: "null", required: false },
        { name: "value", type: "String", default: "null", required: false },
        { name: "icon", type: "String", default: "undefined", required: false },
        { name: "rounded", type: "Boolean", default: "false", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "tag" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: ["packages/ng/src/tag/tag.ts", "packages/ng/src/tag/tag-style.ts"],
  },
};
