# Vue UScroller

ID: vue.scroller

Framework: vue; availability: public

## Authored interpretation

Render a window over items or a grid with lazy-load notifications and slots.

## Framework surface

Each is an Options API SFC extending its exported base factory, which extends createBaseComponent from @ultimate/vue-core; mounted registers its component style and cx resolves its local class map. Source-only style module is not re-exported by the family barrel. No plugin, directive or composable is exported by the family entry. UScroller and createBaseScroller; source-only scrollerStyleModule. The base declares items (empty array), itemSize (0; number or [row, column]), orientation ('vertical', 'horizontal' or 'both'), columns (null; horizontal axis in both mode), numToleratedItems (null), scrollHeight, scrollWidth, step (0), delay (0), resizeDelay (10), showLoader (false), loaderDisabled (false), showSpacer (true), appendOnly (false), inline (false), autoSize (false), tabindex (0) and trackBy; the SFC adds disabled (false), lazy (false) and loading (undefined). It measures the root on mount, observes resize with ResizeObserver (debounced by resizeDelay after the first measurement) and disconnects on unmount; items, itemSize, numToleratedItems, orientation and columns changes recompute the window. calculateNumItemsInViewport, calculateLast, resolveItemSize, calculateContentTranslate, calculateLazyRange and calculateScrollInViewPosition come from @ultimate/uix-data; default overscan is ceil(viewport/2), and getLast(last=0, isCols=false) clamps to the items length, or to the column count when isCols is true. visibleItems holds {index,value} for the window, or all items when disabled or when horizontal with columns; disabled does not stop scroll processing. Emits lazy-load, scroll and scroll-index-change. Slots are content, loader and loadingicon; the content slot receives items, getItemOptions, getLoaderOptions, itemSize, loading, columns, contentStyle, spacerStyle, vertical, horizontal and both, and default rows are interpolated. With delay above 0, scroll processing is debounced. first is floor(scrollTop/(row size||1)) and the column index likewise from scrollLeft. In lazy mode lazy-load {first,last} is emitted asynchronously via Promise on mount and again only when the step-adjusted range changes; step batches ranges into pages. The loader overlay renders only when showLoader is set, loaderDisabled is not, and loading (or the debounced scroll state) is true. The content is translated by calculateContentTranslate and an optional spacer carries the total scroll size. The root sets tabindex, aria-busy while loading and data-first/data-last/data-num-items-in-viewport, and forwards non-class attributes and class through ptmi. Methods include scrollTo(options), scrollToIndex(index, behavior='auto'), scrollInView(index, 'to-start'|'to-end', behavior) which always aligns the item to that viewport edge (ADR-118), getRenderedRange returning first, last and viewport, getItemOptions(index) returning {index,count,first,last,even,odd}, getLast, recompute and onScroll. Pass-through sections are root, content, item, row, spacer, loader and loadingIcon; pt, ptOptions, unstyled and dt apply. scrollerStyleModule uses the @ultimate/uix-styles/virtualscroller stylesheet unchanged and declares only the u-scroller class resolvers. Metadata: SCROLLER_METADATA.

## Public exports

@ultimate/vue#UScroller
@ultimate/vue/scroller#UScroller
@ultimate/vue#createBaseScroller
@ultimate/vue/scroller#createBaseScroller

## Owned source and evidence

packages/vue/src/scroller/Scroller.vue
packages/vue/src/scroller/base-scroller.ts
packages/vue/src/scroller/scroller-style.ts
packages/vue/src/scroller/index.ts

```text
packages/vue/src/scroller/Scroller.vue: name: "UScroller"
packages/vue/src/scroller/base-scroller.ts: createBaseScroller
packages/vue/src/scroller/scroller-style.ts: export const scrollerStyleModule
packages/vue/src/scroller/index.ts: createBaseScroller
packages/vue/src/index.ts: export * from "./scroller";
packages/vue/package.json: "./scroller": {
packages/vue/src/scroller/Scroller.vue: new ResizeObserver(
packages/vue/src/scroller/Scroller.vue: Promise.resolve().then(() => {
packages/vue/src/scroller/Scroller.vue: this.$emit("lazy-load", range);
packages/vue/src/scroller/Scroller.vue: :get-item-options="getItemOptions"
packages/vue/src/scroller/Scroller.vue: return this.items.map((value, index) => ({ index, value }));
packages/vue/src/scroller/Scroller.vue: this.emitLazyLoad(this.activeFirst, this.activeLast, true);
packages/vue/src/scroller/scroller-style.ts: const css = virtualscrollerStyle;
```

## Relationships

package.ultimate.vue.scroller → [vue.scroller](vue.scroller.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-data.virtualization (pending cross-batch)
package.ultimate.uix-styles.virtualscroller (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The SFC, base factory and local style module exist in source; implementation evidence alone is not a passing behavior check."
  },
  {
    "state": "verified",
    "behavior": "The bounded existing Vue table, paginator and scroller specs passed together in the documented local run.",
    "run": "docs/inventory/vue-table-viewport/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/table/ src/paginator/ src/scroller/ --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Test Files  3 passed (3)\nTests  109 passed (109)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured conditional non-docs CI Test step runs root pnpm run test, which invokes the Vue test script; this describes workflow configuration, not a successful run or branch protection. The scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); earlier steps can prevent execution. No remote CI run observed."
  }
]
```
