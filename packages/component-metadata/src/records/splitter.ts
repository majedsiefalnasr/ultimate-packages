import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/splitter/splitter.ts
 * - React: packages/react/src/splitter/splitter.tsx
 * - Vue: packages/vue/src/splitter/BaseSplitter.ts, packages/vue/src/splitter/Splitter.vue
 *
 * All three frameworks declare `layout` (default `horizontal`), `gutterSize` (4) and `step` (5). React and Vue
 * also declare `panels`; React declares `className`. The Angular source also holds the panel template
 * directive, whose `minSize` input (alias `uSplitterPanelMinSize`) is recorded here because `drift:check` reads the whole file. Angular emits
 * `onResizeStart` and `onResizeEnd`, React calls the same callback props, and Vue emits `resizestart` and
 * `resizeend` (`BaseSplitter.ts`), each with { originalEvent, sizes }.
 * Accessibility: the gutter sets `role="separator"`, `aria-orientation` and `aria-valuenow` in all three
 * sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SPLITTER_METADATA: ComponentMetadata = {
  name: "Splitter",
  category: "Container",
  description:
    "Resizable panels separated by draggable gutters, laid out horizontally or vertically.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/splitter/splitter.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/splitter/splitter.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/splitter/BaseSplitter.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "uSplitterPanelMinSize", type: "number", default: "0", required: false },
        {
          name: "layout",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          required: false,
        },
        { name: "gutterSize", type: "number", default: "4", required: false },
        { name: "step", type: "number", default: "5", required: false },
      ],
      events: [
        {
          semanticId: "resizeStart",
          frameworkName: "onResizeStart",
          mechanism: "output",
          payloadDescription: "{ originalEvent, sizes } with the panel sizes.",
        },
        {
          semanticId: "resizeEnd",
          frameworkName: "onResizeEnd",
          mechanism: "output",
          payloadDescription: "{ originalEvent, sizes } with the panel sizes.",
        },
      ],
    },
    react: {
      props: [
        { name: "panels", type: "USplitterPanelConfig[]", required: false },
        {
          name: "layout",
          type: '"horizontal" | "vertical" | undefined',
          default: '"horizontal"',
          required: false,
        },
        { name: "gutterSize", type: "number | undefined", default: "4", required: false },
        { name: "step", type: "number | undefined", default: "5", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "resizeStart",
          frameworkName: "onResizeStart",
          mechanism: "callback-prop",
          payloadDescription: "A USplitterResizeEvent.",
        },
        {
          semanticId: "resizeEnd",
          frameworkName: "onResizeEnd",
          mechanism: "callback-prop",
          payloadDescription: "A USplitterResizeEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "panels", type: "Array", default: "[]", required: false },
        { name: "layout", type: "String", default: '"horizontal"', required: false },
        { name: "gutterSize", type: "Number", default: "4", required: false },
        { name: "step", type: "Number", default: "5", required: false },
      ],
      events: [
        {
          semanticId: "resizeStart",
          frameworkName: "resizestart",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, sizes } with the panel sizes.",
        },
        {
          semanticId: "resizeEnd",
          frameworkName: "resizeend",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, sizes } with the panel sizes.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["separator"],
    verifiedAriaAttributes: ["aria-orientation", "aria-valuenow"],
  },
  style: { componentName: "splitter" },
};
