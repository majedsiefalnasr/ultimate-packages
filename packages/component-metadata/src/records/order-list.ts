import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/order-list/order-list.ts
 * - React: packages/react/src/order-list/order-list.tsx
 * - Vue: packages/vue/src/order-list/BaseOrderList.ts, packages/vue/src/order-list/OrderList.vue
 *
 * All three frameworks declare `dataKey`, `breakpoint` (default `960px`) and `dragdrop` (Vue: `responsive`, default
 * true). Angular and Vue declare `metaKeySelection`, `scrollHeight` (`14rem`), `disabled`, `tabindex` (0),
 * `ariaLabel` (`Order list`) and the move button props (`buttonProps`, `moveUpButtonProps`, `moveTopButtonProps`,
 * `moveDownButtonProps`, `moveBottomButtonProps`). Angular also declares `value`, `filterBy`, `filterMatchMode`,
 * `filterLocale` and `stripedRows`; React declares `value`, `autoOptionFocus` (true), `focusOnHover`,
 * `tabIndex`, `listStyle`, `itemTemplate`, `filter`, `filterBy`, `filterMatchMode`, `filterLocale` and `className`;
 * Vue declares `modelValue`, `autoOptionFocus`, `focusOnHover`, `striped` and `ariaLabelledby`. The new order is
 * reported by the Angular output `valueChange`, the React callback `onChange` and the Vue emit `update:modelValue`.
 * Accessibility: the filter input sets `role="searchbox"`; the list sets `role="listbox"`,
 * `aria-multiselectable` and an aria label; items set `role="option"` and `aria-selected`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ORDER_LIST_METADATA: ComponentMetadata = {
  name: "OrderList",
  category: "Data",
  description: "A list whose items the user reorders with move buttons, keyboard or drag and drop.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/order-list/order-list.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/order-list/order-list.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/order-list/BaseOrderList.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "unknown[]", default: "[]", required: false },
        { name: "dataKey", type: "string", default: '""', required: false },
        { name: "filterBy", type: "string", default: '""', required: false },
        { name: "filterMatchMode", type: "MatchMode", default: '"contains"', required: false },
        { name: "filterLocale", type: "string | undefined", required: false },
        { name: "dragdrop", type: "boolean", default: "false", required: false },
        { name: "metaKeySelection", type: "boolean", default: "false", required: false },
        { name: "breakpoint", type: "string", default: '"960px"', required: false },
        { name: "scrollHeight", type: "string", default: '"14rem"', required: false },
        { name: "stripedRows", type: "boolean", default: "false", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "tabindex", type: "number", default: "0", required: false },
        { name: "ariaLabel", type: "string", default: '"Order list"', required: false },
        { name: "buttonProps", type: "UOrderListButtonProps", default: "{}", required: false },
        {
          name: "moveUpButtonProps",
          type: "UOrderListButtonProps",
          default: "{}",
          required: false,
        },
        {
          name: "moveTopButtonProps",
          type: "UOrderListButtonProps",
          default: "{}",
          required: false,
        },
        {
          name: "moveDownButtonProps",
          type: "UOrderListButtonProps",
          default: "{}",
          required: false,
        },
        {
          name: "moveBottomButtonProps",
          type: "UOrderListButtonProps",
          default: "{}",
          required: false,
        },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "valueChange",
          mechanism: "output",
          payloadDescription: "The reordered array.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T[]", required: false },
        { name: "autoOptionFocus", type: "boolean | undefined", default: "true", required: false },
        { name: "focusOnHover", type: "boolean | undefined", default: "false", required: false },
        { name: "tabIndex", type: "number | undefined", default: "0", required: false },
        { name: "listStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "itemTemplate", type: "(item: T) => React.ReactNode", required: false },
        { name: "dataKey", type: "string | undefined", required: false },
        { name: "filter", type: "boolean | undefined", default: "false", required: false },
        { name: "filterBy", type: "string | undefined", required: false },
        {
          name: "filterMatchMode",
          type: "MatchMode | undefined",
          default: '"contains"',
          required: false,
        },
        { name: "filterLocale", type: "string | undefined", required: false },
        { name: "dragdrop", type: "boolean | undefined", default: "false", required: false },
        { name: "breakpoint", type: "string | undefined", default: '"960px"', required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The reordered array.",
        },
      ],
    },
    vue: {
      props: [
        { name: "modelValue", type: "Array", default: "[]", required: false },
        { name: "dataKey", type: "String", default: "null", required: false },
        { name: "metaKeySelection", type: "Boolean", default: "false", required: false },
        { name: "autoOptionFocus", type: "Boolean", default: "true", required: false },
        { name: "focusOnHover", type: "Boolean", default: "false", required: false },
        { name: "responsive", type: "Boolean", default: "true", required: false },
        { name: "breakpoint", type: "String", default: '"960px"', required: false },
        { name: "striped", type: "Boolean", default: "false", required: false },
        { name: "scrollHeight", type: "String", default: '"14rem"', required: false },
        { name: "tabindex", type: "Number", default: "0", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "ariaLabel", type: "String", default: '"Order list"', required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "buttonProps", type: "Object", default: "{}", required: false },
        { name: "moveUpButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveTopButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveDownButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveBottomButtonProps", type: "Object", default: "{}", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "update:modelValue",
          mechanism: "emit",
          payloadDescription: "The reordered array.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["listbox", "option", "searchbox"],
    verifiedAriaAttributes: [
      "aria-multiselectable",
      "aria-label",
      "aria-labelledby",
      "aria-selected",
      "aria-disabled",
    ],
  },
  style: { componentName: "orderlist" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/order-list/order-list.ts",
      "packages/ng/src/order-list/order-list-style.ts",
    ],
  },
};
