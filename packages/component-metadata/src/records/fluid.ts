import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/fluid/fluid.ts
 *
 * Fluid exists only in Angular. It declares no props and no events, and sets no role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const FLUID_METADATA: ComponentMetadata = {
  name: "Fluid",
  category: "Container",
  description: "A wrapper that makes the form controls inside it fill the available width.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/fluid/fluid.ts" },
  },
  api: {
    ng: {
      props: [],
      events: [],
    },
  },
  style: { componentName: "fluid" },
};
