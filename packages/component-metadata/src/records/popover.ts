import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/popover/popover.ts
 * - React: packages/react/src/popover/popover.tsx
 * - Vue: packages/vue/src/popover/BasePopover.ts, packages/vue/src/popover/Popover.vue
 *
 * All three frameworks declare `dismissable` (default true); Vue also declares `appendTo` (default `body`).
 * Visibility is toggled through the component handle, not a prop. Angular emits `onShow` and `onHide`, React
 * calls the same callback props and Vue emits `show` and `hide`.
 * Accessibility: the root sets `role="dialog"` and `aria-modal` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const POPOVER_METADATA: ComponentMetadata = {
  name: "Popover",
  category: "Overlay",
  description: "A floating dialog anchored to a trigger and shown or hidden imperatively.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/popover/popover.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/popover/popover.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/popover/BasePopover.ts" },
  },
  api: {
    ng: {
      props: [{ name: "dismissable", type: "boolean", default: "true", required: false }],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "dismissable", type: "boolean | undefined", default: "true", required: false },
        { name: "children", type: "React.ReactNode", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "dismissable", type: "Boolean", default: "true", required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["dialog"],
    verifiedAriaAttributes: ["aria-modal"],
  },
  style: { componentName: "popover" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/popover/popover.ts",
      "packages/ng/src/popover/popover-style.ts",
    ],
  },
};
