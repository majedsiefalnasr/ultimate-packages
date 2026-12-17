import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/multi-state-checkbox/multi-state-checkbox.tsx
 *
 * MultiStateCheckbox exists only in React. It declares `value`, `options`, `optionValue`, `optionLabel`,
 * `optionIcon`, `empty` (default true), `disabled`, `readOnly`, `invalid` (each default false), `variant`,
 * `name`, `autoFocus` and `nullLabel` (default `Not Selected`), and calls `onChange`, `onFocus` and `onBlur`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the box sets `role="checkbox"`, `aria-checked`, `aria-label`, `aria-invalid`, `aria-disabled`
 * and `aria-readonly`, and a live region sets `aria-live`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const MULTI_STATE_CHECKBOX_METADATA: ComponentMetadata = {
  name: "MultiStateCheckbox",
  category: "Form",
  description: "A checkbox that cycles through a list of options instead of two states.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/multi-state-checkbox/multi-state-checkbox.tsx",
    },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "V | null", required: false },
        { name: "options", type: "T[]", required: false },
        { name: "optionValue", type: "string | undefined", required: false },
        { name: "optionLabel", type: "string | undefined", required: false },
        {
          name: "optionIcon",
          type: "((option: T) => React.ReactNode) | undefined",
          required: false,
        },
        { name: "empty", type: "boolean | undefined", default: "true", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "autoFocus", type: "boolean | undefined", default: "false", required: false },
        {
          name: "nullLabel",
          type: "string | undefined",
          default: '"Not Selected"',
          required: false,
        },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UMultiStateCheckboxChangeEvent.",
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: "The React focus event of the box.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "The React blur event of the box.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["checkbox"],
    verifiedAriaAttributes: [
      "aria-checked",
      "aria-label",
      "aria-invalid",
      "aria-disabled",
      "aria-readonly",
      "aria-live",
    ],
  },
  style: { componentName: "multistatecheckbox" },
};
