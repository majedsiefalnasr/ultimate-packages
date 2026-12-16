import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/autocomplete/autocomplete.ts
 * - React: packages/react/src/autocomplete/autocomplete.tsx
 * - Vue: packages/vue/src/autocomplete/BaseAutoComplete.ts, packages/vue/src/autocomplete/AutoComplete.vue
 *
 * The consumer owns the search: the component reports the query and the consumer passes back `suggestions`.
 * All three frameworks declare `suggestions`, `optionLabel`, `minLength` (default 1), `delay` (300), `placeholder`,
 * `loading`, `emptyMessage` (`No results found`) and `showEmptyMessage` (true). Angular and Vue also declare
 * `ariaLabel` and `inputId`; React declares `value`, `disabled`, `fluid`, `className`, `inputId` and `aria-label`;
 * Vue also declares `disabled` and `appendTo` (default `body`). Query reporting is the Angular output
 * `completeMethod`, the React prop `completeMethod` (read by `drift:check` as a prop, not an event) and the Vue
 * emit `complete`. Selection is `onSelect` in Angular and React and `option-select` in Vue; clearing is `onClear`
 * (Angular, React) and `clear` (Vue); React calls `onChange`, `onFocus` and `onBlur`, and Vue emits `change`. The
 * native `focus` and `blur` events are not recorded for Angular and Vue.
 * Accessibility: the input sets `role="combobox"`, `aria-autocomplete`, `aria-expanded`, `aria-activedescendant`
 * and `aria-label`; the list sets `role="listbox"` and options `role="option"` with `aria-selected`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const AUTO_COMPLETE_METADATA: ComponentMetadata = {
  name: "AutoComplete",
  category: "Form",
  description: "A text input that suggests matching options from a list supplied by the consumer.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/autocomplete/autocomplete.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/autocomplete/autocomplete.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/autocomplete/BaseAutoComplete.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "suggestions", type: "unknown[]", default: "[]", required: false },
        {
          name: "optionLabel",
          type: "string | ((item: unknown) => string) | undefined",
          required: false,
        },
        { name: "minLength", type: "number", default: "1", required: false },
        { name: "delay", type: "number", default: "300", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "loading", type: "boolean", default: "false", required: false },
        { name: "emptyMessage", type: "string", default: '"No results found"', required: false },
        { name: "showEmptyMessage", type: "boolean", default: "true", required: false },
      ],
      events: [
        {
          semanticId: "complete",
          frameworkName: "completeMethod",
          mechanism: "output",
          payloadDescription: "{ originalEvent, query } to search for.",
        },
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } for the chosen option.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T | null", required: false },
        { name: "suggestions", type: "T[] | undefined", default: "[]", required: false },
        {
          name: "optionLabel",
          type: "string | ((item: T) => string) | undefined",
          required: false,
        },
        { name: "minLength", type: "number | undefined", default: "1", required: false },
        { name: "delay", type: "number | undefined", default: "300", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "loading", type: "boolean | undefined", default: "false", required: false },
        {
          name: "emptyMessage",
          type: "string | undefined",
          default: '"No results found"',
          required: false,
        },
        { name: "showEmptyMessage", type: "boolean | undefined", default: "true", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "aria-label", type: "string | undefined", required: false },
        {
          name: "completeMethod",
          type: "((event: UAutoCompleteCompleteEvent) => void) | undefined",
          required: false,
        },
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
          payloadDescription: "The React focus event of the input.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "The React blur event of the input.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "suggestions", type: "Array", default: "[]", required: false },
        { name: "optionLabel", type: "String | Function", default: "null", required: false },
        { name: "minLength", type: "Number", default: "1", required: false },
        { name: "delay", type: "Number", default: "300", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "loading", type: "Boolean", default: "false", required: false },
        { name: "emptyMessage", type: "String", default: '"No results found"', required: false },
        { name: "showEmptyMessage", type: "Boolean", default: "true", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        { semanticId: "change", frameworkName: "change", mechanism: "emit" },
        {
          semanticId: "complete",
          frameworkName: "complete",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, query } to search for.",
        },
        {
          semanticId: "select",
          frameworkName: "option-select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } for the chosen option.",
        },
        { semanticId: "clear", frameworkName: "clear", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["combobox", "listbox", "option"],
    verifiedAriaAttributes: [
      "aria-autocomplete",
      "aria-expanded",
      "aria-activedescendant",
      "aria-label",
      "aria-selected",
    ],
  },
  style: { componentName: "autocomplete" },
};
