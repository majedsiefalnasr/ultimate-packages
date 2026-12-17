import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/input-text/input-text.ts
 * - React: packages/react/src/input-text/input-text.tsx
 * - Vue: packages/vue/src/input-text/BaseInputText.ts, packages/vue/src/input-text/InputText.vue
 *
 * Angular is an attribute directive (`[uInputText]`) that declares `variant`, `uSize`, `fluid` and `invalid`.
 * React declares `value`, `onChange`, `invalid`, `variant`, `size`, `fluid` and `inputRef`. Vue declares
 * `disabled`, `invalid`, `name` and `placeholder`; `focus` and `blur` are native passthrough emits and are not
 * recorded.
 * Accessibility: the React and Vue input sets `aria-invalid` when invalid.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_TEXT_METADATA: ComponentMetadata = {
  name: "InputText",
  category: "Form",
  description: "A single-line text input with variant, size, fluid and invalid styling.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/input-text/input-text.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-text/input-text.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/input-text/BaseInputText.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "uSize", type: '"small" | "large" | undefined', required: false },
        { name: "fluid", type: "boolean | undefined", required: false },
        { name: "invalid", type: "boolean | undefined", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "string | undefined", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The React change event of the input.",
        },
      ],
    },
    vue: {
      props: [
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-invalid"],
  },
  style: { componentName: "inputtext" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/input-text/input-text.ts",
      "packages/ng/src/input-text/input-text-style.ts",
    ],
  },
};
