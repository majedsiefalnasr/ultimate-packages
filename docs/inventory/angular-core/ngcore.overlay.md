# Overlay directive

ID: ngcore.overlay

Framework: angular; availability: public

## Authored interpretation

Directive that moves its host element to an append target and assigns an overlay z-index while visible.

## Framework surface

See [authored signatures and interpretation](README.md). Root export UOverlay, selector [uOverlay], inputs visible=false, appendTo="body" (body, self or an HTMLElement), autoZIndex=true and baseZIndex=1000; output visibleChange is declared but never emitted. The directive moves and restores the host, sets and clears z-index, and removes a moved host if destroyed while visible.

## Public exports

@ultimate/ng-core#UOverlay

## Owned source and evidence

packages/ng-core/src/overlay/index.ts
packages/ng-core/src/overlay/overlay.ts

```text
packages/ng-core/src/overlay/overlay.ts: selector: "[uOverlay]",
packages/ng-core/src/overlay/index.ts: export { UOverlay } from "./overlay";
```

## Relationships

package.ultimate.uix-utils.zindex (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Overlay directive is present; this record describes the current source without asserting framework parity."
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
