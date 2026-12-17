import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/divider/divider.ts
 * - React: packages/react/src/divider/divider.tsx
 * - Vue: packages/vue/src/divider/BaseDivider.ts, packages/vue/src/divider/Divider.vue
 *
 * Angular declares only `layout`. React declares `layout`, `children` and `className`. Vue declares only
 * `layout`. No framework declares an event.
 * Accessibility: the root sets `role="separator"` and `aria-orientation` from `layout` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DIVIDER_METADATA: ComponentMetadata = {
  name: "Divider",
  category: "Misc",
  description: "A separator line, horizontal or vertical, with optional inline content.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/divider/divider.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/divider/divider.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/divider/BaseDivider.ts" },
  },
  api: {
    ng: {
      props: [
        {
          name: "layout",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          required: false,
        },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "layout",
          type: '"horizontal" | "vertical" | undefined',
          default: '"horizontal"',
          required: false,
        },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [{ name: "layout", type: "String", default: '"horizontal"', required: false }],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["separator"],
    verifiedAriaAttributes: ["aria-orientation"],
  },
  style: { componentName: "divider" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/divider/divider.ts",
      "packages/ng/src/divider/divider-style.ts",
    ],
  },
};
