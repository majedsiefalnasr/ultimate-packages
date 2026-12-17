import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/panel-menu/panel-menu.ts
 * - React: packages/react/src/panel-menu/panel-menu.tsx
 * - Vue: packages/vue/src/panel-menu/BasePanelMenu.ts, packages/vue/src/panel-menu/PanelMenu.vue
 *
 * All three frameworks declare `model` and `multiple` (default false, several branches open at once); React also
 * declares `className`. Angular emits `onItemSelect`, React calls the `onItemSelect` callback prop and Vue emits
 * `item-select`, each with { originalEvent, item }. The nested list is a separate sub-component
 * (`panel-menu-list.ts`, `PanelMenuList.vue`) that is not recorded on its own.
 * Accessibility: lists set `role="tree"` and items `role="treeitem"` with `aria-expanded`; links set
 * `aria-disabled`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const PANEL_MENU_METADATA: ComponentMetadata = {
  name: "PanelMenu",
  category: "Navigation",
  description: "A vertical tree of menu items whose branches expand in place",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/panel-menu/panel-menu.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/panel-menu/panel-menu.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/panel-menu/BasePanelMenu.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        { name: "multiple", type: "boolean", default: "false", required: false },
      ],
      events: [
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
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
        { name: "multiple", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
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
        { name: "multiple", type: "Boolean", default: "false", required: false },
      ],
      events: [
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
    verifiedRoles: ["tree", "treeitem"],
    verifiedAriaAttributes: ["aria-expanded", "aria-disabled"],
  },
  style: { componentName: "panelmenu" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/panel-menu/panel-menu.ts",
      "packages/ng/src/panel-menu/panel-menu-style.ts",
    ],
  },
};
