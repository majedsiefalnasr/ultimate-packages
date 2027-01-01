import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289, updated #275):
 * - Angular: packages/ng/src/timeline/timeline.ts
 * - React: packages/react/src/timeline/timeline.tsx
 * - Vue: packages/vue/src/timeline/BaseTimeline.ts, packages/vue/src/timeline/Timeline.vue
 *
 * All three frameworks declare `value` (the events), `align` (default `left`,
 * values `"left" | "right" | "top" | "bottom" | "alternate"`) and `layout`
 * (default `vertical`). Angular implements `UBlockableUI` (`getBlockableElement()`).
 * React also declares `dataKey`, static-or-renderer `content`, `opposite` and
 * `marker` slots (renderers receive `(item, index)`), `className`, `unstyled`,
 * `pt`, `ptOptions`, and a ref handle exposing `getElement()`. Vue also declares
 * `dataKey`, renders semantic `<ol>`/`<li>` markup, and exposes `{ item, index }`
 * on the `opposite`, `marker`, `connector`, and `content` slots.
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
  metadataVersion: 2,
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
          type: '"left" | "right" | "top" | "bottom" | "alternate"',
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
          type: '"left" | "right" | "top" | "bottom" | "alternate" | undefined',
          default: '"left"',
          required: false,
        },
        {
          name: "layout",
          type: '"vertical" | "horizontal" | undefined',
          default: '"vertical"',
          required: false,
        },
        { name: "dataKey", type: "string | undefined", required: false },
        {
          name: "content",
          type: "UTimelineSlot<T> | undefined",
          required: false,
        },
        {
          name: "opposite",
          type: "UTimelineSlot<T> | undefined",
          required: false,
        },
        {
          name: "marker",
          type: "UTimelineSlot<T> | undefined",
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "Array", default: "[]", required: false },
        { name: "align", type: "String", default: '"left"', required: false },
        { name: "layout", type: "String", default: '"vertical"', required: false },
        { name: "dataKey", type: "String", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "timeline" },
};
