import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/ripple/ripple.ts
 *
 * Ripple is an Angular attribute directive (`[uRipple]`) with no inputs, outputs, role or aria attribute.
 * Vue ships it as `rippleDirective` (`packages/vue/src/ripple/ripple.ts`), which is not a component and is not
 * recorded. React has no Ripple.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const RIPPLE_METADATA: ComponentMetadata = {
  name: "Ripple",
  category: "Misc",
  description: "A directive that adds a ripple effect to an element on pointer press.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/ripple/ripple.ts" },
  },
  api: {
    ng: {
      props: [],
      events: [],
    },
  },
  style: { componentName: "ripple" },
};
