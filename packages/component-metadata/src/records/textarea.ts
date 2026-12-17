import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/textarea/textarea.ts
 * - Vue: packages/vue/src/textarea/BaseTextarea.ts, packages/vue/src/textarea/Textarea.vue
 *
 * Textarea has no React implementation. Angular is an attribute directive (`[uTextarea]`) that declares
 * `autoResize`, `variant`, `uSize`, `fluid` and `invalid`, and emits the `onResize` output. Vue declares
 * `autoResize`, `disabled`, `invalid`, `name` and `placeholder`; `focus` and `blur` are native passthrough emits
 * and are not recorded.
 * Accessibility: the Vue element sets `aria-invalid` when invalid.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TEXTAREA_METADATA: ComponentMetadata = {
  name: "Textarea",
  category: "Form",
  description: "A multi-line text input that can grow to fit its content.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/textarea/textarea.ts" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/textarea/BaseTextarea.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "autoResize", type: "boolean | undefined", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "uSize", type: '"small" | "large" | undefined', required: false },
        { name: "fluid", type: "boolean | undefined", required: false },
        { name: "invalid", type: "boolean | undefined", required: false },
      ],
      events: [
        {
          semanticId: "resize",
          frameworkName: "onResize",
          mechanism: "output",
          payloadDescription: "The resize Event, or an empty object.",
        },
      ],
    },
    vue: {
      props: [
        { name: "autoResize", type: "Boolean", default: "false", required: false },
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
  style: { componentName: "textarea" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/textarea/textarea.ts",
      "packages/ng/src/textarea/textarea-style.ts",
    ],
  },
};
