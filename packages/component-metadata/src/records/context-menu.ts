import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/context-menu/context-menu.ts
 * - React: packages/react/src/context-menu/context-menu.tsx
 * - Vue: packages/vue/src/context-menu/BaseContextMenu.ts, packages/vue/src/context-menu/ContextMenu.vue
 *
 * All three frameworks declare `model` and `global` (default false, listens on the whole document). React also
 * declares `children`. Angular emits `onShow`, `onHide` and `onItemSelect`; React calls the same callback props;
 * Vue emits `show`, `hide` and `item-select`.
 * Accessibility: the list sets `role="menu"` and `aria-activedescendant` (Angular and Vue); items set
 * `role="menuitem"` and `aria-disabled`; separators set `role="separator"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const CONTEXT_MENU_METADATA: ComponentMetadata = {
  name: "ContextMenu",
  category: "Overlay",
  description:
    "A menu shown at the pointer on right-click, on a target element or on the whole document",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/context-menu/context-menu.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/context-menu/context-menu.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/context-menu/BaseContextMenu.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        { name: "global", type: "boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
        {
          semanticId: "itemSelect",
          frameworkName: "onItemSelect",
          mechanism: "output",
          payloadDescription: "{ originalEvent, item } for the selected item.",
        },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UContextMenuItem[]", required: false },
        { name: "global", type: "boolean | undefined", required: false },
        { name: "children", type: "React.ReactNode", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
        {
          semanticId: "itemSelect",
          frameworkName: "onItemSelect",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, item } for the selected item.",
        },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "global", type: "Boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
        {
          semanticId: "itemSelect",
          frameworkName: "item-select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, item } for the selected item.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["menu", "menuitem", "separator"],
    verifiedAriaAttributes: ["aria-activedescendant", "aria-disabled"],
  },
  style: { componentName: "contextmenu" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/context-menu/context-menu.ts",
      "packages/ng/src/context-menu/context-menu-style.ts",
    ],
  },
};
