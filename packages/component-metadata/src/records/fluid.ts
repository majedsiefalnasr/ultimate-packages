import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #256):
 * - Angular: packages/ng/src/fluid/fluid.ts
 * - Vue: packages/vue/src/fluid/BaseFluid.ts, packages/vue/src/fluid/Fluid.vue
 *
 * Fluid exists in Angular and Vue (PrimeReact has no Fluid). It declares no props and no events,
 * and sets no role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const FLUID_METADATA: ComponentMetadata = {
  name: "Fluid",
  category: "Container",
  description: "A wrapper that makes the form controls inside it fill the available width.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/fluid/fluid.ts" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/fluid/BaseFluid.ts" },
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
  style: { componentName: "fluid" },
};
