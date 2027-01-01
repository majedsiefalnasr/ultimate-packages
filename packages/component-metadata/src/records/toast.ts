import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #276):
 * - Angular: packages/ng/src/toast/toast.ts
 * - React: packages/react/src/toast/toast.tsx
 * - Vue: packages/vue/src/toast/BaseToast.ts, packages/vue/src/toast/Toast.vue
 *
 * All three frameworks declare `position` (default `top-right`), `life` (default 3000 ms),
 * `baseZIndex` (default 0) and `autoZIndex` (default true). Angular declares `key`,
 * `breakpoints`, `preventOpenDuplicates`, `preventDuplicates` and `motionOptions`.
 * React declares `className`, `appendTo` (default `"self"`), `unstyled`, `pt`, `ptOptions`
 * and `motionOptions`. Vue declares `group`, `appendTo` (default `"self"`) and `breakpoints`.
 * No framework declares an event; messages are added through the toast service or handle.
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
  metadataVersion: 2,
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
        { name: "baseZIndex", type: "number", default: "0", required: false },
        { name: "autoZIndex", type: "boolean", default: "true", required: false },
        {
          name: "breakpoints",
          type: "Record<string, Record<string, string>> | undefined",
          required: false,
        },
        { name: "preventOpenDuplicates", type: "boolean", default: "false", required: false },
        { name: "preventDuplicates", type: "boolean", default: "false", required: false },
        { name: "motionOptions", type: "MotionOptions | undefined", required: false },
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
        {
          name: "appendTo",
          type: 'HTMLElement | "self" | (() => HTMLElement) | undefined',
          default: '"self"',
          required: false,
        },
        { name: "baseZIndex", type: "number | undefined", default: "0", required: false },
        { name: "autoZIndex", type: "boolean | undefined", default: "true", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
        { name: "motionOptions", type: "MotionOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "group", type: "String", default: "null", required: false },
        { name: "position", type: "String", default: '"top-right"', required: false },
        { name: "life", type: "Number", default: "3000", required: false },
        { name: "appendTo", type: "String | Object", default: '"self"', required: false },
        { name: "baseZIndex", type: "Number", default: "0", required: false },
        { name: "autoZIndex", type: "Boolean", default: "true", required: false },
        { name: "breakpoints", type: "Object", default: "null", required: false },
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
