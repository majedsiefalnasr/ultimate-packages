import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/timeline/timeline.ts
 * - React: packages/react/src/timeline/timeline.tsx
 * - Vue: packages/vue/src/timeline/BaseTimeline.ts, packages/vue/src/timeline/Timeline.vue
 *
 * All three frameworks declare `value` (the events), `align` (default `left`) and `layout` (default
 * `vertical`). React also declares the render props `content`, `opposite` and `marker`, and `className`.
 * No framework declares an event or sets a role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TIMELINE_METADATA: ComponentMetadata = {
  name: "Timeline",
  category: "Data",
  description:
    "A list of events along a line, vertical or horizontal, with content, marker and opposite slots.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/timeline/timeline.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/timeline/timeline.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/timeline/BaseTimeline.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "T[]", default: "[]", required: false },
        {
          name: "align",
          type: '"left" | "right" | "top" | "bottom"',
          default: '"left"',
          required: false,
        },
        {
          name: "layout",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          required: false,
        },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "T[]", required: false },
        {
          name: "align",
          type: '"left" | "right" | "top" | "bottom" | undefined',
          default: '"left"',
          required: false,
        },
        {
          name: "layout",
          type: '"vertical" | "horizontal" | undefined',
          default: '"vertical"',
          required: false,
        },
        { name: "content", type: "((item: T) => React.ReactNode) | undefined", required: false },
        { name: "opposite", type: "((item: T) => React.ReactNode) | undefined", required: false },
        { name: "marker", type: "((item: T) => React.ReactNode) | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "Array", default: "[]", required: false },
        { name: "align", type: "String", default: '"left"', required: false },
        { name: "layout", type: "String", default: '"vertical"', required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "timeline" },
};
