# Editable holder base

ID: ngcore.base-editable-holder

Framework: angular; availability: public

## Authored interpretation

Abstract ControlValueAccessor base that adds a disabled input and control value writing on top of the model holder.

## Framework surface

See [authored signatures and interpretation](README.md). Root export UBaseEditableHolder, an abstract class extending UModelHolder and implementing ControlValueAccessor. The writeControlValue hook has an empty body in the base. The $disabled computed combines the input with the separate CVA signal via logical OR. writeValue delegates to writeControlValue with the bound writeModelValue callback.

## Public exports

@ultimate/ng-core#UBaseEditableHolder

## Owned source and evidence

packages/ng-core/src/base-editable-holder/index.ts
packages/ng-core/src/base-editable-holder/base-editable-holder.ts

```text
packages/ng-core/src/base-editable-holder/base-editable-holder.ts: export abstract class UBaseEditableHolder extends UModelHolder implements ControlValueAccessor {
packages/ng-core/src/base-editable-holder/index.ts: export { UBaseEditableHolder } from "./base-editable-holder";
```

## Relationships

ngcore.model-holder

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Editable holder base is present; this record describes the current source without asserting framework parity."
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
