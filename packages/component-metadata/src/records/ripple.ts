import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #267, #289):
 * - Angular: packages/ng/src/ripple/ripple.ts
 * - React: packages/react/src/ripple/ripple.tsx
 *
 * Ripple is an Angular attribute directive (`[uRipple]`) with no inputs, outputs, role or aria attribute,
 * and a standalone React primitive (`URipple`, ADR-074) with an optional `className` prop and imperative ref handle.
 * Vue ships it as `rippleDirective` (`packages/vue/src/ripple/ripple.ts`, ADR-034), which is a directive and is not
 * recorded here.
 *
 * Deliberately excluded: `pt`, `ptOptions`, `unstyled`, and `dt` per ticket #267 rulings.
 */
export const RIPPLE_METADATA: ComponentMetadata = {
  name: "Ripple",
  category: "Misc",
  description: "A directive or primitive that adds a ripple effect to an element on pointer press.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/ripple/ripple.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/ripple/ripple.tsx" },
  },
  api: {
    ng: {
      props: [],
      events: [],
    },
    react: {
      props: [
        {
          name: "className",
          type: "string",
          required: false,
          description: "Optional class name merged onto the ink span.",
        },
      ],
      events: [],
    },
  },
  style: { componentName: "ripple" },
};
