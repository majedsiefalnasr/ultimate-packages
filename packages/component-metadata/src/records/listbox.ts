import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/listbox/listbox.ts
 * - React: packages/react/src/listbox/listbox.tsx
 * - Vue: packages/vue/src/listbox/BaseListbox.ts, packages/vue/src/listbox/Listbox.vue
 *
 * Listbox is not overlay-based: it renders an always-visible `role="listbox"` list.
 * All three frameworks declare `options`, `optionLabel`, `optionValue`, `optionDisabled`, `multiple`, `filter`,
 * `filterPlaceholder`, an aria label and `emptyMessage` (`No results found`). Angular also declares `trackBy`;
 * React declares `value`, `disabled` and `className`; Vue also declares `disabled`. Changes are reported by
 * `onChange` (Angular), `onSelectionChange` (React) and `change` (Vue). React also calls `onChange` with the new
 * value. Angular also has a `onBlurEmit` output. The native `focus` and `blur` events are not recorded for
 * Angular and Vue.
 * Accessibility: the list sets `role="listbox"`, `aria-multiselectable` and `aria-label`; options set
 * `role="option"`, `aria-selected` and `aria-disabled`; the filter input sets `role="searchbox"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const LISTBOX_METADATA: ComponentMetadata = {
  name: "Listbox",
  category: "Form",
  description:
    "An always-visible list that selects one or several options, with an optional filter.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/listbox/listbox.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/listbox/listbox.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/listbox/BaseListbox.ts" },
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
          name: "trackBy",
          type: "((index: number, option: unknown) => unknown) | undefined",
          required: false,
        },
        {
          name: "optionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        { name: "multiple", type: "boolean", default: "false", required: false },
        { name: "filter", type: "boolean", default: "false", required: false },
        { name: "filterPlaceholder", type: "string | undefined", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "emptyMessage", type: "string", default: '"No results found"', required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } with the new value.",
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
        { name: "value", type: "T | T[] | null", required: false },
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
        { name: "multiple", type: "boolean | undefined", default: "false", required: false },
        { name: "filter", type: "boolean | undefined", default: "false", required: false },
        { name: "filterPlaceholder", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        {
          name: "emptyMessage",
          type: "string | undefined",
          default: '"No results found"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
        { name: "aria-label", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The new value.",
        },
        {
          semanticId: "selectionChange",
          frameworkName: "onSelectionChange",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } with the new value.",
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
        { name: "optionDisabled", type: "String | Function", default: "null", required: false },
        { name: "multiple", type: "Boolean", default: "false", required: false },
        { name: "filter", type: "Boolean", default: "false", required: false },
        { name: "filterPlaceholder", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "emptyMessage", type: "String", default: '"No results found"', required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with the new value.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["listbox", "option", "searchbox"],
    verifiedAriaAttributes: [
      "aria-multiselectable",
      "aria-label",
      "aria-selected",
      "aria-disabled",
    ],
  },
  style: { componentName: "listbox" },
};
