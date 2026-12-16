import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/select/select.ts
 * - React: packages/react/src/select/select.tsx
 * - Vue: packages/vue/src/select/BaseSelect.ts, packages/vue/src/select/Select.vue
 *
 * All three frameworks declare `options`, `optionLabel`, `optionValue`, `optionDisabled`, `placeholder`, `filter`,
 * `filterPlaceholder`, `showClear`, `inputId`, `emptyMessage` (`No results found`) and an aria label. Angular and Vue
 * also declare `ariaFilterLabel`; React declares `value`, `disabled`, `fluid` and `className`; Vue also declares
 * `disabled` and `appendTo` (default `body`). Selection is reported by the Angular output `onChange`, the React
 * callback `onSelect` and the Vue emit `select`; React also calls `onChange` with the new value, and Vue emits
 * `change`. Clearing is `onClear` in Angular and React and `clear` in Vue. Angular also has a `onBlurEmit` output.
 * The native `focus` and `blur` events are not recorded for Angular and Vue.
 * Accessibility: the trigger sets `role="combobox"`, `aria-haspopup`, `aria-expanded`, `aria-disabled`,
 * `aria-label` and `aria-activedescendant` (Angular also sets `aria-controls`); the list sets `role="listbox"` and
 * options set `role="option"`, `aria-selected` and `aria-disabled`; the filter input sets `role="searchbox"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SELECT_METADATA: ComponentMetadata = {
  name: "Select",
  category: "Form",
  description: "A single-choice dropdown that picks one option from a list shown in an overlay.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/select/select.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/select/select.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/select/BaseSelect.ts" },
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
        { name: "ariaFilterLabel", type: "string | undefined", required: false },
        { name: "showClear", type: "boolean", default: "false", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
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
        { semanticId: "clear", frameworkName: "onClear", mechanism: "output" },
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
        {
          name: "emptyMessage",
          type: "string | undefined",
          default: '"No results found"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "aria-label", type: "string | undefined", required: false },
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
        { name: "ariaFilterLabel", type: "String", default: "null", required: false },
        { name: "showClear", type: "Boolean", default: "false", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "emptyMessage", type: "String", default: '"No results found"', required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        { semanticId: "change", frameworkName: "change", mechanism: "emit" },
        {
          semanticId: "select",
          frameworkName: "select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } for the chosen option.",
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
      "aria-activedescendant",
      "aria-controls",
      "aria-selected",
      "aria-hidden",
    ],
  },
  style: { componentName: "select" },
};
