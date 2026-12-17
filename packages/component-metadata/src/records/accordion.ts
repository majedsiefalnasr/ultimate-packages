import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/accordion/accordion.ts
 * - React: packages/react/src/accordion/accordion.tsx
 * - Vue: packages/vue/src/accordion/BaseAccordion.ts, packages/vue/src/accordion/Accordion.vue
 *
 * All three frameworks declare `value` and `multiple` (default false). Angular and React declare `panels`;
 * React also declares `defaultValue` and `className`; Vue also declares `selectOnFocus` (default false) and takes
 * its panels as slots. Angular emits `valueChange`, `onOpen` and `onClose`; React calls `onValueChange`,
 * `onTabOpen` and `onTabClose`; Vue emits `update:value`, `tab-open` and `tab-close`.
 * Accessibility: the header sets `role="button"`, `aria-expanded` and `aria-disabled`, and the content sets
 * `role="region"`, in the Angular and React sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ACCORDION_METADATA: ComponentMetadata = {
  name: "Accordion",
  category: "Container",
  description: "A stack of collapsible panels where one or several can be open at a time.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/accordion/accordion.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/accordion/accordion.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/accordion/BaseAccordion.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "panels", type: "UAccordionPanel[]", default: "[]", required: false },
        { name: "multiple", type: "boolean", default: "false", required: false },
        {
          name: "value",
          type: "string | number | (string | number)[] | undefined",
          required: false,
        },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "valueChange",
          mechanism: "output",
          payloadDescription: "The new active value(s).",
        },
        {
          semanticId: "open",
          frameworkName: "onOpen",
          mechanism: "output",
          payloadDescription: "A UAccordionTabEvent.",
        },
        {
          semanticId: "close",
          frameworkName: "onClose",
          mechanism: "output",
          payloadDescription: "A UAccordionTabEvent.",
        },
      ],
    },
    react: {
      props: [
        { name: "panels", type: "UAccordionPanel[]", required: false },
        { name: "multiple", type: "boolean | undefined", default: "false", required: false },
        {
          name: "value",
          type: "string | number | (string | number)[] | undefined",
          required: false,
        },
        {
          name: "defaultValue",
          type: "string | number | (string | number)[] | undefined",
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "onValueChange",
          mechanism: "callback-prop",
          payloadDescription: "The new active value(s).",
        },
        {
          semanticId: "open",
          frameworkName: "onTabOpen",
          mechanism: "callback-prop",
          payloadDescription: "A UAccordionTabEvent.",
        },
        {
          semanticId: "close",
          frameworkName: "onTabClose",
          mechanism: "callback-prop",
          payloadDescription: "A UAccordionTabEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "String | Number | Array", required: false },
        { name: "multiple", type: "Boolean", default: "false", required: false },
        { name: "selectOnFocus", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "update:value",
          mechanism: "emit",
          payloadDescription: "The new active value(s).",
        },
        {
          semanticId: "open",
          frameworkName: "tab-open",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, index }.",
        },
        {
          semanticId: "close",
          frameworkName: "tab-close",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, index }.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["button", "region"],
    verifiedAriaAttributes: ["aria-expanded", "aria-disabled"],
  },
  style: { componentName: "accordion" },
};
