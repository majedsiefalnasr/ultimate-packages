# Toast service

ID: ngcore.toast-service

Framework: angular; availability: public

## Authored interpretation

Service that publishes toast messages and clear requests.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports UToastService (add, addAll, clear) and the UToastMessageOptions type. messageObserver emits non-empty add/addAll requests and clearObserver emits the given key or null.

## Public exports

@ultimate/ng-core#UToastService
@ultimate/ng-core#UToastMessageOptions

## Owned source and evidence

packages/ng-core/src/toast-service/index.ts
packages/ng-core/src/toast-service/toast-service.ts

```text
packages/ng-core/src/toast-service/toast-service.ts: export class UToastService {
packages/ng-core/src/toast-service/toast-service.ts: export interface UToastMessageOptions {
```

## Relationships

package.ultimate.ng.toast (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Toast service is present; this record describes the current source without asserting framework parity."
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
