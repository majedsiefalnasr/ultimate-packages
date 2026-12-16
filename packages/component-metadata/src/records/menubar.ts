import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/menubar/menubar.ts
 * - React: packages/react/src/menubar/menubar.tsx
 * - Vue: packages/vue/src/menubar/BaseMenubar.ts, packages/vue/src/menubar/Menubar.vue
 *
 * All three frameworks declare `model` (the items) and `ariaLabel`; React also declares `className`. Angular emits
 * `onItemSelect`, React calls the `onItemSelect` callback prop and Vue emits `item-select`, each with
 * { originalEvent, item }. The nested list is a separate sub-component (`menubar-sub.ts`, `MenubarSub.vue`) that
 * is not recorded on its own.
 * Accessibility: the root list sets `role="menubar"` and nested lists `role="menu"`; items set
 * `role="menuitem"`, `aria-haspopup`, `aria-expanded` and `aria-disabled`; separators set `role="separator"`;
 * the nav sets `aria-label`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const MENUBAR_METADATA: ComponentMetadata = {
  name: "Menubar",
  category: "Navigation",
  description: "A horizontal bar of menu items whose entries can open nested submenus",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/menubar/menubar.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/menubar/menubar.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/menubar/BaseMenubar.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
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
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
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
    verifiedRoles: ["menubar", "menu", "menuitem", "separator"],
    verifiedAriaAttributes: ["aria-label", "aria-haspopup", "aria-expanded", "aria-disabled"],
  },
  style: { componentName: "menubar" },
};
