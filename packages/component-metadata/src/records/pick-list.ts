import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/pick-list/pick-list.ts
 * - React: packages/react/src/pick-list/pick-list.tsx
 * - Vue: packages/vue/src/pick-list/BasePickList.ts, packages/vue/src/pick-list/PickList.vue
 *
 * All three frameworks declare `dataKey`, `metaKeySelection`, `breakpoint` (default `960px`), `dragdrop`
 * (Vue: `responsive`), `showSourceControls` and `showTargetControls` (both true). Angular and React declare
 * `source`, `target`, `filterBy`, `filterMatchMode`, `filterLocale`, `showSourceFilter` and `showTargetFilter`
 * (true), `sourceHeader` (`Source`), `targetHeader` (`Target`), `sourceStyle` and `targetStyle`; Angular also
 * declares `disabled`, `sourceOptionDisabled`, `targetOptionDisabled`, `sourceTrackBy` and `targetTrackBy`; React
 * declares `itemTemplate`, `filter` and `className`; Vue declares `modelValue` (a pair of arrays),
 * `autoOptionFocus`, `focusOnHover`, `striped`, `scrollHeight` (`14rem`), `tabindex`, `disabled`, `ariaLabel`
 * (`Pick list`), `ariaLabelledby` and the move button props. Changes are reported by `sourceChange` and
 * `targetChange` (Angular outputs), `onSourceChange` and `onTargetChange` (React callbacks) and `update:modelValue`
 * (Vue emit).
 * Accessibility: filter inputs set `role="searchbox"`; each list sets `role="listbox"`, `aria-multiselectable`
 * and an aria label; items set `role="option"` and `aria-selected`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const PICK_LIST_METADATA: ComponentMetadata = {
  name: "PickList",
  category: "Data",
  description:
    "Two lists, source and target, between which the user moves items with buttons, keyboard or drag and drop.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/pick-list/pick-list.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/pick-list/pick-list.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/pick-list/BasePickList.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "source", type: "unknown[]", default: "[]", required: false },
        { name: "target", type: "unknown[]", default: "[]", required: false },
        { name: "dataKey", type: "string", default: '""', required: false },
        { name: "dragdrop", type: "boolean", default: "false", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "metaKeySelection", type: "boolean", default: "false", required: false },
        { name: "filterBy", type: "string", default: '""', required: false },
        { name: "filterMatchMode", type: "MatchMode", default: '"contains"', required: false },
        { name: "filterLocale", type: "string | undefined", required: false },
        { name: "showSourceFilter", type: "boolean", default: "true", required: false },
        { name: "showTargetFilter", type: "boolean", default: "true", required: false },
        { name: "showSourceControls", type: "boolean", default: "true", required: false },
        { name: "showTargetControls", type: "boolean", default: "true", required: false },
        { name: "sourceHeader", type: "string", default: '"Source"', required: false },
        { name: "targetHeader", type: "string", default: '"Target"', required: false },
        {
          name: "sourceOptionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        {
          name: "targetOptionDisabled",
          type: "string | ((item: unknown) => boolean) | undefined",
          required: false,
        },
        {
          name: "sourceStyle",
          type: "Record<string, string | number>",
          default: "{}",
          required: false,
        },
        {
          name: "targetStyle",
          type: "Record<string, string | number>",
          default: "{}",
          required: false,
        },
        {
          name: "sourceTrackBy",
          type: "(index: number, item: unknown) => unknown",
          required: false,
        },
        {
          name: "targetTrackBy",
          type: "(index: number, item: unknown) => unknown",
          required: false,
        },
        { name: "breakpoint", type: "string", default: '"960px"', required: false },
      ],
      events: [
        {
          semanticId: "sourceChange",
          frameworkName: "sourceChange",
          mechanism: "output",
          payloadDescription: "The new source array.",
        },
        {
          semanticId: "targetChange",
          frameworkName: "targetChange",
          mechanism: "output",
          payloadDescription: "The new target array.",
        },
      ],
    },
    react: {
      props: [
        { name: "source", type: "T[]", required: false },
        { name: "target", type: "T[]", required: false },
        { name: "itemTemplate", type: "(item: T) => React.ReactNode", required: false },
        { name: "showSourceFilter", type: "boolean | undefined", default: "true", required: false },
        { name: "showTargetFilter", type: "boolean | undefined", default: "true", required: false },
        {
          name: "showSourceControls",
          type: "boolean | undefined",
          default: "true",
          required: false,
        },
        {
          name: "showTargetControls",
          type: "boolean | undefined",
          default: "true",
          required: false,
        },
        { name: "sourceHeader", type: "React.ReactNode", default: '"Source"', required: false },
        { name: "targetHeader", type: "React.ReactNode", default: '"Target"', required: false },
        { name: "sourceStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "targetStyle", type: "React.CSSProperties | undefined", required: false },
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
        {
          name: "metaKeySelection",
          type: "boolean | undefined",
          default: "false",
          required: false,
        },
        { name: "breakpoint", type: "string | undefined", default: '"960px"', required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "sourceChange",
          frameworkName: "onSourceChange",
          mechanism: "callback-prop",
          payloadDescription: "The new source array.",
        },
        {
          semanticId: "targetChange",
          frameworkName: "onTargetChange",
          mechanism: "callback-prop",
          payloadDescription: "The new target array.",
        },
      ],
    },
    vue: {
      props: [
        { name: "modelValue", type: "Array", default: "[[], []]", required: false },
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
        { name: "ariaLabel", type: "String", default: '"Pick list"', required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "showSourceControls", type: "Boolean", default: "true", required: false },
        { name: "showTargetControls", type: "Boolean", default: "true", required: false },
        { name: "buttonProps", type: "Object", default: "{}", required: false },
        { name: "moveUpButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveTopButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveDownButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveBottomButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveToTargetButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveAllToTargetButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveToSourceButtonProps", type: "Object", default: "{}", required: false },
        { name: "moveAllToSourceButtonProps", type: "Object", default: "{}", required: false },
      ],
      events: [
        {
          semanticId: "modelValueChange",
          frameworkName: "update:modelValue",
          mechanism: "emit",
          payloadDescription: "A [source, target] pair of arrays.",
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
  style: { componentName: "picklist" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/pick-list/pick-list.ts",
      "packages/ng/src/pick-list/pick-list-style.ts",
    ],
  },
};
