# React UScroller

ID: react.scroller

Framework: react; availability: public

## Authored interpretation

Render a windowed list or grid and support lazy loading.

## Framework surface

UScrollerProps requires items and itemSize (a number, or [row, column]). orientation is vertical (default), horizontal or both; columns supplies column data for horizontal and both modes. Further props: numToleratedItems (half the viewport count when omitted), step (0) to batch lazy ranges into pages, delay (0) to debounce scroll, resizeDelay (10) to debounce later resize measurements, disabled (renders every item), lazy, loading, showLoader (false), loaderDisabled (false), showSpacer (true), appendOnly, inline, autoSize, tabIndex (0), scrollHeight, scrollWidth, trackBy, unstyled, pt and ptOptions; className, style and remaining root attributes are forwarded. The loader overlay renders only with showLoader, without loaderDisabled, and while loading is true or a delayed scroll update is pending. Callbacks are onLazyLoad (once on mount and when the lazy range changes), onScroll and onScrollIndexChange; contentTemplate, loaderTemplate and loadingIconTemplate customize rendering. UScrollerHandle, exposed through a forwarded ref, has scrollTo, scrollToIndex, scrollInView(index, 'to-start'|'to-end', behavior), which aligns the requested item to that viewport edge (ADR-118), and getRenderedRange, which returns first, last and viewport. UScrollerContentOptions carries items, getItemOptions, getLoaderOptions, itemSize, loading, columns, contentStyle, spacerStyle, vertical, horizontal and both. Without contentTemplate, items render as strings. The root sets aria-busy while loading and data-first, data-last and data-num-items-in-viewport. Pass-through sections are root, content, item, row, spacer, loader and loadingIcon. Exported types also include UScrollerItemOptions, UScrollerIndexRange, UScrollerRangeEvent and UScrollerRenderedRange. Outside disabled and inline modes the content is translated by calculateContentTranslate (no offset with appendOnly), and the spacer carries the total scroll size. ResizeObserver measures the viewport. resolveItemSize, calculateNumItemsInViewport, calculateLast, calculateLazyRange, calculateScrollInViewPosition and calculateContentTranslate come from @ultimate/uix-data; scrollerStyleModule supplies classes and the @ultimate/uix-styles/virtualscroller stylesheet. scrollerStyleModule is a source-only adapter, not a public barrel export. The family uses useComponentBase, createPassThrough and useMergeProps from react-core; useComponentBase calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/scroller expose the same named barrel surface; declared dist artifacts do not prove publication. Aura has no matching family registration at this revision. Component metadata references this React source; metadata is not runtime integration. Prime mentions in source comments are provenance context only; no parity or gap judgment is made. Metadata: SCROLLER_METADATA.

## Public exports

@ultimate/react#UScroller
@ultimate/react/scroller#UScroller
@ultimate/react#UScrollerProps
@ultimate/react/scroller#UScrollerProps
@ultimate/react#UScrollerHandle
@ultimate/react/scroller#UScrollerHandle
@ultimate/react#UScrollerContentOptions
@ultimate/react/scroller#UScrollerContentOptions
@ultimate/react#UScrollerItemOptions
@ultimate/react/scroller#UScrollerItemOptions
@ultimate/react#UScrollerIndexRange
@ultimate/react/scroller#UScrollerIndexRange
@ultimate/react#UScrollerRangeEvent
@ultimate/react/scroller#UScrollerRangeEvent
@ultimate/react#UScrollerRenderedRange
@ultimate/react/scroller#UScrollerRenderedRange

## Owned source and evidence

packages/react/src/scroller/scroller-style.ts
packages/react/src/scroller/scroller.tsx
packages/react/src/scroller/index.ts

```text
packages/react/src/scroller/index.ts: export { UScroller } from "./scroller";
packages/react/src/scroller/scroller.tsx: componentName: "scroller"
packages/react/src/index.ts: export * from "./scroller";
packages/react/package.json: "./scroller": {
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/component-metadata/src/records/scroller.ts: packages/react/src/scroller/scroller.tsx
packages/react/src/scroller/scroller.tsx: @ultimate/uix-data
packages/react/src/scroller/scroller-style.ts: @ultimate/uix-styles/virtualscroller
```

## Relationships

package.ultimate.react.scroller → [react.scroller](react.scroller.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.uix-data.root (pending cross-batch)
package.ultimate.uix-styles.virtualscroller (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped React product specifications passed: 4 test files and 128 tests.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/table/ src/paginator/ src/scroller/ src/data-scroller/ --config /private/tmp/327-D3-vitest.config.mjs --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 4 passed (4); Tests 128 passed (128): table 70, paginator 7, scroller 32, data-scroller 19.",
    "limitations": "Temporary config outside the repository set css.postcss.plugins=[] to bypass host ancestor /Users/majedsiefalnasr/postcss.config.mjs requiring missing postcss-import; PostCSS processing was not exercised. Run at HEAD 9829478e, whose packages/*/src matches the source revision, against already-built workspace dependency dist output; dependencies were not rebuilt for this run.",
    "run": "docs/inventory/react-table-viewport/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. A separate Inventory tests step runs node --test scripts/inventory/*.test.mjs; test:scripts covers provenance tests only. Workflow configuration only, not an observed successful CI execution or branch-protection claim.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
