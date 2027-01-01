# Focus trap directive

ID: ngcore.focus-trap

Framework: angular; availability: public

## Authored interpretation

Directive that wraps Tab and Shift+Tab focus inside its host and redirects outside focus through hidden sentinel elements.

## Framework surface

See [authored signatures and interpretation](README.md). Root export UFocusTrap, selector [uFocusTrap], input uFocusTrapDisabled. Its hidden sentinels use the shared u-hidden-accessible utility and are guarded from server rendering.

## Public exports

@ultimate/ng-core#UFocusTrap

## Owned source and evidence

packages/ng-core/src/focus-trap/index.ts
packages/ng-core/src/focus-trap/focus-trap.ts

```text
packages/ng-core/src/focus-trap/focus-trap.ts: selector: "[uFocusTrap]",
packages/ng-core/src/focus-trap/index.ts: export { UFocusTrap } from "./focus-trap";
```

## Relationships

package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Focus trap directive is present; this record describes the current source without asserting framework parity."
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
