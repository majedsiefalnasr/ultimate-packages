import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #254):
 * - Angular: packages/ng/src/divider/divider.ts
 * - React: packages/react/src/divider/divider.tsx
 * - Vue: packages/vue/src/divider/BaseDivider.ts, packages/vue/src/divider/Divider.vue
 *
 * All three declare `layout`, `type` (solid, dashed or dotted) and `align` (left, center or right when
 * horizontal; top, center or bottom when vertical). React also declares `children`, `className`, `unstyled`, `pt`
 * and `ptOptions`, and native div attributes reach its root; Vue forwards native attributes to the root and
 * inherits `pt`, `ptOptions`, `unstyled` and `dt` from the base component, as Angular does. No framework
 * declares an event.
 * Accessibility: the root sets `role="separator"` and `aria-orientation` from `layout` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, the base-component inputs `pt`, `ptOptions`,
 * `unstyled` and `dt` that Angular and Vue inherit, and inherited HTML attributes.
 */
export const DIVIDER_METADATA: ComponentMetadata = {
  name: "Divider",
  category: "Misc",
  description: "A separator line, horizontal or vertical, with optional inline content.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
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
        {
          name: "type",
          type: '"solid" | "dashed" | "dotted"',
          default: '"solid"',
          required: false,
        },
        {
          name: "align",
          type: '"left" | "center" | "right" | "top" | "bottom" | undefined',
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
        {
          name: "type",
          type: '"solid" | "dashed" | "dotted"',
          default: '"solid"',
          required: false,
        },
        {
          name: "align",
          type: '"left" | "center" | "right" | "top" | "bottom" | undefined',
          required: false,
        },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "layout", type: "String", default: '"horizontal"', required: false },
        { name: "type", type: "String", default: '"solid"', required: false },
        { name: "align", type: "String", default: "null", required: false },
      ],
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
