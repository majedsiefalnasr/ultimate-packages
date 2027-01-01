# Angular UScrollTop

ID: angular.scroll-top

Framework: angular; availability: public

## Authored interpretation

Button that scrolls the window or its parent to the top.

## Framework surface

UScrollTop; Inputs target:"window"|"parent"="window", threshold:number=400 (numberAttribute), behavior:"auto"|"smooth"="smooth", buttonAriaLabel:string="Scroll to top"; outputs onShow/onHide:void. Composes real UButton. The template's protected onClick() scrolls the selected target; there is no public scrollToTop method. Listener installed on init; visibility checks scroll position > threshold after scroll events, without an initial scroll-position check. An effect emits initial onHide and subsequent visibility events and queues overlay ZIndex.set. Destroy removes the scroll listener. ngOnInit overrides the base without calling super.ngOnInit, but the base constructor effect still registers styles for styled instances. Local structural style uses componentName "scroll-top", which has no Aura component key. Standalone OnPush component, selector u-scroll-top, extends UBaseComponent with inherited dt, unstyled, pt and ptOptions. Owned source-only scrollTopStyleModule exports css/classes; it is not barrel-exported and does not import @ultimate/uix-styles. Consumer availability is root-only; the package manifest has no ./scroll-top export. Metadata: SCROLL_TOP_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables. Observations: directly accesses window during initialization; listener target is chosen once, and the queued ZIndex.set has no matching clear on hide/destroy.

## Public exports

@ultimate/ng#UScrollTop

## Owned source and evidence

packages/ng/src/scroll-top/index.ts
packages/ng/src/scroll-top/scroll-top.ts
packages/ng/src/scroll-top/scroll-top-style.ts

```text
packages/ng/src/scroll-top/scroll-top.ts: export class UScrollTop
packages/ng/src/scroll-top/index.ts: UScrollTop
packages/ng/src/index.ts: export * from "./scroll-top";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/scroll-top/scroll-top.spec.ts: UScrollTop
.github/workflows/ci.yml: pnpm run test
packages/ng/src/scroll-top/scroll-top-style.ts: export const scrollTopStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: components:
packages/ng/src/button/index.ts: UButton
packages/uix-utils/src/dom/index.ts: export
packages/uix-utils/src/zindex/index.ts: export
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng.button (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.uix-utils.zindex (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Button that scrolls the window or its parent to the top. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-feedback/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
