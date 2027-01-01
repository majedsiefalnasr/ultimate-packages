# Scroll lock hook

ID: reactcore.scroll-lock

Framework: react; availability: public

## Authored interpretation

Hook exposing register and unregister functions backed by the shared scroll lock registry.

## Framework surface

See [authored signatures and interpretation](README.md). Root export useScrollLock returning stable register(id) and unregister(id) callbacks.

## Public exports

@ultimate/react-core#useScrollLock

## Owned source and evidence

packages/react-core/src/scroll-lock/index.ts
packages/react-core/src/scroll-lock/use-scroll-lock.ts

```text
packages/react-core/src/scroll-lock/use-scroll-lock.ts: export function useScrollLock(): {
```

## Relationships

package.ultimate.uix-utils.scroll-lock (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Scroll lock hook is present; this record describes the current source without asserting framework parity."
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
