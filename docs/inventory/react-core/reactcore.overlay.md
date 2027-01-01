# Overlay portal and listeners

ID: reactcore.overlay

Framework: react; availability: public

## Authored interpretation

Portal component and a hook that reports outside clicks and viewport changes for overlays.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports Portal, PortalProps, useOverlayListener, UseOverlayListenerOptions and OverlayListenerMeta. Portal renders nothing until mounted on the client and defaults to document.body; appendTo accepts an element, a function or self. useOverlayListener returns [bind, unbind] and binds only document click (reporting type "outside") and window resize (reporting type "resize"). Observation: OverlayListenerMeta.type also includes "orientationchange" and "scroll", but neither listener is bound or emitted.

## Public exports

@ultimate/react-core#Portal
@ultimate/react-core#PortalProps
@ultimate/react-core#useOverlayListener
@ultimate/react-core#UseOverlayListenerOptions
@ultimate/react-core#OverlayListenerMeta

## Owned source and evidence

packages/react-core/src/overlay/index.ts
packages/react-core/src/overlay/portal.tsx
packages/react-core/src/overlay/use-overlay-listener.ts

```text
packages/react-core/src/overlay/portal.tsx: export function Portal({
packages/react-core/src/overlay/use-overlay-listener.ts: export function useOverlayListener({
```

## Relationships

reactcore.hooks

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Overlay portal and listeners is present; this record describes the current source without asserting framework parity."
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
