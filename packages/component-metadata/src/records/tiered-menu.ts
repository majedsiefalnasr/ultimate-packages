import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/tiered-menu/tiered-menu.ts
 * - React: packages/react/src/tiered-menu/tiered-menu.tsx
 * - Vue: packages/vue/src/tiered-menu/BaseTieredMenu.ts, packages/vue/src/tiered-menu/TieredMenu.vue
 *
 * All three frameworks declare `model` and `popup` (default false); React also declares `className`. Angular emits
 * `onItemSelect`, `onShow` and `onHide`; React calls the same callback props; Vue emits `item-select`, `show` and
 * `hide`. The nested list is a separate sub-component (`tiered-menu-sub.ts`, `TieredMenuSub.vue`) that is not
 * recorded on its own.
 * Accessibility: every list sets `role="menu"`; items set `role="menuitem"`, `aria-haspopup`, `aria-expanded`
 * and `aria-disabled`; separators set `role="separator"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TIERED_MENU_METADATA: ComponentMetadata = {
  name: "TieredMenu",
  category: "Navigation",
  description: "A vertical menu whose items open cascading submenus, inline or as a popup",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/tiered-menu/tiered-menu.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/tiered-menu/tiered-menu.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/tiered-menu/BaseTieredMenu.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        { name: "popup", type: "boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "onItemSelect",
          mechanism: "output",
          payloadDescription: "{ originalEvent, item } for the selected item.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
        { name: "popup", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "onItemSelect",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, item } for the selected item.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "popup", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "item-select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, item } for the selected item.",
        },
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["menu", "menuitem", "separator"],
    verifiedAriaAttributes: ["aria-haspopup", "aria-expanded", "aria-disabled"],
  },
  style: { componentName: "tieredmenu" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/tiered-menu/tiered-menu.ts",
      "packages/ng/src/tiered-menu/tiered-menu-style.ts",
    ],
  },
};
