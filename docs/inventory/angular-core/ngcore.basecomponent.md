# Base component directive

ID: ngcore.basecomponent

Framework: angular; availability: public

## Authored interpretation

Abstract directive base that every Angular component inherits for theme style registration, class composition, the dt and unstyled inputs and the pt and ptOptions passthrough inputs.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports UBaseComponent, U_PARENT_INSTANCE, getPassThroughValue and the passthrough types; basecomponent/index.ts forwards them. The module barrel exports ngCoreStyleSheetFor; NG_CORE_STYLE_KEY_ATTR and ngCoreStyleSheet are source-only helpers. Dependency: @ultimate/uix-styled and @ultimate/uix-utils. ngOnInit registers its component css through registerComponentCss, so registered variable and component css follow Theme.setTheme, setPreset and setOptions. The unstyled and dt inputs now take effect (ADR-085): $unstyled is the input when set, else UltimateConfig.unstyled; cx returns undefined while unstyled; an unstyled instance registers only the base rules; a non-empty dt is written as a scoped variable block keyed to $attrSelector (not on the server) and removed when cleared or destroyed. The pt and ptOptions inputs, $parentInstance, $pt, $params, ptm, ptms and ptmo resolve passthrough attributes for a template section through getPassThroughValue in passthrough.ts (ADR-077); a component that renders other UBaseComponents provides itself under U_PARENT_INSTANCE (ADR-079). The global and default pt sources, usePassThrough, pt.hooks, the hostName input and the $attrSelector dataset are not implemented (ADR-080), ptOptions is passed to getPassThroughValue and its mergeProps option can affect the merge of the instance and dataset attributes. With cssLayer on, its style sheet places the layer-order statement first in the injected document's head (ticket #173, F6). A styled instance also registers the shared @ultimate/uix-styles base module once per sheet through registerSharedBase, under the key u-base (ticket #176, F10, ADR-081); an unstyled instance does not. The unstyled path always registers hidden-accessible and icon-spin rules; the effect registers styles if the instance becomes styled later.

## Public exports

@ultimate/ng-core#UBaseComponent
@ultimate/ng-core#U_PARENT_INSTANCE
@ultimate/ng-core#getPassThroughValue
@ultimate/ng-core#PassThrough
@ultimate/ng-core#PassThroughAttributes
@ultimate/ng-core#PassThroughContext
@ultimate/ng-core#PassThroughOptions
@ultimate/ng-core#PassThroughParams
@ultimate/ng-core#ngCoreStyleSheetFor

## Owned source and evidence

packages/ng-core/src/basecomponent/index.ts
packages/ng-core/src/basecomponent/passthrough.ts
packages/ng-core/src/basecomponent/parent-instance.token.ts
packages/ng-core/src/basecomponent/base-component.ts
packages/ng-core/src/basecomponent/style-sheet.ts

```text
packages/ng-core/src/basecomponent/base-component.ts: export abstract class UBaseComponent<PT = Record<string, unknown>> {
packages/ng-core/src/basecomponent/style-sheet.ts: export function ngCoreStyleSheetFor(doc: Document | undefined): StyleSheet<HTMLStyleElement> {
packages/ng-core/src/basecomponent/index.ts: export { UBaseComponent } from "./base-component";
packages/ng-core/src/basecomponent/passthrough.ts: export function getPassThroughValue(
packages/ng-core/src/basecomponent/parent-instance.token.ts: export const U_PARENT_INSTANCE
```

## Relationships

ngcore.config
package.ultimate.uix-styled.stylesheet (pending cross-batch)
package.ultimate.uix-styled.service (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Base component directive is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "verified",
    "behavior": "The Angular core spec suite passed once at this source revision.",
    "command": "pnpm --filter @ultimate/ng-core exec ng test --project=ng-core --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0; 19 files and 124 tests passed.",
    "run": "docs/inventory/angular-core/product-run.json",
    "limitations": "Scope is the spec assertions; dependent workspace packages used already-built dist. No browser, publication or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng-core ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
