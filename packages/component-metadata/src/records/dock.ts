import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/dock/dock.ts
 * - React: packages/react/src/dock/dock.tsx
 * - Vue: packages/vue/src/dock/BaseDock.ts, packages/vue/src/dock/Dock.vue
 *
 * All three frameworks declare `model` (default empty), `position` (default `bottom`) and `ariaLabel`; React also
 * declares `className`. Angular emits `onItemSelect`, React calls the `onItemSelect` callback prop and Vue emits
 * `item-select`, each with { originalEvent, item }.
 * Accessibility: the list sets `role="menu"` and `aria-label`; each item sets `role="none"` and its link
 * `role="menuitem"`, `aria-label` and `aria-disabled`, in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DOCK_METADATA: ComponentMetadata = {
  name: "Dock",
  category: "Navigation",
  description: "A bar of icon actions placed against one edge of the screen.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/dock/dock.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/dock/dock.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/dock/BaseDock.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        {
          name: "position",
          type: '"bottom" | "top" | "left" | "right"',
          default: '"bottom"',
          required: false,
        },
        { name: "ariaLabel", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "onItemSelect",
          mechanism: "output",
          payloadDescription: "{ originalEvent, item } for the clicked item.",
        },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
        {
          name: "position",
          type: '"bottom" | "top" | "left" | "right" | undefined',
          default: '"bottom"',
          required: false,
        },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "onItemSelect",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, item } for the clicked item.",
        },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "position", type: "String", default: '"bottom"', required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "item-select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, item } for the clicked item.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["menu", "none", "menuitem"],
    verifiedAriaAttributes: ["aria-label", "aria-disabled"],
  },
  style: { componentName: "dock" },
};
