# Angular core entry

ID: ngcore.root

Framework: angular; availability: internal

## Authored interpretation

The package entry barrel that selects which core primitives are public.

## Framework surface

See [authored signatures and interpretation](README.md). src/index.ts star re-exports fifteen modules (basecomponent, base-editable-holder, base-input, overlay, focus-trap, config, bind, icons, api, id/component-id-generator, model-holder, confirmation, dialog-service, terminal-service, toast-service). packages/ng-core/package.json has no exports map and points main and module at the ng-packagr bundle. Availability is recorded as internal because this barrel owns no export identities of its own; the identities it forwards are attributed to the module records that define them.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/ng-core/src/index.ts

```text
packages/ng-core/src/index.ts: export * from "./basecomponent";
packages/ng-core/src/index.ts: export * from "./toast-service";
```

## Relationships

ngcore.basecomponent
ngcore.model-holder
ngcore.base-editable-holder
ngcore.base-input
ngcore.overlay
ngcore.focus-trap
ngcore.config
ngcore.bind
ngcore.icons
ngcore.api
ngcore.id
ngcore.confirmation
ngcore.dialog-service
ngcore.terminal-service
ngcore.toast-service

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Angular core entry is present; this record describes the current source without asserting framework parity."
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
