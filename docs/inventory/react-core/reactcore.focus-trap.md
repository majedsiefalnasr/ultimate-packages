# Focus trap component

ID: reactcore.focus-trap

Framework: react; availability: public

## Authored interpretation

Component that wraps children with hidden sentinel elements to wrap keyboard focus at configured boundaries, supports outside-entry redirection, and optionally auto-focuses on mount.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports FocusTrap, FocusTrapProps and FocusTrapHandle (props, getInk, getTarget). FocusTrapProps includes children, autoFocus, disabled, autoFocusSelector, firstFocusableSelector, lastFocusableSelector and tabIndex. Hidden focusable elements are excluded through the u-hidden-focusable selector.

## Public exports

@ultimate/react-core#FocusTrap
@ultimate/react-core#FocusTrapProps
@ultimate/react-core#FocusTrapHandle

## Owned source and evidence

packages/react-core/src/focus-trap/index.ts
packages/react-core/src/focus-trap/focus-trap.tsx

```text
packages/react-core/src/focus-trap/focus-trap.tsx: export const FocusTrap = React.forwardRef<FocusTrapHandle, FocusTrapProps>(
packages/react-core/src/focus-trap/focus-trap.tsx: export interface FocusTrapHandle {
packages/react-core/src/focus-trap/focus-trap.tsx: export interface FocusTrapProps {
```

## Relationships

reactcore.hooks
package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Focus trap component is present; this record describes the current source without asserting framework parity."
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
