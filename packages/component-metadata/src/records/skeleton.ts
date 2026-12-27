import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #269):
 * - Angular: packages/ng/src/skeleton/skeleton.ts
 * - React: packages/react/src/skeleton/skeleton.tsx
 * - Vue: packages/vue/src/skeleton/BaseSkeleton.ts, packages/vue/src/skeleton/Skeleton.vue
 *
 * All three frameworks declare `shape`, `animation`, `borderRadius`, `size`, `width` and `height`; React also
 * declares `className`, `unstyled`, `pt` and `ptOptions`, and native div attributes reach its root; Vue forwards
 * native attributes to the root and inherits `pt`, `ptOptions`, `unstyled` and `dt` from the base component, as
 * Angular does. When `size` is set it replaces `width` and `height`. No framework declares an event.
 * Accessibility: the root sets `aria-hidden="true"` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, the base-component inputs `pt`, `ptOptions`,
 * `unstyled` and `dt` that Angular and Vue inherit, and inherited HTML attributes.
 */
export const SKELETON_METADATA: ComponentMetadata = {
  name: "Skeleton",
  category: "Misc",
  description: "A placeholder shape shown while content loads, with an optional wave animation.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/skeleton/skeleton.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/skeleton/skeleton.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/skeleton/BaseSkeleton.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "shape", type: '"rectangle" | "circle"', default: '"rectangle"', required: false },
        { name: "animation", type: '"wave" | "none"', default: '"wave"', required: false },
        { name: "borderRadius", type: "string | undefined", required: false },
        { name: "size", type: "string | undefined", required: false },
        { name: "width", type: "string", default: '"100%"', required: false },
        { name: "height", type: "string", default: '"1rem"', required: false },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "shape",
          type: '"rectangle" | "circle" | undefined',
          default: '"rectangle"',
          required: false,
        },
        {
          name: "animation",
          type: '"wave" | "none" | undefined',
          default: '"wave"',
          required: false,
        },
        { name: "borderRadius", type: "string | undefined", required: false },
        { name: "size", type: "string | undefined", required: false },
        { name: "width", type: "string | undefined", default: '"100%"', required: false },
        { name: "height", type: "string | undefined", default: '"1rem"', required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "shape", type: "String", default: '"rectangle"', required: false },
        { name: "animation", type: "String", default: '"wave"', required: false },
        { name: "borderRadius", type: "String", default: "undefined", required: false },
        { name: "size", type: "String", default: "undefined", required: false },
        { name: "width", type: "String", default: '"100%"', required: false },
        { name: "height", type: "String", default: '"1rem"', required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-hidden"],
  },
  style: { componentName: "skeleton" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/skeleton/skeleton.ts",
      "packages/ng/src/skeleton/skeleton-style.ts",
    ],
  },
};
