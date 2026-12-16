import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/select-button/select-button.ts
 * - React: packages/react/src/select-button/select-button.tsx
 * - Vue: packages/vue/src/select-button/BaseSelectButton.ts, packages/vue/src/select-button/SelectButton.vue
 *
 * All three frameworks declare `options`, `optionLabel`, `optionValue`, `optionDisabled`, `multiple`
 * (default false) and `allowEmpty` (true) and an aria-labelledby prop. React also declares `value`, `disabled`
 * and `className`; Vue declares `disabled`. Angular emits the `onChange` output, React calls the `onChange`
 * callback prop, and Vue emits `change` (`SelectButton.vue`), each with { originalEvent, value }.
 * Accessibility: the root sets `role="group"` and `aria-labelledby` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SELECT_BUTTON_METADATA: ComponentMetadata = {
  name: "SelectButton",
  category: "Form",
  description: "A group of toggle buttons that selects one option, or several.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/select-button/select-button.ts",
    },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/select-button/select-button.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/select-button/BaseSelectButton.ts",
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
        { name: "multiple", type: "boolean", default: "false", required: false },
        { name: "allowEmpty", type: "boolean", default: "true", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } with the new selection.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T", required: false },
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
        { name: "allowEmpty", type: "boolean | undefined", default: "true", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "aria-labelledby", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A USelectButtonChangeEvent.",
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
        { name: "allowEmpty", type: "Boolean", default: "true", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with the new selection.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["group"],
    verifiedAriaAttributes: ["aria-labelledby"],
  },
  style: { componentName: "selectbutton" },
};
