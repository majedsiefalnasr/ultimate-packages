import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/input-switch/input-switch.tsx
 *
 * InputSwitch exists only in React, and is a variant of ToggleSwitch (see the ToggleSwitch record). It declares
 * `checked`, `trueValue` (default `true`), `falseValue` (`false`), `disabled`, `invalid`, `name`, `inputId`,
 * `inputRef` and `autoFocus`, accepts the other attributes of a `div` and calls `onChange`, `onFocus` and `onBlur`.
 * `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the input sets `role="switch"`, `aria-checked` and `aria-invalid`; `aria-*` props are placed on
 * the input.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_SWITCH_METADATA: ComponentMetadata = {
  name: "InputSwitch",
  category: "Form",
  description: "A toggle switch for a true or false choice, backed by a checkbox input.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-switch/input-switch.tsx",
    },
  },
  api: {
    react: {
      props: [
        { name: "checked", type: "unknown", required: false },
        { name: "trueValue", type: "unknown", default: "true", required: false },
        { name: "falseValue", type: "unknown", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
        { name: "autoFocus", type: "boolean | undefined", default: "false", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UInputSwitchChangeEvent.",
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
  },
  accessibility: {
    verifiedRoles: ["switch"],
    verifiedAriaAttributes: ["aria-checked", "aria-invalid"],
  },
  style: { componentName: "toggleswitch" },
};
