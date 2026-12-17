import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/date-picker/date-picker.ts
 * - React: packages/react/src/date-picker/date-picker.tsx
 * - Vue: packages/vue/src/date-picker/BaseDatePicker.ts, packages/vue/src/date-picker/DatePicker.vue
 *
 * All three frameworks declare `placeholder`, `inputId`, `minDate`, `maxDate`, `disabledDates`, `showIcon`,
 * `showClear`, `dayNames` and `monthNames`. Angular also declares `dateFormat` (default `mm/dd/yy`); React declares
 * `value`, `disabled`, `fluid` and `className`; Vue also declares `disabled` and `appendTo` (default `body`).
 * Selection is reported by `onSelect` (Angular, React) and `select` (Vue); clearing, showing and hiding by `onClear`,
 * `onShow` and `onHide` (Angular, React) and `clear`, `show` and `hide` (Vue). React also calls `onChange` with the
 * new date or null.
 * Accessibility: the input sets `aria-haspopup="dialog"` and `aria-expanded`; the panel sets `role="dialog"`; the
 * day table sets `role="grid"` and cells `role="gridcell"` with `aria-selected` and `aria-disabled`; the month
 * buttons set `aria-label` (`Previous month`, `Next month`).
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DATE_PICKER_METADATA: ComponentMetadata = {
  name: "DatePicker",
  category: "Form",
  description: "A date input with a calendar panel shown in an overlay.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/date-picker/date-picker.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/date-picker/date-picker.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/date-picker/BaseDatePicker.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "dateFormat", type: "string", default: '"mm/dd/yy"', required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "minDate", type: "Date | undefined", required: false },
        { name: "maxDate", type: "Date | undefined", required: false },
        { name: "disabledDates", type: "Date[]", default: "[]", required: false },
        { name: "showIcon", type: "boolean", default: "false", required: false },
        { name: "showClear", type: "boolean", default: "false", required: false },
        { name: "dayNames", type: "string[]", default: "DEFAULT_DAY_NAMES", required: false },
        { name: "monthNames", type: "string[]", default: "DEFAULT_MONTH_NAMES", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "output",
          payloadDescription: "The selected Date.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "output" },
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "value", type: "Date | null", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "minDate", type: "Date | undefined", required: false },
        { name: "maxDate", type: "Date | undefined", required: false },
        { name: "disabledDates", type: "Date[] | undefined", default: "[]", required: false },
        { name: "showIcon", type: "boolean | undefined", default: "false", required: false },
        { name: "showClear", type: "boolean | undefined", default: "false", required: false },
        {
          name: "dayNames",
          type: "string[] | undefined",
          default: "DEFAULT_DAY_NAMES",
          required: false,
        },
        {
          name: "monthNames",
          type: "string[] | undefined",
          default: "DEFAULT_MONTH_NAMES",
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The new Date, or null.",
        },
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "callback-prop",
          payloadDescription: "The selected Date.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "callback-prop" },
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "minDate", type: "Date", default: "null", required: false },
        { name: "maxDate", type: "Date", default: "null", required: false },
        { name: "disabledDates", type: "Array", default: "[]", required: false },
        { name: "showIcon", type: "Boolean", default: "false", required: false },
        { name: "showClear", type: "Boolean", default: "false", required: false },
        { name: "dayNames", type: "Array", required: false },
        { name: "monthNames", type: "Array", required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "select",
          mechanism: "emit",
          payloadDescription: "The selected Date.",
        },
        { semanticId: "clear", frameworkName: "clear", mechanism: "emit" },
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["dialog", "grid", "gridcell", "button"],
    verifiedAriaAttributes: [
      "aria-haspopup",
      "aria-expanded",
      "aria-selected",
      "aria-disabled",
      "aria-label",
      "aria-hidden",
    ],
  },
  style: { componentName: "datepicker" },
};
