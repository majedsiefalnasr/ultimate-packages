# Dialog service

ID: ngcore.dialog-service

Framework: angular; availability: public

## Authored interpretation

Service and reference object for opening dynamic dialogs and receiving their results.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports UDialogService, UDynamicDialogRef and the types UDynamicDialogConfig and UDynamicDialogOpenRequest. open(component, config) emits an open request; close(ref, result) completes it. The returned ref emits and completes onClose, then emits and completes requestClose$.

## Public exports

@ultimate/ng-core#UDialogService
@ultimate/ng-core#UDynamicDialogRef
@ultimate/ng-core#UDynamicDialogConfig
@ultimate/ng-core#UDynamicDialogOpenRequest

## Owned source and evidence

packages/ng-core/src/dialog-service/index.ts
packages/ng-core/src/dialog-service/dialog-service.ts
packages/ng-core/src/dialog-service/dynamic-dialog-ref.ts

```text
packages/ng-core/src/dialog-service/dialog-service.ts: export class UDialogService {
packages/ng-core/src/dialog-service/dynamic-dialog-ref.ts: export class UDynamicDialogRef<T = unknown> {
packages/ng-core/src/dialog-service/dialog-service.ts: export interface UDynamicDialogConfig<
```

## Relationships

package.ultimate.ng.dialog (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Dialog service is present; this record describes the current source without asserting framework parity."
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
