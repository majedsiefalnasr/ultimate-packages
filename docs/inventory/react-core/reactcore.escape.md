# Escape and display order

ID: reactcore.escape

Framework: react; availability: public

## Authored interpretation

Hooks that register the Escape key handlers with priorities and track display order of visible overlay groups.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports ESCAPE_PRIORITIES (re-exported from @ultimate/uix-utils/escape), useDisplayOrder, useGlobalEscapeKey and the type UseGlobalEscapeKeyOptions. useGlobalEscapeKey registers only while when is true and the secondary priority is defined.

## Public exports

@ultimate/react-core#ESCAPE_PRIORITIES
@ultimate/react-core#useDisplayOrder
@ultimate/react-core#useGlobalEscapeKey
@ultimate/react-core#UseGlobalEscapeKeyOptions

## Owned source and evidence

packages/react-core/src/escape/index.ts
packages/react-core/src/escape/priorities.ts
packages/react-core/src/escape/use-display-order.ts
packages/react-core/src/escape/use-global-escape-key.ts

```text
packages/react-core/src/escape/use-display-order.ts: export function useDisplayOrder(
packages/react-core/src/escape/use-global-escape-key.ts: export function useGlobalEscapeKey({ callback, when, priority }: UseGlobalEscapeKeyOptions): void {
packages/react-core/src/escape/priorities.ts: export { ESCAPE_PRIORITIES } from "@ultimate/uix-utils/escape";
```

## Relationships

package.ultimate.uix-utils.escape (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Escape and display order is present; this record describes the current source without asserting framework parity."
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
