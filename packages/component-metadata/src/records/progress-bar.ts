import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/progress-bar/progress-bar.ts
 * - React: packages/react/src/progress-bar/progress-bar.tsx
 * - Vue: packages/vue/src/progress-bar/BaseProgressBar.ts, packages/vue/src/progress-bar/ProgressBar.vue
 *
 * All three frameworks declare `value`, `showValue`, `unit` and `mode`; React also declares `className`.
 * No framework declares an event.
 * Accessibility: the root sets `role="progressbar"`, `aria-valuemin=0` and `aria-valuemax=100` in all three
 * sources, and `aria-valuenow` only in determinate mode.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const PROGRESS_BAR_METADATA: ComponentMetadata = {
  name: "ProgressBar",
  category: "Misc",
  description: "A horizontal bar showing a determinate percentage or an indeterminate busy state.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/progress-bar/progress-bar.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/progress-bar/progress-bar.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/progress-bar/BaseProgressBar.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "number", default: "0", required: false },
        { name: "showValue", type: "boolean", default: "true", required: false },
        { name: "unit", type: "string", default: '"%"', required: false },
        {
          name: "mode",
          type: '"determinate" | "indeterminate"',
          default: '"determinate"',
          required: false,
        },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "number | undefined", default: "0", required: false },
        { name: "showValue", type: "boolean | undefined", default: "true", required: false },
        { name: "unit", type: "string | undefined", default: '"%"', required: false },
        {
          name: "mode",
          type: '"determinate" | "indeterminate" | undefined',
          default: '"determinate"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "Number", default: "0", required: false },
        { name: "showValue", type: "Boolean", default: "true", required: false },
        { name: "unit", type: "String", default: '"%"', required: false },
        { name: "mode", type: "String", default: '"determinate"', required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["progressbar"],
    verifiedAriaAttributes: ["aria-valuemin", "aria-valuemax", "aria-valuenow"],
  },
  style: { componentName: "progressbar" },
};
