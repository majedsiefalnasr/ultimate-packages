import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/radio-button/radio-button.ts
 * - React: packages/react/src/radio-button/radio-button.tsx
 * - Vue: packages/vue/src/radio-button/BaseRadioButton.ts, packages/vue/src/radio-button/RadioButton.vue
 *
 * All three frameworks declare `value`, `name`, `invalid`, `required`, `inputId` and the aria label props.
 * Angular and Vue also declare `binary`; React declares `checked`, `readOnly`, `disabled`, `variant`, `id`,
 * `inputRef`, `autoFocus` and `className`. React calls the `onChange`, `onFocus` and `onBlur` callback props;
 * Vue emits `change` (`RadioButton.vue`); Angular's `onClick`, `onFocus` and `onBlur` outputs are native
 * passthrough names and are not recorded.
 * Accessibility: the input sets `aria-invalid` in all three sources, and `aria-labelledby` and `aria-label` in
 * Angular and Vue.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const RADIO_BUTTON_METADATA: ComponentMetadata = {
  name: "RadioButton",
  category: "Form",
  description: "A single radio input that selects one value within a named group.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/radio-button/radio-button.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/radio-button/radio-button.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/radio-button/BaseRadioButton.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "unknown", required: false },
        { name: "binary", type: "boolean", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "required", type: "boolean", default: "false", required: false },
        { name: "tabindex", type: "number | undefined", required: false },
        { name: "inputClass", type: "string | undefined", required: false },
        { name: "inputStyle", type: "Record<string, string> | null | undefined", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "checked", type: "boolean", required: false },
        { name: "value", type: "unknown", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "required", type: "boolean | undefined", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "variant", type: '"outlined" | "filled" | undefined', required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "id", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
        { name: "tabIndex", type: "number | undefined", required: false },
        { name: "autoFocus", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A URadioButtonChangeEvent.",
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: "The React.FocusEvent of the input.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "The React.FocusEvent of the input.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "any", default: "null", required: false },
        { name: "binary", type: "Boolean", default: "false", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "tabindex", type: "Number", default: "null", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "inputClass", type: "String | Object", default: "null", required: false },
        { name: "inputStyle", type: "Object", default: "null", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "required", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "The native event.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-invalid", "aria-labelledby", "aria-label"],
  },
  style: { componentName: "radiobutton" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/radio-button/radio-button.ts",
      "packages/ng/src/radio-button/radio-button-style.ts",
    ],
  },
};
