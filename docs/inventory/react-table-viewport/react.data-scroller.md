# React UDataScroller

ID: react.data-scroller

Framework: react; availability: public

## Authored interpretation

Load and render an accumulating sequence of data items.

## Framework surface

UDataScrollerProps<T> extends the div HTML attributes (without children) and exposes value, rows (0), inline (false), lazy (false), loader (false), buffer (0.9), scrollHeight, header, footer, itemTemplate, emptyMessage (node or function of the props), onLazyLoad, className, unstyled, pt and ptOptions; remaining attributes go to the root. Pass-through sections are root, header, content, list, item, emptyMessage and footer. It renders a ul/li list, with "No records found" as the default empty item. UDataScrollerRef exposes load, reset, getElement, getContent and props, and UDataScrollerLazyLoadEvent supplies first and rows. UDataScroller loads an accumulating slice as the window scrolls (the content element with inline, where scrollHeight sets its max height), or delegates lazy loading through the callback and renders value as given. In eager mode the first window is in the initial render and replacing value restarts at it; loader disables the scroll listener. It does not compose UScroller. dataScrollerStyleModule supplies local CSS and classes. dataScrollerStyleModule is a source-only adapter, not a public barrel export. The family uses useComponentBase, createPassThrough and useMergeProps from react-core; useComponentBase calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/data-scroller expose the same named barrel surface; declared dist artifacts do not prove publication. Aura has no matching family registration at this revision. Prime mentions in source comments are provenance context only; no parity or gap judgment is made. Component metadata references this React source; metadata is not runtime integration. Metadata: DATA_SCROLLER_METADATA.

## Public exports

@ultimate/react#UDataScroller
@ultimate/react/data-scroller#UDataScroller
@ultimate/react#UDataScrollerProps
@ultimate/react/data-scroller#UDataScrollerProps
@ultimate/react#UDataScrollerRef
@ultimate/react/data-scroller#UDataScrollerRef
@ultimate/react#UDataScrollerLazyLoadEvent
@ultimate/react/data-scroller#UDataScrollerLazyLoadEvent

## Owned source and evidence

packages/react/src/data-scroller/data-scroller-style.ts
packages/react/src/data-scroller/data-scroller.tsx
packages/react/src/data-scroller/index.ts

```text
packages/react/src/data-scroller/index.ts: export { UDataScroller } from "./data-scroller";
packages/react/src/data-scroller/data-scroller.tsx: componentName: "data-scroller"
packages/react/src/index.ts: export * from "./data-scroller";
packages/react/package.json: "./data-scroller": {
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/component-metadata/src/records/data-scroller.ts: packages/react/src/data-scroller/data-scroller.tsx
```

## Relationships

package.ultimate.react.data-scroller → [react.data-scroller](react.data-scroller.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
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
