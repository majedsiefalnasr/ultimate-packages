import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/mega-menu/mega-menu.ts
 * - React: packages/react/src/mega-menu/mega-menu.tsx
 * - Vue: packages/vue/src/mega-menu/BaseMegaMenu.ts, packages/vue/src/mega-menu/MegaMenu.vue
 *
 * All three frameworks declare `model` (root items, each holding a grid of column groups) and `ariaLabel`; React
 * also declares `className`. Angular emits `onItemSelect`, React calls the `onItemSelect` callback prop and Vue
 * emits `item-select`, each with { originalEvent, item } for a leaf item. The column group is a separate
 * sub-component (`mega-menu-column.ts`, `MegaMenuColumnGroup.vue`) that is not recorded on its own.
 * Accessibility: the root list sets `role="menubar"`, column groups set `role="menu"` and items set
 * `role="menuitem"`, `aria-haspopup`, `aria-expanded` and `aria-disabled`; the nav sets `aria-label`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const MEGA_MENU_METADATA: ComponentMetadata = {
  name: "MegaMenu",
  category: "Navigation",
  description: "A horizontal menu whose root items open panels of grouped columns",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/mega-menu/mega-menu.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/mega-menu/mega-menu.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/mega-menu/BaseMegaMenu.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMegaMenuItem[]", default: "[]", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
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
        { name: "model", type: "UMegaMenuItem[] | undefined", default: "[]", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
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
        { name: "ariaLabel", type: "String", default: "null", required: false },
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
    verifiedRoles: ["menubar", "menu", "menuitem", "none", "presentation"],
    verifiedAriaAttributes: ["aria-label", "aria-haspopup", "aria-expanded", "aria-disabled"],
  },
  style: { componentName: "megamenu" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/mega-menu/mega-menu.ts",
      "packages/ng/src/mega-menu/mega-menu-style.ts",
    ],
  },
};
