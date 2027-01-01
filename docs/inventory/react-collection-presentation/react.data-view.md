# React UDataView

ID: react.data-view

Framework: react; availability: public

## Authored interpretation

Present a collection through a caller-supplied item renderer in list or grid layout, with optional paging, sorting, lazy-load notification, loading and empty states.

## Framework surface

UDataView<T = unknown> renders UDataViewProps<T>: value, itemTemplate (item, layout) => React.ReactNode, layout list|grid (default list), paginator, first, rows, totalRecords, rowsPerPageOptions, paginatorPosition top|bottom|both (default bottom), alwaysShowPaginator (default true), currentPageReportTemplate (default "{first} to {last} of {totalRecords}" with {currentPage}, {totalPages} and {rows} also substituted), sortField, sortOrder 1|-1, lazy, loading, loadingIcon (default "Loading", rendered in a span with role status), emptyMessage (default "No results found"), dataKey, trackBy, onPageChange (PaginatorPageChangeEvent), onLazyLoad ({first, rows, sortField, sortOrder}, fired from an effect when lazy) and className. Non-lazy data is sorted by sortField via the non-exported helpers field() and compare() and sliced by first/rows when paginator is on; lazy data is passed through and the record count falls back to value length. Grid renders div role list/listitem, list renders ul/li, and an empty collection renders emptyMessage. It composes UPaginator from ../paginator/paginator (identity owned by #132) and a rows-per-page select plus an aria-live page report. It declares no filter. dataViewStyleModule is the local StyleModule using useComponentBase with componentName data-view. The root barrel and the family subpath expose the same named surface; declared dist paths do not establish publication. The style module is a source-only local StyleModule exported from its style file and not from the family barrel. This family has no @ultimate/uix-styles entry. The Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. Metadata: DATA_VIEW_METADATA.

## Public exports

@ultimate/react#UDataView
@ultimate/react/data-view#UDataView
@ultimate/react#UDataViewProps
@ultimate/react/data-view#UDataViewProps

## Owned source and evidence

packages/react/src/data-view/data-view-style.ts
packages/react/src/data-view/data-view.tsx
packages/react/src/data-view/index.ts

```text
packages/react/src/data-view/index.ts: export * from "./data-view";
packages/react/src/data-view/data-view.tsx: componentName: "data-view"
packages/react/src/index.ts: export * from "./data-view";
packages/react/package.json: "./data-view": {
packages/react/src/data-view/data-view-style.ts: export const dataViewStyleModule
packages/react/src/data-view/data-view.tsx: export function UDataView
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/themes/src/presets/aura/index.ts: dataview: dataView,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/data-view/data-view.tsx: import { UPaginator, type PaginatorPageChangeEvent } from "../paginator/paginator";
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.react.paginator (pending cross-batch)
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
    "behavior": "The scoped React collection-presentation run passed (5 files, 78 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 5 passed (5)\nTests 78 passed (78)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs); test:scripts covers provenance only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
