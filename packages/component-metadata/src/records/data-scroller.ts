import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/data-scroller/data-scroller.tsx
 *
 * DataScroller exists only in React. It declares `value`, `rows` (default 0), `inline`, `lazy` and `loader`
 * (each default false), `buffer` (0.9), `scrollHeight`, `header`, `footer`, `itemTemplate`, `emptyMessage` and
 * `className`, and calls `onLazyLoad`. The source sets no role or aria attribute.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DATA_SCROLLER_METADATA: ComponentMetadata = {
  name: "DataScroller",
  category: "Data",
  description:
    "A list that loads more rows as the user scrolls, in the page or in its own container.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/data-scroller/data-scroller.tsx",
    },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "T[] | null | undefined", required: false },
        { name: "rows", type: "number | undefined", default: "0", required: false },
        { name: "inline", type: "boolean | undefined", default: "false", required: false },
        { name: "lazy", type: "boolean | undefined", default: "false", required: false },
        { name: "loader", type: "boolean | undefined", default: "false", required: false },
        { name: "buffer", type: "number | undefined", default: "0.9", required: false },
        { name: "scrollHeight", type: "string | undefined", required: false },
        { name: "header", type: "React.ReactNode", required: false },
        { name: "footer", type: "React.ReactNode", required: false },
        {
          name: "itemTemplate",
          type: "(item: T, index: number) => React.ReactNode",
          required: false,
        },
        { name: "emptyMessage", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "lazyLoad",
          frameworkName: "onLazyLoad",
          mechanism: "callback-prop",
          payloadDescription: "A UDataScrollerLazyLoadEvent.",
        },
      ],
    },
  },
  style: { componentName: "datascroller" },
};
