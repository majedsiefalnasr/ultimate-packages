# Input base and fluid ancestor token

ID: ngcore.base-input

Framework: angular; availability: public

## Authored interpretation

Abstract base for text-like inputs that carries fluid, variant, size and native constraint inputs, plus the injection token that lets an ancestor make descendants fluid.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports UBaseInput (abstract class extending UBaseEditableHolder) and U_FLUID_ANCESTOR (InjectionToken<true>). Fluid state reads the optional token from the host with skipSelf. hasFluid uses explicit fluid when set, otherwise the marker presence; variant has no global fallback.

## Public exports

@ultimate/ng-core#UBaseInput
@ultimate/ng-core#U_FLUID_ANCESTOR

## Owned source and evidence

packages/ng-core/src/base-input/index.ts
packages/ng-core/src/base-input/base-input.ts
packages/ng-core/src/base-input/fluid-ancestor.token.ts

```text
packages/ng-core/src/base-input/base-input.ts: export abstract class UBaseInput extends UBaseEditableHolder {
packages/ng-core/src/base-input/fluid-ancestor.token.ts: export const U_FLUID_ANCESTOR = new InjectionToken<true>("U_FLUID_ANCESTOR");
```

## Relationships

ngcore.base-editable-holder

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Input base and fluid ancestor token is present; this record describes the current source without asserting framework parity."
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
