import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/breadcrumb/breadcrumb.ts
 * - React: packages/react/src/breadcrumb/breadcrumb.tsx
 * - Vue: packages/vue/src/breadcrumb/BaseBreadcrumb.ts, packages/vue/src/breadcrumb/Breadcrumb.vue
 *
 * All three frameworks declare `model` (the items), `home` and `homeAriaLabel`; React also declares
 * `className`, `separatorIcon`, `unstyled`, `pt` and `ptOptions`. Angular emits the `onItemClick` output, React calls the `onItemClick` callback prop, and
 * Vue emits `item-select` (`Breadcrumb.vue`), each with the originating event and the item.
 * Accessibility: separators set `role="separator"`; the home link sets `aria-label` from `homeAriaLabel`;
 * items set `aria-disabled` when disabled; the last item sets `aria-current="page"`. All three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const BREADCRUMB_METADATA: ComponentMetadata = {
  name: "Breadcrumb",
  category: "Navigation",
  description: "A trail of links that shows where the current page sits in a hierarchy.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/breadcrumb/breadcrumb.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/breadcrumb/breadcrumb.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/breadcrumb/BaseBreadcrumb.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        { name: "home", type: "UMenuItem | undefined", required: false },
        { name: "homeAriaLabel", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "onItemClick",
          mechanism: "output",
          payloadDescription: "{ originalEvent, item } with the MouseEvent and the item.",
        },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
        { name: "home", type: "UMenuItem | undefined", required: false },
        { name: "homeAriaLabel", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "separatorIcon", type: "React.ReactNode | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "onItemClick",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, item } with the React.SyntheticEvent and the item.",
        },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "home", type: "Object", default: "null", required: false },
        { name: "homeAriaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "itemSelect",
          frameworkName: "item-select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, item } with the native event and the item.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["separator"],
    verifiedAriaAttributes: ["aria-label", "aria-disabled", "aria-current"],
  },
  style: { componentName: "breadcrumb" },
};
