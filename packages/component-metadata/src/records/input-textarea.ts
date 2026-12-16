import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/input-textarea/input-textarea.tsx
 *
 * InputTextarea exists only in React, and is a variant of Textarea (see the Textarea record). It declares `value`,
 * `invalid`, `variant` (`filled` or `outlined`), `size` (`small` or `large`), `fluid`, `autoResize` and `inputRef`,
 * accepts the other attributes of a `textarea` and calls `onChange`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the textarea sets `aria-invalid`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_TEXTAREA_METADATA: ComponentMetadata = {
  name: "InputTextarea",
  category: "Form",
  description: "A multi-line text input.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-textarea/input-textarea.tsx",
    },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "string | undefined", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "autoResize", type: "boolean | undefined", default: "false", required: false },
        { name: "inputRef", type: "React.Ref<HTMLTextAreaElement> | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The React change event of the textarea.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-invalid"],
  },
  style: { componentName: "textarea" },
};
