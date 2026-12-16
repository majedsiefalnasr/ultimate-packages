import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/drawer/drawer.ts
 * - React: packages/react/src/drawer/drawer.tsx
 * - Vue: packages/vue/src/drawer/BaseDrawer.ts, packages/vue/src/drawer/Drawer.vue
 *
 * All three frameworks declare `visible`, `header`, `position` (default `left`), `modal`, `dismissible`,
 * `closable` and `closeOnEscape` (each default true). React also declares `baseZIndex`; Vue also declares
 * `appendTo` (default `body`) and `ariaCloseLabel` (default `Close`). Angular emits `visibleChange`, `onShow` and
 * `onHide`; React requires the `onHide` callback prop; Vue emits `update:visible`, `show` and `hide`.
 * Accessibility: the root sets `role="complementary"` in all three sources, and the close button sets
 * `aria-label` (React hard-codes "Close").
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DRAWER_METADATA: ComponentMetadata = {
  name: "Drawer",
  category: "Overlay",
  description: "A panel that slides in from an edge of the screen, optionally over a modal mask.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/drawer/drawer.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/drawer/drawer.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/drawer/BaseDrawer.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "visible", type: "boolean", default: "false", required: false },
        { name: "header", type: "string | undefined", required: false },
        {
          name: "position",
          type: '"left" | "right" | "top" | "bottom" | "full"',
          default: '"left"',
          required: false,
        },
        { name: "modal", type: "boolean", default: "true", required: false },
        { name: "dismissible", type: "boolean", default: "true", required: false },
        { name: "closable", type: "boolean", default: "true", required: false },
        { name: "closeOnEscape", type: "boolean", default: "true", required: false },
      ],
      events: [
        {
          semanticId: "visibleChange",
          frameworkName: "visibleChange",
          mechanism: "output",
          payloadDescription: "The new visibility.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "visible", type: "boolean", required: false },
        { name: "header", type: "React.ReactNode", required: false },
        {
          name: "position",
          type: '"left" | "right" | "top" | "bottom" | "full" | undefined',
          default: '"left"',
          required: false,
        },
        { name: "modal", type: "boolean | undefined", default: "true", required: false },
        { name: "dismissible", type: "boolean | undefined", default: "true", required: false },
        { name: "closable", type: "boolean | undefined", default: "true", required: false },
        { name: "closeOnEscape", type: "boolean | undefined", default: "true", required: false },
        { name: "baseZIndex", type: "number | undefined", required: false },
        { name: "children", type: "React.ReactNode", required: false },
      ],
      events: [
        {
          semanticId: "hide",
          frameworkName: "onHide",
          mechanism: "callback-prop",
          payloadDescription: "Called with the originating event when the drawer closes.",
        },
      ],
    },
    vue: {
      props: [
        { name: "visible", type: "Boolean", default: "false", required: false },
        { name: "header", type: "String", default: "null", required: false },
        { name: "position", type: "String", default: '"left"', required: false },
        { name: "modal", type: "Boolean", default: "true", required: false },
        { name: "dismissible", type: "Boolean", default: "true", required: false },
        { name: "closable", type: "Boolean", default: "true", required: false },
        { name: "closeOnEscape", type: "Boolean", default: "true", required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
        { name: "ariaCloseLabel", type: "String", default: '"Close"', required: false },
      ],
      events: [
        {
          semanticId: "visibleChange",
          frameworkName: "update:visible",
          mechanism: "emit",
          payloadDescription: "The new visibility.",
        },
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["complementary"],
    verifiedAriaAttributes: ["aria-label"],
  },
  style: { componentName: "drawer" },
};
