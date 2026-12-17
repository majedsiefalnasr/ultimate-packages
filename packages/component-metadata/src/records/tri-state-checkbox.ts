import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/tri-state-checkbox/tri-state-checkbox.tsx
 *
 * TriStateCheckbox exists only in React. It declares `value`, `disabled`, `readOnly`, `invalid` (each default
 * false), `variant`, `name`, `inputId`, `autoFocus`, `checkIcon`, `uncheckIcon`, `trueLabel` (default `True`),
 * `falseLabel` (default `False`) and `nullLabel` (default `Not Selected`), and calls `onChange`, `onFocus` and
 * `onBlur`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the box sets `aria-checked`, `aria-invalid` and `aria-hidden`, and a live region sets
 * `aria-live`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TRI_STATE_CHECKBOX_METADATA: ComponentMetadata = {
  name: "TriStateCheckbox",
  category: "Form",
  description: "A checkbox with three states: true, false and not selected.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/tri-state-checkbox/tri-state-checkbox.tsx",
    },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "boolean | null", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "autoFocus", type: "boolean | undefined", default: "false", required: false },
        { name: "checkIcon", type: "React.ReactNode", required: false },
        { name: "uncheckIcon", type: "React.ReactNode", required: false },
        { name: "trueLabel", type: "string | undefined", default: '"True"', required: false },
        { name: "falseLabel", type: "string | undefined", default: '"False"', required: false },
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
          payloadDescription: "A UTriStateCheckboxChangeEvent.",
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
    verifiedAriaAttributes: ["aria-checked", "aria-invalid", "aria-hidden", "aria-live"],
  },
  style: { componentName: "tristatecheckbox" },
};
