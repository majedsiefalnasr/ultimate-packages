import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/confirm-dialog/confirm-dialog.ts
 * - React: packages/react/src/confirm-dialog/confirm-dialog.tsx
 * - Vue: packages/vue/src/confirm-dialog/BaseConfirmDialog.ts, packages/vue/src/confirm-dialog/ConfirmDialog.vue
 *
 * The dialog is opened through the confirmation service, so it declares one prop and no event. Angular names the
 * prop `key`; React and Vue name it `group` and match only calls carrying the same group.
 * Accessibility: the dialog sets `role="alertdialog"` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const CONFIRM_DIALOG_METADATA: ComponentMetadata = {
  name: "ConfirmDialog",
  category: "Overlay",
  description:
    "A modal dialog that asks the user to confirm an action, driven by the confirmation service.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/confirm-dialog/confirm-dialog.ts",
    },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/confirm-dialog/confirm-dialog.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/confirm-dialog/BaseConfirmDialog.ts",
    },
  },
  api: {
    ng: {
      props: [{ name: "key", type: "string | undefined", required: false }],
      events: [],
    },
    react: {
      props: [{ name: "group", type: "string | undefined", required: false }],
      events: [],
    },
    vue: {
      props: [{ name: "group", type: "String", required: false }],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["alertdialog"],
  },
  style: { componentName: "confirmdialog" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/confirm-dialog/confirm-dialog.ts",
      "packages/ng/src/confirm-dialog/confirm-dialog-style.ts",
    ],
  },
};
