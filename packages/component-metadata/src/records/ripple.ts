import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #267, #289):
 * - Angular: packages/ng/src/ripple/ripple.ts
 * - React: packages/react/src/ripple/ripple.tsx
 * - Vue: packages/vue/src/ripple/ripple.ts
 *
 * Angular uses `[uRipple]` without inputs or outputs. React exposes `URipple` with
 * optional props and an imperative ref handle. Vue exposes `rippleDirective` with
 * optional binding value fields. `unstyled` and `dt` are excluded per ticket #267.
 */
export const RIPPLE_METADATA: ComponentMetadata = {
  name: "Ripple",
  category: "Misc",
  description:
    "A directive or primitive that adds a ripple effect to an element on pointer press when global ripple configuration is enabled (defaults to false).",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 3,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/ripple/ripple.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/ripple/ripple.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/ripple/ripple.ts" },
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
        {
          name: "pt",
          type: "PassThrough<URipplePassThroughOptions>",
          required: false,
          description: "Pass-through attributes for the ink span (root).",
        },
        { name: "ptOptions", type: "PassThroughOptions", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        {
          name: "pt",
          type: "PassThrough<{ root?: Record<string, unknown> | string }>",
          required: false,
          description:
            "Pass-through attributes for the ink span (root), supplied in the directive binding value.",
        },
        {
          name: "ptOptions",
          type: "PassThroughOptions",
          required: false,
          description: "Pass-through merge options supplied in the directive binding value.",
        },
      ],
      events: [],
    },
  },
  style: { componentName: "ripple" },
};
