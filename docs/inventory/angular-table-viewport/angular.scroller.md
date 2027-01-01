# Angular UScroller

ID: angular.scroller

Framework: angular; availability: public

## Authored interpretation

Virtual viewport (vertical, horizontal or both) with templates and lazy range notifications.

## Framework surface

Selector u-scroller; standalone UScroller. Inputs id, style, styleClass, items: unknown[]=[], itemSize:number|number[]=0, scrollHeight?, scrollWidth?, orientation:"vertical"|"horizontal"|"both"="vertical", columns?, numToleratedItems?, delay=0, resizeDelay=10, loading?:boolean, disabled=false, loaderDisabled=false, showLoader=false, showSpacer=true, lazy=false, step=0, appendOnly=false, inline=false, autoSize=false, tabindex:number|undefined=0 and trackBy?. Outputs onLazyLoad:UScrollerLazyLoadEvent (first,last), onScroll:{originalEvent}, onScrollIndexChange:UScrollerRangeEvent. Public scrollTo(options), scrollToIndex(index:number|[number,number],behavior="auto"), scrollInView(index,to?:"to-start"|"to-end",behavior="auto"), getRenderedRange():UScrollerRenderedRange (first,last,viewport with first,last). ContentChild templates #content, #loader and #loadingicon use descendants:false. UScrollerContentContext has $implicit entries {index,value}, and options getItemOptions, getLoaderOptions, itemSize, loading, columns, contentStyle, spacerStyle, vertical, horizontal and both. getItemOptions returns index,count,first,last,even,odd; count is overall items.length. UScrollerLoaderContext supplies loader options. Browser ngAfterViewInit measures the viewport and emits the initial lazy range when lazy; subsequent scroll range changes use calculateLazyRange with step and deduplicate emissions (Promise.resolve().then()). Delay debounces scroll; resizeDelay debounces later ResizeObserver measurements. Default tolerated items ceil(viewport/2). Disabled mode renders all items without translation or spacer styling; inline disables translation and appendOnly retains the initial start. Loader overlay requires showLoader and !loaderDisabled and a loading or pending-delay state; loading alone sets aria-busy. Rendered content and items have data-u-scroller-content/data-u-scroller-item markers, with data-u-scroller-row for grid rows in both mode without columns. Pass-through sections root, content, item, row, spacer, loader and loadingIcon. Consumer id applies to inner root; host id is cleared. scrollerStyleModule wraps only @ultimate/uix-styles/virtualscroller (no local structural CSS), with u-scroller classes, absolute translated content and scroll spacer. Shared virtualization helpers include calculateContentTranslate, calculateLast, calculateLazyRange, calculateNumItemsInViewport, calculateScrollInViewPosition, resolveItemSize. Source and public entry exports include UScroller, UScrollerContentContext, UScrollerItemOptions, UScrollerLoaderContext, UScrollerIndexRange, UScrollerRangeEvent, UScrollerRenderedRange and UScrollerLazyLoadEvent. No Aura scroller registry entry exists; base token registration and imported CSS are recorded without inventing a preset. SCROLLER_METADATA references Angular and scroller.api.mdx is generated supporting documentation. Consumer availability: @ultimate/ng#UScroller, @ultimate/ng/scroller#UScroller, @ultimate/ng#UScrollerContentContext, @ultimate/ng/scroller#UScrollerContentContext. All components extend UBaseComponent with inherited dt, unstyled, pt and ptOptions (only Scroller applies pt sections); base ngOnInit registers theme variables and structural CSS. Local style modules and their css/classes constants and inline class-parameter types are source-only, owned by this family. Remaining private/protected state, lifecycle methods, render handlers and helpers belong to the owning record. No additional directive, hook, factory or base class is declared in these roots. Metadata source references establish relationships, not proof of runtime completeness. Manifest dist targets declare availability, not verified publication or installed artifact integrity. Prime comments are neutral provenance references only.

## Public exports

@ultimate/ng#UScroller
@ultimate/ng/scroller#UScroller
@ultimate/ng#UScrollerContentContext
@ultimate/ng/scroller#UScrollerContentContext
@ultimate/ng#UScrollerItemOptions
@ultimate/ng/scroller#UScrollerItemOptions
@ultimate/ng#UScrollerLoaderContext
@ultimate/ng/scroller#UScrollerLoaderContext
@ultimate/ng#UScrollerIndexRange
@ultimate/ng/scroller#UScrollerIndexRange
@ultimate/ng#UScrollerRangeEvent
@ultimate/ng/scroller#UScrollerRangeEvent
@ultimate/ng#UScrollerRenderedRange
@ultimate/ng/scroller#UScrollerRenderedRange
@ultimate/ng#UScrollerLazyLoadEvent
@ultimate/ng/scroller#UScrollerLazyLoadEvent

## Owned source and evidence

packages/ng/src/scroller/index.ts
packages/ng/src/scroller/scroller-style.ts
packages/ng/src/scroller/scroller.ts

```text
packages/ng/src/scroller/scroller.ts: export class UScroller
packages/ng/src/scroller/index.ts: export { UScroller }
packages/ng/src/index.ts: export * from "@ultimate/ng/scroller";
packages/ng/package.json: "./scroller"
packages/ng/src/scroller/scroller-style.ts: export const scrollerStyleModule = { css, classes };
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/component-metadata/src/records/scroller.ts: export const SCROLLER_METADATA
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.uix-data.virtualization (pending cross-batch)
package.ultimate.uix-styles.virtualscroller (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, owned types, template composition, helpers and style adapters exist; source presence is not execution."
  },
  {
    "state": "verified",
    "behavior": "Existing bounded three-family Angular product specs passed once (147 tests).",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/{table,paginator,scroller}/*.spec.ts'",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "output": "Exit 0. Vitest 4.0.8: 3 files, 147 tests passed (Table 95, Paginator 16, Scroller 36). Angular warnings NG8113 for unused UStepList/UStepPanels in VerticalStepperHost (src/g3c1-aura-styles.spec.ts), NG8102 for step() ?? 1 (src/input-number/input-number.ts:90:19).",
    "run": "docs/inventory/angular-table-viewport/product-run.json",
    "limitations": "Local Angular unit tests only; not browser/accessibility/visual, Storybook, publication, full package build or remote CI. Coverage includes imported foundations and does not prove exhaustive coverage. Warnings were not repaired."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs Test step runs root pnpm run test, recursively including Angular ng test --project=ng; Inventory tests are not part of test:scripts; commit 66ad1251 after the pinned revision adds a separate CI Inventory tests step. Configuration only, no remote run observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional !cancelled() and classification scope != docs; branch protection not observed."
  }
]
```
