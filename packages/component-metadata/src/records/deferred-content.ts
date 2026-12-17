import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #253):
 * - React: packages/react/src/deferred-content/deferred-content.tsx
 * - Vue: packages/vue/src/deferred-content/DeferredContent.vue
 *
 * DeferredContent exists in React and Vue only. It loads once, on mount or on a window scroll, when the
 * root's top edge is at or above the bottom of the viewport (the PrimeReact and PrimeVue rule). React
 * declares `children`, `className`, `unstyled`, `pt` and `ptOptions` and calls `onLoad` with no argument; native div attributes reach the root. Vue declares no props of its own (it inherits `pt`, `ptOptions`,
 * `unstyled` and `dt` from the base component) and emits `load` with no payload. Prime ships no
 * stylesheet for this component, so `unstyled` has no effect and React has no `dt`. Neither source sets a role or
 * aria attribute.
 *
 * Deliberately not recorded: slots, the base-component inputs `pt`, `ptOptions`, `unstyled` and `dt` that
 * Vue inherits, inherited HTML attributes and the imperative ref handle (`getElement`, `props`).
 */
export const DEFERRED_CONTENT_METADATA: ComponentMetadata = {
  name: "DeferredContent",
  category: "Container",
  description: "A wrapper that renders its content only once it scrolls into view.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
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
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [{ semanticId: "load", frameworkName: "onLoad", mechanism: "callback-prop" }],
    },
    vue: {
      props: [],
      events: [{ semanticId: "load", frameworkName: "load", mechanism: "emit" }],
    },
  },
  style: { componentName: "deferred-content" },
};
