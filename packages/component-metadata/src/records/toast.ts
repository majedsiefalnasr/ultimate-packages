import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/toast/toast.ts
 * - React: packages/react/src/toast/toast.tsx
 * - Vue: packages/vue/src/toast/BaseToast.ts, packages/vue/src/toast/Toast.vue
 *
 * All three frameworks declare `position` (default `top-right`) and `life` (default 3000 ms). Angular declares
 * `key`, Vue declares `group`, and React declares `className`. No framework declares an event; messages are
 * added through the toast service or handle.
 * Accessibility: each message sets `role="alert"`, `aria-live="assertive"` and `aria-atomic="true"`, and
 * the close button sets `aria-label="Close"`, in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TOAST_METADATA: ComponentMetadata = {
  name: "Toast",
  category: "Overlay",
  description:
    "Stacked notification messages that appear in a screen corner and close after a delay.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/toast/toast.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/toast/toast.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/toast/BaseToast.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "key", type: "string | undefined", required: false },
        {
          name: "position",
          type: '"top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center" | "center"',
          default: '"top-right"',
          required: false,
        },
        { name: "life", type: "number", default: "3000", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "position",
          type: '"top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center" | "center" | undefined',
          default: '"top-right"',
          required: false,
        },
        { name: "life", type: "number | undefined", default: "3000", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "group", type: "String", default: "null", required: false },
        { name: "position", type: "String", default: '"top-right"', required: false },
        { name: "life", type: "Number", default: "3000", required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["alert"],
    verifiedAriaAttributes: ["aria-live", "aria-atomic", "aria-label"],
  },
  style: { componentName: "toast" },
};
