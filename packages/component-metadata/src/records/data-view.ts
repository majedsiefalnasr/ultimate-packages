import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/data-view/data-view.ts
 * - React: packages/react/src/data-view/data-view.tsx
 * - Vue: packages/vue/src/data-view/BaseDataView.ts, packages/vue/src/data-view/DataView.vue
 *
 * All three frameworks declare `value`, `itemTemplate`, `layout` (default `list`, or `grid`), `paginator`, `first`
 * (0), `rows` (0), `totalRecords`, `rowsPerPageOptions`, `paginatorPosition` (`bottom`), `alwaysShowPaginator`
 * (true), `currentPageReportTemplate` (`{first} to {last} of {totalRecords}`), `sortField`, `sortOrder` (1), `lazy`,
 * `loading`, `loadingIcon`, `emptyMessage` (`No results found`), `dataKey` and `trackBy`. Angular also declares
 * `pageLinkSize` (5), `filterBy` and `filterLocale`. Page changes are reported by `pageChange` (Angular),
 * `onPageChange` (React) and `page` (Vue; Vue also emits `update:first` and `update:rows`); lazy loading by
 * `onLazyLoad` (Angular, React) and `lazy-load` (Vue).
 * Accessibility: the root sets `aria-busy`; the loading indicator sets `role="status"`; the item container sets
 * `role="list"` and items set `role="listitem"`; the page report sets `aria-live="polite"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const DATA_VIEW_METADATA: ComponentMetadata = {
  name: "DataView",
  category: "Data",
  description:
    "A list or grid of items drawn with an item template, with optional paginator and lazy loading.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/data-view/data-view.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/data-view/data-view.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/data-view/BaseDataView.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "T[]", default: "[]", required: false },
        {
          name: "itemTemplate",
          type: '(item: T, layout: "list" | "grid") => string',
          required: false,
        },
        { name: "layout", type: '"list" | "grid"', default: '"list"', required: false },
        { name: "paginator", type: "boolean", default: "false", required: false },
        { name: "first", type: "number", default: "0", required: false },
        { name: "rows", type: "number", default: "0", required: false },
        { name: "totalRecords", type: "number | undefined", required: false },
        { name: "pageLinkSize", type: "number", default: "5", required: false },
        { name: "rowsPerPageOptions", type: "number[]", default: "[]", required: false },
        {
          name: "paginatorPosition",
          type: '"top" | "bottom" | "both"',
          default: '"bottom"',
          required: false,
        },
        { name: "alwaysShowPaginator", type: "boolean", default: "true", required: false },
        {
          name: "currentPageReportTemplate",
          type: "string",
          default: '"{first} to {last} of {totalRecords}"',
          required: false,
        },
        { name: "sortField", type: "string", default: '""', required: false },
        { name: "sortOrder", type: "1 | -1", default: "1", required: false },
        { name: "lazy", type: "boolean", default: "false", required: false },
        { name: "loading", type: "boolean", default: "false", required: false },
        { name: "loadingIcon", type: "string", default: '"u-loading-icon"', required: false },
        { name: "emptyMessage", type: "string", default: '"No results found"', required: false },
        { name: "dataKey", type: "string", default: '""', required: false },
        { name: "trackBy", type: "(index: number, item: T) => unknown", required: false },
        { name: "filterBy", type: "string", default: '""', required: false },
        { name: "filterLocale", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "page",
          frameworkName: "pageChange",
          mechanism: "output",
          payloadDescription: "A PaginatorPageChangeEvent.",
        },
        {
          semanticId: "lazyLoad",
          frameworkName: "onLazyLoad",
          mechanism: "output",
          payloadDescription: "{ first, rows, sortField, sortOrder } to load.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T[]", required: false },
        {
          name: "itemTemplate",
          type: '(item: T, layout: "list" | "grid") => React.ReactNode',
          required: false,
        },
        { name: "layout", type: '"list" | "grid" | undefined', default: '"list"', required: false },
        { name: "paginator", type: "boolean | undefined", default: "false", required: false },
        { name: "first", type: "number | undefined", default: "0", required: false },
        { name: "rows", type: "number | undefined", default: "0", required: false },
        { name: "totalRecords", type: "number | undefined", required: false },
        {
          name: "rowsPerPageOptions",
          type: "number[] | undefined",
          default: "[]",
          required: false,
        },
        {
          name: "paginatorPosition",
          type: '"top" | "bottom" | "both" | undefined',
          default: '"bottom"',
          required: false,
        },
        {
          name: "alwaysShowPaginator",
          type: "boolean | undefined",
          default: "true",
          required: false,
        },
        {
          name: "currentPageReportTemplate",
          type: "string | undefined",
          default: '"{first} to {last} of {totalRecords}"',
          required: false,
        },
        { name: "sortField", type: "string | undefined", required: false },
        { name: "sortOrder", type: "1 | -1 | undefined", default: "1", required: false },
        { name: "lazy", type: "boolean | undefined", default: "false", required: false },
        { name: "loading", type: "boolean | undefined", default: "false", required: false },
        { name: "loadingIcon", type: "React.ReactNode", default: '"Loading"', required: false },
        {
          name: "emptyMessage",
          type: "string | undefined",
          default: '"No results found"',
          required: false,
        },
        { name: "dataKey", type: "string | undefined", required: false },
        {
          name: "trackBy",
          type: "((item: T, index: number) => React.Key) | undefined",
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "page",
          frameworkName: "onPageChange",
          mechanism: "callback-prop",
          payloadDescription: "A PaginatorPageChangeEvent.",
        },
        {
          semanticId: "lazyLoad",
          frameworkName: "onLazyLoad",
          mechanism: "callback-prop",
          payloadDescription: "{ first, rows, sortField, sortOrder } to load.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "Array", default: "[]", required: false },
        { name: "layout", type: "String", default: '"list"', required: false },
        { name: "paginator", type: "Boolean", default: "false", required: false },
        { name: "first", type: "Number", default: "0", required: false },
        { name: "rows", type: "Number", default: "0", required: false },
        { name: "totalRecords", type: "Number", default: "undefined", required: false },
        { name: "rowsPerPageOptions", type: "Array", default: "[]", required: false },
        { name: "paginatorPosition", type: "String", default: '"bottom"', required: false },
        { name: "alwaysShowPaginator", type: "Boolean", default: "true", required: false },
        {
          name: "currentPageReportTemplate",
          type: "String",
          default: '"{first} to {last} of {totalRecords}"',
          required: false,
        },
        { name: "sortField", type: "String", default: "null", required: false },
        { name: "sortOrder", type: "Number", default: "1", required: false },
        { name: "lazy", type: "Boolean", default: "false", required: false },
        { name: "loading", type: "Boolean", default: "false", required: false },
        { name: "loadingIcon", type: "String", default: '"u-loading-icon"', required: false },
        { name: "emptyMessage", type: "String", default: '"No results found"', required: false },
        { name: "dataKey", type: "String", default: "null", required: false },
        { name: "trackBy", type: "Function", default: "null", required: false },
        { name: "itemTemplate", type: "Function", required: false },
      ],
      events: [
        {
          semanticId: "page",
          frameworkName: "page",
          mechanism: "emit",
          payloadDescription: "A PaginatorPageChangeEvent.",
        },
        {
          semanticId: "lazyLoad",
          frameworkName: "lazy-load",
          mechanism: "emit",
          payloadDescription: "{ first, rows, sortField, sortOrder } to load.",
        },
        {
          semanticId: "firstUpdate",
          frameworkName: "update:first",
          mechanism: "emit",
          payloadDescription: "The new first index.",
        },
        {
          semanticId: "rowsUpdate",
          frameworkName: "update:rows",
          mechanism: "emit",
          payloadDescription: "The new rows per page.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["status", "list", "listitem"],
    verifiedAriaAttributes: ["aria-busy", "aria-live"],
  },
  style: { componentName: "dataview" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/data-view/data-view.ts",
      "packages/ng/src/data-view/data-view-style.ts",
    ],
  },
};
