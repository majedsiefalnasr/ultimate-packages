# Z-index hook

ID: reactcore.zindex

Framework: react; availability: public

## Authored interpretation

Hook that sets and clears stacked z-index values using named bucket bases.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports useZIndex and Z_INDEX_BUCKETS (modal 1100, overlay 1000, menu 1000, tooltip 1100, toast 1200). set ignores null elements and accepts an optional base override.

## Public exports

@ultimate/react-core#useZIndex
@ultimate/react-core#Z_INDEX_BUCKETS

## Owned source and evidence

packages/react-core/src/zindex/index.ts
packages/react-core/src/zindex/use-z-index.ts

```text
packages/react-core/src/zindex/use-z-index.ts: export function useZIndex(): {
packages/react-core/src/zindex/use-z-index.ts: export const Z_INDEX_BUCKETS = {
```

## Relationships

package.ultimate.uix-utils.zindex (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Z-index hook is present; this record describes the current source without asserting framework parity."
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
