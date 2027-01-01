# Component id generator

ID: ngcore.id

Framework: angular; availability: public

## Authored interpretation

Injectable that yields incrementing prefixed ids for component elements.

## Framework surface

See [authored signatures and interpretation](README.md). Root export ComponentIdGenerator; @Injectable() without providedIn, so consumers must provide it. next(prefix) returns prefix_N. id/ has no index file; the root barrel re-exports the file directly.

## Public exports

@ultimate/ng-core#ComponentIdGenerator

## Owned source and evidence

packages/ng-core/src/id/component-id-generator.ts

```text
packages/ng-core/src/id/component-id-generator.ts: export class ComponentIdGenerator {
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Component id generator is present; this record describes the current source without asserting framework parity."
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
