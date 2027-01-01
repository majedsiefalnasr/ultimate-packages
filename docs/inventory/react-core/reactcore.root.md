# React core entry

ID: reactcore.root

Framework: react; availability: internal

## Authored interpretation

The package entry barrel that selects which React core primitives are public.

## Framework surface

See [authored signatures and interpretation](README.md). src/index.ts star re-exports twelve modules (base, config, confirmation, escape, focus-trap, hooks, icons, motion, overlay, scroll-lock, styling, zindex). Availability is internal because the barrel owns no export identities; the identities it forwards are attributed to the module records.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/react-core/src/index.ts

```text
packages/react-core/src/index.ts: export * from "./base";
packages/react-core/src/index.ts: export * from "./zindex";
packages/react-core/src/index.ts: export * from "./config";
```

## Relationships

reactcore.base
reactcore.confirmation
reactcore.escape
reactcore.focus-trap
reactcore.hooks
reactcore.icons
reactcore.motion
reactcore.overlay
reactcore.scroll-lock
reactcore.styling
reactcore.zindex
reactcore.config

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for React core entry is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react-core vitest run; docs-only changes skip product tests. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs). Workflow configuration only, not observed remote CI.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The @ultimate/react-core Vitest suite passed (22 test files, 123 tests). This is the aggregate result for the package.",
    "command": "pnpm --filter @ultimate/react-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 22 passed (22)\nTests 123 passed (123)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-core/product-run.json"
  }
]
```
