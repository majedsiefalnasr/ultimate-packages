import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/multi-select/multi-select.ts
 * - React: packages/react/src/multi-select/multi-select.tsx
 * - Vue: packages/vue/src/multi-select/BaseMultiSelect.ts, packages/vue/src/multi-select/MultiSelect.vue
 *
 * All three frameworks declare `options`, `optionLabel`, `optionValue`, `optionDisabled`, `placeholder`, `filter`,
 * `filterPlaceholder`, `showClear`, `showToggleAll` (true), `maxSelectedLabels` (3), `selectedItemsLabel`
 * (`{0} items selected`) and `emptyMessage`. Angular also declares `ariaLabel` and `inputId`; React declares
 * `value`, `disabled`, `fluid` and `className`; Vue also declares `disabled` and `appendTo` (default `body`).
 * Changes are reported by `onChange` (Angular), `onSelectionChange` (React) and `change` (Vue). Vue also emits
 * `select-all-change`. Clearing is `onClear` in Angular and React and `clear` in Vue. React also calls `onChange`
 * with the new array. Angular also has a `onBlurEmit` output. The native `focus` and `blur` events are not
 * recorded for Angular and Vue.
 * Accessibility: the trigger sets `role="combobox"`, `aria-haspopup`, `aria-expanded` and `aria-disabled`; the
 * select-all checkbox sets `aria-label="Select All"`; the list sets `role="listbox"` and
 * `aria-multiselectable`; options set `role="option"`, `aria-selected` and `aria-disabled`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const MULTI_SELECT_METADATA: ComponentMetadata = {
  name: "MultiSelect",
  category: "Form",
  description:
    "A dropdown that picks several options from a list shown in an overlay, with an optional select-all toggle.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/multi-select/multi-select.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/multi-select/multi-select.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/multi-select/BaseMultiSelect.ts",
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
        {
          name: "optionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "filter", type: "boolean", default: "false", required: false },
        { name: "filterPlaceholder", type: "string | undefined", required: false },
        { name: "showClear", type: "boolean", default: "false", required: false },
        { name: "showToggleAll", type: "boolean", default: "true", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "emptyMessage", type: "string", default: '"No results found"', required: false },
        { name: "maxSelectedLabels", type: "number", default: "3", required: false },
        {
          name: "selectedItemsLabel",
          type: "string",
          default: '"{0} items selected"',
          required: false,
        },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } with the new array.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlurEmit",
          mechanism: "output",
          payloadDescription: "The blur event.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T[]", required: false },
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
          name: "optionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "filter", type: "boolean | undefined", default: "false", required: false },
        { name: "filterPlaceholder", type: "string | undefined", required: false },
        { name: "showClear", type: "boolean | undefined", default: "false", required: false },
        { name: "showToggleAll", type: "boolean | undefined", default: "true", required: false },
        { name: "maxSelectedLabels", type: "number | undefined", default: "3", required: false },
        {
          name: "selectedItemsLabel",
          type: "string | undefined",
          default: '"{0} items selected"',
          required: false,
        },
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
          payloadDescription: "The new array.",
        },
        {
          semanticId: "selectionChange",
          frameworkName: "onSelectionChange",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } with the new array.",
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
        { semanticId: "clear", frameworkName: "onClear", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "options", type: "Array", default: "[]", required: false },
        { name: "optionLabel", type: "String | Function", default: "null", required: false },
        { name: "optionValue", type: "String | Function", default: "null", required: false },
        { name: "optionDisabled", type: "String | Function", default: "null", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "filter", type: "Boolean", default: "false", required: false },
        { name: "filterPlaceholder", type: "String", default: "null", required: false },
        { name: "showClear", type: "Boolean", default: "false", required: false },
        { name: "showToggleAll", type: "Boolean", default: "true", required: false },
        { name: "maxSelectedLabels", type: "Number", default: "3", required: false },
        {
          name: "selectedItemsLabel",
          type: "String",
          default: '"{0} items selected"',
          required: false,
        },
        { name: "emptyMessage", type: "String", default: '"No results found"', required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with the new array.",
        },
        {
          semanticId: "selectAllChange",
          frameworkName: "select-all-change",
          mechanism: "emit",
          payloadDescription: "{ value } with the new array.",
        },
        { semanticId: "clear", frameworkName: "clear", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["combobox", "listbox", "option", "searchbox", "button"],
    verifiedAriaAttributes: [
      "aria-haspopup",
      "aria-expanded",
      "aria-disabled",
      "aria-label",
      "aria-multiselectable",
      "aria-selected",
      "aria-hidden",
    ],
  },
  style: { componentName: "multiselect" },
};
