import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/deferred-content/deferred-content.tsx
 * - Vue: packages/vue/src/deferred-content/DeferredContent.vue
 *
 * DeferredContent exists in React and Vue only. React declares `children` and `className` and calls `onLoad`; Vue
 * declares no props and emits `load`. Neither source sets a role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DEFERRED_CONTENT_METADATA: ComponentMetadata = {
  name: "DeferredContent",
  category: "Container",
  description: "A wrapper that renders its content only once it scrolls into view.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/deferred-content/deferred-content.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/deferred-content/DeferredContent.vue",
    },
  },
  api: {
    react: {
      props: [
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [{ semanticId: "load", frameworkName: "onLoad", mechanism: "callback-prop" }],
    },
    vue: {
      props: [],
      events: [{ semanticId: "load", frameworkName: "load", mechanism: "emit" }],
    },
  },
  style: { componentName: "deferredcontent" },
};
