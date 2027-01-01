import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (tickets #289 and #252):
 * - React: packages/react/src/data-scroller/data-scroller.tsx
 *
 * DataScroller exists only in React. It renders a semantic list of items, with optional
 * header and footer. `itemTemplate` is optional; without it the item itself renders.
 * `emptyMessage` accepts a node or a function of the props. Native div attributes reach
 * the root; `unstyled`, `pt` and `ptOptions` are declared component props.
 *
 * Deliberately not recorded: inherited HTML attributes and the imperative ref handle
 * (`load`, `reset`, `getElement`, `getContent`, `props`), which are outside the schema's API model.
 */
export const DATA_SCROLLER_METADATA: ComponentMetadata = {
  name: "DataScroller",
  category: "Data",
  description:
    "A list that loads more rows as the user scrolls, in the page or in its own container.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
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
        {
          name: "emptyMessage",
          type: "React.ReactNode | ((props: UDataScrollerProps<T>) => React.ReactNode)",
          default: '"No records found"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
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
  accessibility: { verifiedRoles: ["list", "listitem"] },
  style: { componentName: "data-scroller" },
};
