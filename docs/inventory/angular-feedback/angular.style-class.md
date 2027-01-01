# Angular UStyleClass

ID: angular.style-class

Framework: angular; availability: public

## Authored interpretation

Applies caller-supplied transition and toggle classes to a selected target.

## Framework surface

UStyleClass; Selector [uStyleClass]. selector?:string aliases uStyleClass; enterFromClass/enterActiveClass/enterToClass/leaveFromClass/leaveActiveClass/leaveToClass/toggleClass?:string; hideOnOutsideClick/hideOnEscape/hideOnResize=false; resizeSelector?:string. hideOnResize observes the resizeSelector element with ResizeObserver (first callback ignored), else listens for window resize. First click caches target selected by @next/@prev/@parent/@grandparent or document.querySelector. toggleClass toggles directly; otherwise offsetParent===null chooses enter versus leave, with animationend cleanup. Destroy clears target and outside/escape/resize listeners but does not invoke stored enter/leave animation-listener cleanup functions. Target resolution, class mutation and listeners are owned helpers; no outputs, base component, local CSS or theme module. No dedicated Aura component key is registered. Consumer availability is the root and matching secondary manifest entry. Metadata: STYLE_CLASS_METADATA.

## Public exports

@ultimate/ng#UStyleClass
@ultimate/ng/style-class#UStyleClass

## Owned source and evidence

packages/ng/src/style-class/index.ts
packages/ng/src/style-class/style-class.ts

```text
packages/ng/src/style-class/style-class.ts: export class UStyleClass
packages/ng/src/style-class/index.ts: UStyleClass
packages/ng/src/index.ts: export * from "@ultimate/ng/style-class";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/style-class/style-class.spec.ts: UStyleClass
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./style-class":
packages/themes/src/presets/aura/index.ts: components:
```

## Relationships

package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Applies caller-supplied transition and toggle classes to a selected target. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
