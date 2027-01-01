# React UScroller

ID: react.scroller

Framework: react; availability: public

## Authored interpretation

Render a windowed list or grid and support lazy loading.

## Framework surface

UScrollerProps accepts items, itemSize, numToleratedItems, disabled, lazy, loading, onLazyLoad and contentTemplate. UScrollerHandle exposes scrollTo and scrollToIndex through a forwarded ref; UScrollerContentOptions describes visible items, getItemOptions, itemSize and loading. ResizeObserver measures the viewport and lazy callbacks are scheduled on scrolling. calculateLast and calculateNumItemsInViewport come from @ultimate/uix-data; scrollerStyleModule composes @ultimate/uix-styles/virtualscroller. scrollerStyleModule is a source-only adapter, not a public barrel export. The family uses useComponentBase from react-core/base, whose implementation calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/scroller expose the same named barrel surface; declared dist artifacts do not prove publication. Aura has no matching family registration at this revision. Component metadata references this React source; metadata is not runtime integration. Prime mentions in source comments are provenance context only; no parity or gap judgment is made. Ticket #278: orientation is vertical (default), horizontal or both; itemSize is a number or [row, column]; columns supplies the horizontal axis in both mode. step batches lazy ranges into pages, delay (0) debounces scroll and resizeDelay (10) debounces later resize measurements. showLoader (false) and loaderDisabled (false) control the loader independently of loading; showSpacer (true), appendOnly, inline, autoSize, tabindex (0), scrollHeight/scrollWidth and trackBy configure layout and keying. scrollInView(index, 'to-start'|'to-end', behavior) always aligns the requested item to that viewport edge (ADR-118); getRenderedRange returns first, last and viewport. Pass-through sections are root, content, item, row, spacer, loader and loadingIcon; pt, ptOptions, unstyled and dt apply. The content is translated by calculateContentTranslate and a spacer carries the total scroll size; resolveItemSize, calculateLazyRange and calculateScrollInViewPosition come from @ultimate/uix-data. Callbacks onLazyLoad, onScroll and onScrollIndexChange; contentTemplate, loaderTemplate and loadingIconTemplate; className, style and remaining root attributes are forwarded. UScrollerHandle also exposes scrollInView and getRenderedRange. Exported types: UScrollerItemOptions, UScrollerContentOptions, UScrollerIndexRange, UScrollerRangeEvent and UScrollerRenderedRange. Metadata: SCROLLER_METADATA.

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
    "behavior": "Existing scoped React product specifications passed: 4 test files and 103 tests.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/table/ src/paginator/ src/scroller/ src/data-scroller/ --config /tmp/vitest-react132.config.mjs --maxWorkers=1 --no-file-parallelism",
    "revision": "3864a1d23b5ef0c5601ff740c104fdec4584d14d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 4 passed (4); Tests 103 passed (103): table 70, paginator 7, scroller 20, data-scroller 6.",
    "limitations": "Temporary config outside the repository set css.postcss.plugins=[] to bypass host ancestor /Users/majedsiefalnasr/postcss.config.mjs requiring missing postcss-import; PostCSS processing was not exercised. Workspace dependencies were built before this run.",
    "run": "docs/inventory/react-table-viewport/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. test:scripts is provenance-only and does not include inventory tests.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
