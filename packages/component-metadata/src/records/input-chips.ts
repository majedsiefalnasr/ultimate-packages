import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/input-chips/input-chips.tsx
 * - Vue: packages/vue/src/input-chips/BaseInputChips.ts, packages/vue/src/input-chips/InputChips.vue
 *
 * InputChips exists in React and Vue only. Both declare `max`, `separator`, `addOnBlur`, `allowDuplicate`,
 * `placeholder`, `invalid`, `disabled`, `inputId`, `aria-label` and `aria-labelledby`. React declares `value` and
 * `onChange` (required), `readOnly`, `name` and `className`; Vue declares `modelValue`. Changes are reported by
 * `onChange`, `onAdd` and `onRemove` (React) and `update:modelValue`, `add` and `remove` (Vue); React also calls
 * `onFocus` and `onBlur` and Vue emits `focus` and `blur`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the token list sets `role="listbox"` and `aria-orientation`, tokens `role="option"`, `aria-selected`
 * and `aria-label`, remove buttons `aria-label`, and the input `aria-invalid`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_CHIPS_METADATA: ComponentMetadata = {
  name: "InputChips",
  category: "Form",
  description: "A text input that turns typed entries into removable chips.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-chips/input-chips.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/input-chips/BaseInputChips.ts",
    },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "string[]", required: false },
        { name: "max", type: "number | undefined", required: false },
        { name: "separator", type: "string | undefined", required: false },
        { name: "allowDuplicate", type: "boolean | undefined", default: "true", required: false },
        { name: "addOnBlur", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "aria-label", type: "string | undefined", required: false },
        { name: "aria-labelledby", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The new array of chips.",
        },
        {
          semanticId: "add",
          frameworkName: "onAdd",
          mechanism: "callback-prop",
          payloadDescription: "A UInputChipsAddEvent.",
        },
        {
          semanticId: "remove",
          frameworkName: "onRemove",
          mechanism: "callback-prop",
          payloadDescription: "A UInputChipsRemoveEvent.",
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
      ],
    },
    vue: {
      props: [
        { name: "modelValue", type: "Array", default: "null", required: false },
        { name: "max", type: "Number", default: "null", required: false },
        { name: "separator", type: "String | Object", default: "null", required: false },
        { name: "addOnBlur", type: "Boolean", default: "null", required: false },
        { name: "allowDuplicate", type: "Boolean", default: "true", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "modelValueUpdate",
          frameworkName: "update:modelValue",
          mechanism: "emit",
          payloadDescription: "The new array of chips.",
        },
        {
          semanticId: "add",
          frameworkName: "add",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value }.",
        },
        {
          semanticId: "remove",
          frameworkName: "remove",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value }.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["listbox", "option"],
    verifiedAriaAttributes: [
      "aria-orientation",
      "aria-selected",
      "aria-label",
      "aria-invalid",
      "aria-labelledby",
    ],
  },
  style: { componentName: "inputchips" },
};
