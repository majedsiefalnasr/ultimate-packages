# Lifecycle, event, resize and merge-props hooks

ID: reactcore.hooks

Framework: react; availability: public

## Authored interpretation

General-purpose hooks for mount, unmount and update effects, previous value, event and resize listeners, and merging prop sets.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports useMergeProps, useMountEffect, useUnmountEffect, useUpdateEffect, usePrevious, useEventListener, UseEventListenerOptions and useResizeListener. useEventListener returns a [bind, unbind] pair and binds only once; useResizeListener is a window resize wrapper; useMergeProps concatenates className and chains on* handlers.

## Public exports

@ultimate/react-core#useMergeProps
@ultimate/react-core#useMountEffect
@ultimate/react-core#useUnmountEffect
@ultimate/react-core#useUpdateEffect
@ultimate/react-core#usePrevious
@ultimate/react-core#useEventListener
@ultimate/react-core#UseEventListenerOptions
@ultimate/react-core#useResizeListener

## Owned source and evidence

packages/react-core/src/hooks/index.ts
packages/react-core/src/hooks/use-event-listener.ts
packages/react-core/src/hooks/use-merge-props.ts
packages/react-core/src/hooks/use-mount-effect.ts
packages/react-core/src/hooks/use-previous.ts
packages/react-core/src/hooks/use-resize-listener.ts
packages/react-core/src/hooks/use-unmount-effect.ts
packages/react-core/src/hooks/use-update-effect.ts

```text
packages/react-core/src/hooks/use-event-listener.ts: export function useEventListener({
packages/react-core/src/hooks/use-merge-props.ts: export function useMergeProps()
packages/react-core/src/hooks/use-mount-effect.ts: export function useMountEffect(effect: () => void): void {
packages/react-core/src/hooks/use-previous.ts: export function usePrevious<T>(value: T): T | undefined {
packages/react-core/src/hooks/use-update-effect.ts: export function useUpdateEffect(effect: () => void, deps: unknown[]): void {
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Lifecycle, event, resize and merge-props hooks is present; this record describes the current source without asserting framework parity."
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
