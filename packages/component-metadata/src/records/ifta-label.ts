import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/ifta-label/ifta-label.ts
 * - Vue: packages/vue/src/ifta-label/BaseIftaLabel.ts, packages/vue/src/ifta-label/IftaLabel.vue
 *
 * Exists in Angular and Vue only; React has no `ifta-label` directory. Neither framework declares a prop
 * or an event, and neither sets a role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const IFTA_LABEL_METADATA: ComponentMetadata = {
  name: "IftaLabel",
  category: "Form",
  description: "A wrapper that places a label inside the top edge of its input.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/ifta-label/ifta-label.ts" },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/ifta-label/BaseIftaLabel.ts",
    },
  },
  api: {
    ng: {
      props: [],
      events: [],
    },
    vue: {
      props: [],
      events: [],
    },
  },
  style: { componentName: "iftalabel" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/ifta-label/ifta-label.ts",
      "packages/ng/src/ifta-label/ifta-label-style.ts",
    ],
  },
};
