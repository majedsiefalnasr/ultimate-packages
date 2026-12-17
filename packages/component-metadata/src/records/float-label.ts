import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/float-label/float-label.ts
 * - React: packages/react/src/float-label/float-label.tsx
 * - Vue: packages/vue/src/float-label/BaseFloatLabel.ts, packages/vue/src/float-label/FloatLabel.vue
 *
 * All three frameworks declare `variant` (`in`, `over` or `on`, default `over`). React also declares
 * `unstyled`, `pt` and `ptOptions`. No framework declares an event or sets a role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const FLOAT_LABEL_METADATA: ComponentMetadata = {
  name: "FloatLabel",
  category: "Form",
  description:
    "A wrapper that floats a label over, in or on its input when the input has focus or a value.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/float-label/float-label.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/float-label/float-label.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/float-label/BaseFloatLabel.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "variant", type: '"in" | "over" | "on"', default: '"over"', required: false },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "variant",
          type: '"in" | "over" | "on" | undefined',
          default: '"over"',
          required: false,
        },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [{ name: "variant", type: "String", default: '"over"', required: false }],
      events: [],
    },
  },
  style: { componentName: "floatlabel" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/float-label/float-label.ts",
      "packages/ng/src/float-label/float-label-style.ts",
    ],
  },
};
