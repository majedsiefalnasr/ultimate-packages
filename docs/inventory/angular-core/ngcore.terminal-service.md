# Terminal service

ID: ngcore.terminal-service

Framework: angular; availability: public

## Authored interpretation

Service that relays commands and responses between a terminal component and its host.

## Framework surface

See [authored signatures and interpretation](README.md). Root export UTerminalService with sendCommand and sendResponse, which ignore empty values.

## Public exports

@ultimate/ng-core#UTerminalService

## Owned source and evidence

packages/ng-core/src/terminal-service/index.ts
packages/ng-core/src/terminal-service/terminal-service.ts

```text
packages/ng-core/src/terminal-service/terminal-service.ts: export class UTerminalService {
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Terminal service is present; this record describes the current source without asserting framework parity."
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
