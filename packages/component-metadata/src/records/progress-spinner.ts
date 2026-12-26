import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #266):
 * - Angular: packages/ng/src/progress-spinner/progress-spinner.ts
 * - React: packages/react/src/progress-spinner/progress-spinner.tsx
 * - Vue: packages/vue/src/progress-spinner/BaseProgressSpinner.ts, packages/vue/src/progress-spinner/ProgressSpinner.vue
 *
 * All three frameworks declare `strokeWidth`, `fill`, `animationDuration` and `ariaLabel`; React also
 * declares `className`, `unstyled`, `pt` and `ptOptions`, forwards native div attributes to its root, and
 * exposes `{ props, getElement }` through `UProgressSpinnerRef`. Vue forwards native attributes to its root
 * via `ptmi('root')` and inherits `pt`, `ptOptions`, `unstyled` and `dt` from the base component, as Angular
 * does. No framework declares an event.
 * Accessibility: the root sets `role="progressbar"`, `aria-busy="true"` and `aria-label` from `ariaLabel`
 * in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit, and inherited HTML attributes.
 */
export const PROGRESS_SPINNER_METADATA: ComponentMetadata = {
  name: "ProgressSpinner",
  category: "Misc",
  description: "A circular spinner that signals an indeterminate busy state.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/progress-spinner/progress-spinner.ts",
    },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/progress-spinner/progress-spinner.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/progress-spinner/BaseProgressSpinner.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "strokeWidth", type: "string", default: '"2"', required: false },
        { name: "fill", type: "string", default: '"none"', required: false },
        { name: "animationDuration", type: "string", default: '"2s"', required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "strokeWidth", type: "string | undefined", default: '"2"', required: false },
        { name: "fill", type: "string | undefined", default: '"none"', required: false },
        { name: "animationDuration", type: "string | undefined", default: '"2s"', required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "strokeWidth", type: "String", default: '"2"', required: false },
        { name: "fill", type: "String", default: '"none"', required: false },
        { name: "animationDuration", type: "String", default: '"2s"', required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["progressbar"],
    verifiedAriaAttributes: ["aria-busy", "aria-label"],
  },
  style: { componentName: "progressspinner" },
};
