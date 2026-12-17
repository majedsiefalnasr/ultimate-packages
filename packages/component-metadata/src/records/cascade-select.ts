import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/cascade-select/cascade-select.ts
 * - React: packages/react/src/cascade-select/cascade-select.tsx
 * - Vue: packages/vue/src/cascade-select/BaseCascadeSelect.ts, packages/vue/src/cascade-select/CascadeSelect.vue
 *
 * The Vue file `CascadeSelectSublist.vue` is an internal part of the family; its props are not recorded.
 * All three frameworks declare `options`, `optionLabel`, `optionValue`, `optionGroupChildren` (default `items`),
 * `optionDisabled`, `placeholder` and `emptyMessage` (`No results found`). React declares `value`, `disabled` and
 * `className`; Vue also declares `disabled` and `appendTo` (default `body`). Selection is reported by `onChange`
 * (Angular), `onSelect` (React) and `select` (Vue); React also calls `onChange` with the new value, and Vue emits
 * `change`. Angular also has a `onBlurEmit` output. The native `focus` and `blur` events are not recorded for
 * Angular and Vue.
 * Accessibility: the trigger sets `role="combobox"`, `aria-haspopup="tree"`, `aria-expanded` and
 * `aria-disabled`; lists set `role="tree"` and items `role="treeitem"` with `aria-selected` and `aria-expanded`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const CASCADE_SELECT_METADATA: ComponentMetadata = {
  name: "CascadeSelect",
  category: "Form",
  description:
    "A dropdown that picks one value from nested option groups shown as cascading lists.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/cascade-select/cascade-select.ts",
    },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/cascade-select/cascade-select.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/cascade-select/BaseCascadeSelect.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "options", type: "unknown[]", default: "[]", required: false },
        {
          name: "optionLabel",
          type: "string | ((item: unknown) => string) | undefined",
          required: false,
        },
        {
          name: "optionValue",
          type: "string | ((item: unknown) => unknown) | undefined",
          required: false,
        },
        { name: "optionGroupChildren", type: "string", default: '"items"', required: false },
        {
          name: "optionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "emptyMessage", type: "string", default: '"No results found"', required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } for the chosen option.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlurEmit",
          mechanism: "output",
          payloadDescription: "The blur event.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T | null", required: false },
        { name: "options", type: "unknown[]", required: false },
        {
          name: "optionLabel",
          type: "string | ((item: unknown) => string) | undefined",
          required: false,
        },
        {
          name: "optionValue",
          type: "string | ((item: unknown) => unknown) | undefined",
          required: false,
        },
        {
          name: "optionGroupChildren",
          type: "string | undefined",
          default: '"items"',
          required: false,
        },
        {
          name: "optionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        {
          name: "emptyMessage",
          type: "string | undefined",
          default: '"No results found"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The new value, or null.",
        },
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } for the chosen option.",
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: "The React focus event.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "The React blur event.",
        },
      ],
    },
    vue: {
      props: [
        { name: "options", type: "Array", default: "[]", required: false },
        { name: "optionLabel", type: "String | Function", default: "null", required: false },
        { name: "optionValue", type: "String | Function", default: "null", required: false },
        { name: "optionGroupChildren", type: "String", default: '"items"', required: false },
        { name: "optionDisabled", type: "String | Function", default: "null", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "emptyMessage", type: "String", default: '"No results found"', required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        { semanticId: "change", frameworkName: "change", mechanism: "emit" },
        {
          semanticId: "select",
          frameworkName: "select",
          mechanism: "emit",
          payloadDescription: "{ value } for the chosen option.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["combobox", "tree", "treeitem", "button"],
    verifiedAriaAttributes: [
      "aria-haspopup",
      "aria-expanded",
      "aria-disabled",
      "aria-selected",
      "aria-hidden",
    ],
  },
  style: { componentName: "cascadeselect" },
};
