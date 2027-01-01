import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below:
 * - Angular: packages/ng/src/scroller/scroller.ts (`UScroller` inputs, outputs and templates)
 * - React: packages/react/src/scroller/scroller.tsx (`UScrollerProps`, `UScrollerHandle`)
 * - Vue: packages/vue/src/scroller/base-scroller.ts (props) and Scroller.vue (emits, slots, methods)
 * pt, ptOptions, unstyled and dt come from each core's base component.
 */
export const SCROLLER_METADATA: ComponentMetadata = {
  name: "Scroller",
  category: "Data",
  description:
    "A virtual-scroll windowing component that renders only the items currently within (plus a tolerated buffer around) the visible viewport, supporting vertical, horizontal and two-axis scrolling, lazy loading, custom loaders, and programmatic scroll positioning.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/scroller/scroller.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/scroller/scroller.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/scroller/base-scroller.ts" },
  },
  api: {
    ng: {
      props: [
        {
          name: "items",
          type: "unknown[]",
          default: "[]",
          required: false,
          description: "The full, un-windowed array of items to be virtually scrolled.",
        },
        {
          name: "itemSize",
          type: "number | number[]",
          default: "0",
          required: false,
          description:
            "Size in pixels of a single rendered item (or `[rowSize, colSize]` for `both` orientation).",
        },
        {
          name: "numToleratedItems",
          type: "number | undefined",
          default: "undefined",
          required: false,
          description:
            "Number of extra items rendered as a buffer beyond the visible viewport on each side; when undefined, resolves to half the computed number of items in the viewport.",
        },
        {
          name: "loading",
          type: "boolean | undefined",
          default: "undefined",
          required: false,
          description:
            "When true, sets aria-busy on the root element and displays the loader when showLoader is also true and loaderDisabled is false.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "When true, bypasses windowing entirely and renders every item in `items` (no virtualization).",
        },
        {
          name: "lazy",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "When true, enables lazy-load notification: onLazyLoad fires whenever the windowed range changes on scroll.",
        },
        {
          name: "id",
          type: "string | undefined",
          default: "undefined",
          required: false,
          description: "Optional DOM id forwarded to the root scroll container.",
        },
        {
          name: "style",
          type: "Record<string, unknown> | undefined",
          default: "undefined",
          required: false,
          description: "Inline style object merged onto the root scroll container.",
        },
        {
          name: "styleClass",
          type: "string | undefined",
          default: "undefined",
          required: false,
          description: "Additional CSS class names appended to the root scroll container.",
        },
        {
          name: "scrollHeight",
          type: "string | undefined",
          default: "undefined",
          required: false,
          description: "Explicit CSS height for the scroll viewport.",
        },
        {
          name: "scrollWidth",
          type: "string | undefined",
          default: "undefined",
          required: false,
          description: "Explicit CSS width for the scroll viewport.",
        },
        {
          name: "orientation",
          type: "'vertical' | 'horizontal' | 'both'",
          default: "'vertical'",
          required: false,
          description: "Scroll axis orientation.",
        },
        {
          name: "columns",
          type: "unknown[] | undefined",
          default: "undefined",
          required: false,
          description:
            "Optional column definitions for horizontal and two-axis (`both`) orientation.",
        },
        {
          name: "delay",
          type: "number",
          default: "0",
          required: false,
          description: "Scroll debounce delay in milliseconds before updating the virtual window.",
        },
        {
          name: "resizeDelay",
          type: "number",
          default: "10",
          required: false,
          description: "ResizeObserver debounce delay in milliseconds.",
        },
        {
          name: "loaderDisabled",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "When true, suppresses loader rendering even if showLoader and loading are true.",
        },
        {
          name: "showLoader",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "Enables loader rendering while loading is true (independent of loading state).",
        },
        {
          name: "showSpacer",
          type: "boolean",
          default: "true",
          required: false,
          description: "Renders the built-in spacer element that defines total scroll size.",
        },
        {
          name: "step",
          type: "number",
          default: "0",
          required: false,
          description:
            "Page-step batch size used to align emitted lazy-load ranges when greater than 0.",
        },
        {
          name: "appendOnly",
          type: "boolean",
          default: "false",
          required: false,
          description: "Appends newly rendered items without shifting content with translate3d.",
        },
        {
          name: "inline",
          type: "boolean",
          default: "false",
          required: false,
          description: "Enables inline content layout mode.",
        },
        {
          name: "autoSize",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "Shrinks viewport dimensions to fit content when smaller than configured scrollHeight/scrollWidth.",
        },
        {
          name: "tabindex",
          type: "number | undefined",
          default: "0",
          required: false,
          description: "Tab order index for the root scroll container.",
        },
        {
          name: "trackBy",
          type: "(index: number, item: unknown) => unknown",
          default: "undefined",
          required: false,
          description: "Custom tracking function returning a stable key for each rendered item.",
        },
      ],
      events: [
        {
          semanticId: "lazyLoad",
          frameworkName: "onLazyLoad",
          mechanism: "output",
          payloadDescription:
            "{ first: number; last: number } — emitted (via Promise.resolve().then()) after internal range state updates, when lazy() is true.",
        },
        {
          semanticId: "scroll",
          frameworkName: "onScroll",
          mechanism: "output",
          payloadDescription: "{ originalEvent: Event } — emitted on native scroll events.",
        },
        {
          semanticId: "scrollIndexChange",
          frameworkName: "onScrollIndexChange",
          mechanism: "output",
          payloadDescription:
            "{ first: number | { rows: number; cols: number }; last: number | { rows: number; cols: number } } — emitted when the rendered index window changes.",
        },
      ],
    },
    react: {
      props: [
        {
          name: "items",
          type: "unknown[]",
          required: true,
          description: "The full, un-windowed array of items to be virtually scrolled.",
        },
        {
          name: "itemSize",
          type: "number | number[]",
          required: true,
          description:
            "Size in pixels of a single rendered item (or `[rowSize, colSize]` for `both` orientation).",
        },
        {
          name: "numToleratedItems",
          type: "number",
          required: false,
          description:
            "Number of extra items rendered as a buffer beyond the visible viewport on each side; when omitted, resolves to half the computed number of items in the viewport.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "When true, bypasses windowing entirely and renders every item in `items` (no virtualization).",
        },
        {
          name: "lazy",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "When true, enables lazy-load notification: onLazyLoad fires whenever the windowed range changes on scroll.",
        },
        {
          name: "loading",
          type: "boolean",
          required: false,
          description:
            "When true, sets aria-busy on the root element and displays the loader when showLoader is also true and loaderDisabled is false.",
        },
        {
          name: "scrollHeight",
          type: "string",
          required: false,
          description: "Explicit CSS height for the scroll viewport.",
        },
        {
          name: "scrollWidth",
          type: "string",
          required: false,
          description: "Explicit CSS width for the scroll viewport.",
        },
        {
          name: "orientation",
          type: "'vertical' | 'horizontal' | 'both'",
          default: "'vertical'",
          required: false,
          description: "Scroll axis orientation.",
        },
        {
          name: "columns",
          type: "unknown[]",
          required: false,
          description:
            "Optional column definitions for horizontal and two-axis (`both`) orientation.",
        },
        {
          name: "delay",
          type: "number",
          default: "0",
          required: false,
          description: "Scroll debounce delay in milliseconds before updating the virtual window.",
        },
        {
          name: "resizeDelay",
          type: "number",
          default: "10",
          required: false,
          description: "ResizeObserver debounce delay in milliseconds.",
        },
        {
          name: "loaderDisabled",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "When true, suppresses loader rendering even if showLoader and loading are true.",
        },
        {
          name: "showLoader",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "Enables loader rendering while loading is true (independent of loading state).",
        },
        {
          name: "showSpacer",
          type: "boolean",
          default: "true",
          required: false,
          description: "Renders the built-in spacer element that defines total scroll size.",
        },
        {
          name: "step",
          type: "number",
          default: "0",
          required: false,
          description:
            "Page-step batch size used to align emitted lazy-load ranges when greater than 0.",
        },
        {
          name: "appendOnly",
          type: "boolean",
          default: "false",
          required: false,
          description: "Appends newly rendered items without shifting content with translate3d.",
        },
        {
          name: "inline",
          type: "boolean",
          default: "false",
          required: false,
          description: "Enables inline content layout mode.",
        },
        {
          name: "autoSize",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "Shrinks viewport dimensions to fit content when smaller than configured scrollHeight/scrollWidth.",
        },
        {
          name: "tabIndex",
          type: "number",
          default: "0",
          required: false,
          description: "Tab order index for the root scroll container.",
        },
        {
          name: "trackBy",
          type: "(index: number, item: unknown) => unknown",
          required: false,
          description: "Custom tracking function returning a stable key for each rendered item.",
        },
        {
          name: "loaderTemplate",
          type: "(options: UScrollerItemOptions) => ReactNode",
          required: false,
          description: "Custom renderer for each loader row while loading.",
        },
        {
          name: "loadingIconTemplate",
          type: "() => ReactNode",
          required: false,
          description: "Custom renderer for the built-in loader mask icon.",
        },
        {
          name: "unstyled",
          type: "boolean",
          default: "false",
          required: false,
          description: "Disables built-in Ultimate CSS classes when true.",
        },
        {
          name: "pt",
          type: "Record<string, unknown>",
          required: false,
          description: "Pass-through attributes for internal DOM sections.",
        },
        {
          name: "ptOptions",
          type: "Record<string, unknown>",
          required: false,
          description: "Configuration options for pass-through merging.",
        },
      ],
      events: [
        {
          semanticId: "lazyLoad",
          frameworkName: "onLazyLoad",
          mechanism: "callback-prop",
          payloadDescription:
            "(event: { first: number; last: number }) => void — optional prop, called (via Promise.resolve().then()) when `lazy` and `onLazyLoad` are set and the range changes on scroll.",
        },
        {
          semanticId: "scroll",
          frameworkName: "onScroll",
          mechanism: "callback-prop",
          payloadDescription:
            "(event: React.UIEvent<HTMLDivElement>) => void — called on native scroll events.",
        },
        {
          semanticId: "scrollIndexChange",
          frameworkName: "onScrollIndexChange",
          mechanism: "callback-prop",
          payloadDescription:
            "(event: { first: number | { rows: number; cols: number }; last: number | { rows: number; cols: number } }) => void — called when the rendered index window changes.",
        },
      ],
    },
    vue: {
      props: [
        {
          name: "items",
          type: "Array",
          default: "[]",
          required: false,
          description: "The full, un-windowed array of items to be virtually scrolled.",
        },
        {
          name: "itemSize",
          type: "Number | Array",
          default: "0",
          required: false,
          description:
            "Size in pixels of a single rendered item (or `[rowSize, colSize]` for `both` orientation).",
        },
        {
          name: "numToleratedItems",
          type: "Number",
          default: "null",
          required: false,
          description:
            "Number of extra items rendered as a buffer beyond the visible viewport on each side; when null, resolves to half the computed number of items in the viewport.",
        },
        {
          name: "disabled",
          type: "Boolean",
          default: "false",
          required: false,
          description:
            "When true, bypasses windowing entirely and renders every item in `items` (no virtualization).",
        },
        {
          name: "loading",
          type: "Boolean",
          default: "undefined",
          required: false,
          description:
            "When true, sets aria-busy on the root element and displays the loader when showLoader is also true and loaderDisabled is false.",
        },
        {
          name: "lazy",
          type: "Boolean",
          default: "false",
          required: false,
          description:
            "When true, enables lazy-load notification: 'lazy-load' emits whenever the windowed range changes on scroll.",
        },
        {
          name: "scrollHeight",
          type: "String",
          default: "undefined",
          required: false,
          description: "Explicit CSS height for the scroll viewport.",
        },
        {
          name: "scrollWidth",
          type: "String",
          default: "undefined",
          required: false,
          description: "Explicit CSS width for the scroll viewport.",
        },
        {
          name: "orientation",
          type: "String",
          default: "'vertical'",
          required: false,
          description: "Scroll axis orientation (`'vertical' | 'horizontal' | 'both'`).",
        },
        {
          name: "columns",
          type: "Array",
          default: "null",
          required: false,
          description:
            "Optional column definitions for horizontal and two-axis (`both`) orientation.",
        },
        {
          name: "delay",
          type: "Number",
          default: "0",
          required: false,
          description: "Scroll debounce delay in milliseconds before updating the virtual window.",
        },
        {
          name: "resizeDelay",
          type: "Number",
          default: "10",
          required: false,
          description: "ResizeObserver debounce delay in milliseconds.",
        },
        {
          name: "step",
          type: "Number",
          default: "0",
          required: false,
          description:
            "Page-step batch size used to align emitted lazy-load ranges when greater than 0.",
        },
        {
          name: "loaderDisabled",
          type: "Boolean",
          default: "false",
          required: false,
          description:
            "When true, suppresses loader rendering even if showLoader and loading are true.",
        },
        {
          name: "showLoader",
          type: "Boolean",
          default: "false",
          required: false,
          description:
            "Enables loader rendering while loading is true (independent of loading state).",
        },
        {
          name: "showSpacer",
          type: "Boolean",
          default: "true",
          required: false,
          description: "Renders the built-in spacer element that defines total scroll size.",
        },
        {
          name: "appendOnly",
          type: "Boolean",
          default: "false",
          required: false,
          description: "Appends newly rendered items without shifting content with translate3d.",
        },
        {
          name: "inline",
          type: "Boolean",
          default: "false",
          required: false,
          description: "Enables inline content layout mode.",
        },
        {
          name: "autoSize",
          type: "Boolean",
          default: "false",
          required: false,
          description:
            "Shrinks viewport dimensions to fit content when smaller than configured scrollHeight/scrollWidth.",
        },
        {
          name: "tabindex",
          type: "Number",
          default: "0",
          required: false,
          description: "Tab order index for the root scroll container.",
        },
        {
          name: "trackBy",
          type: "Function",
          default: "undefined",
          required: false,
          description: "Custom tracking function returning a stable key for each rendered item.",
        },
      ],
      events: [
        {
          semanticId: "lazyLoad",
          frameworkName: "lazy-load",
          mechanism: "emit",
          payloadDescription:
            "{ first: number; last: number } — emitted (via Promise.resolve().then()) after the internal `first` data property is updated locally, when `lazy` is true.",
        },
        {
          semanticId: "scroll",
          frameworkName: "scroll",
          mechanism: "emit",
          payloadDescription: "Event — the native scroll event.",
        },
        {
          semanticId: "scrollIndexChange",
          frameworkName: "scroll-index-change",
          mechanism: "emit",
          payloadDescription:
            "{ first: number | { rows: number; cols: number }; last: number | { rows: number; cols: number } } — emitted when the rendered index window changes.",
        },
      ],
    },
  },
  style: {
    componentName: "scroller",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/scroller/scroller.ts",
      "packages/ng/src/scroller/scroller-style.ts",
    ],
  },
};
