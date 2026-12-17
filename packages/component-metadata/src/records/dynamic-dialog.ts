import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/dynamic-dialog/dynamic-dialog.ts
 * - Vue: packages/vue/src/dynamic-dialog/BaseDynamicDialog.ts, packages/vue/src/dynamic-dialog/DynamicDialog.vue
 *
 * DynamicDialog exists in Angular and Vue only. Both are hosts opened through the dialog service and declare no
 * props and no events. Neither source sets a role or aria attribute itself. React has no DynamicDialog.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DYNAMIC_DIALOG_METADATA: ComponentMetadata = {
  name: "DynamicDialog",
  category: "Overlay",
  description: "A host that renders dialogs opened at runtime through the dialog service.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/dynamic-dialog/dynamic-dialog.ts",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/dynamic-dialog/BaseDynamicDialog.ts",
    },
  },
  api: {
    ng: {
      props: [],
      events: [],
    },
    vue: {
      props: [],
      events: [],
    },
  },
  style: { componentName: "dynamic-dialog" },
};
