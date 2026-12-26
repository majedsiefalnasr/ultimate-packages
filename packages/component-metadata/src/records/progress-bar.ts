import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #265):
 * - Angular: packages/ng/src/progress-bar/progress-bar.ts
 * - React: packages/react/src/progress-bar/progress-bar.tsx
 * - Vue: packages/vue/src/progress-bar/BaseProgressBar.ts, packages/vue/src/progress-bar/ProgressBar.vue
 *
 * All three declare `value` (no default), `showValue`, `unit` and `mode`. Angular also declares `color` and
 * `valueStyleClass`; React declares `displayValueTemplate`, `color`, `className`, `unstyled`, `pt` and
 * `ptOptions`, and native div attributes reach its root. No framework declares an event.
 * Accessibility: the root sets `role="progressbar"`, `aria-valuemin=0` and `aria-valuemax=100` in all three
 * sources, and `aria-valuenow` in both modes whenever `value` is set.
 *
 * Deliberately not recorded: slots and projected templates, the base-component inputs `pt`, `ptOptions`,
 * `unstyled` and `dt` that Angular and Vue inherit, and inherited HTML attributes.
 */
export const PROGRESS_BAR_METADATA: ComponentMetadata = {
  name: "ProgressBar",
  category: "Misc",
  description: "A horizontal bar showing a determinate percentage or an indeterminate busy state.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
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
        { name: "value", type: "number | null | undefined", required: false },
        { name: "showValue", type: "boolean", default: "true", required: false },
        { name: "unit", type: "string", default: '"%"', required: false },
        {
          name: "mode",
          type: '"determinate" | "indeterminate"',
          default: '"determinate"',
          required: false,
        },
        { name: "color", type: "string | undefined", required: false },
        { name: "valueStyleClass", type: "string | undefined", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "number | null | undefined", required: false },
        { name: "showValue", type: "boolean | undefined", default: "true", required: false },
        { name: "unit", type: "string | undefined", default: '"%"', required: false },
        {
          name: "mode",
          type: '"determinate" | "indeterminate" | undefined',
          default: '"determinate"',
          required: false,
        },
        {
          name: "displayValueTemplate",
          type: "((value: number) => React.ReactNode) | undefined",
          required: false,
        },
        { name: "color", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "Number", required: false },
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
