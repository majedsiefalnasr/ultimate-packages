# Scroll lock composable

ID: vuecore.scroll-lock

Framework: vue; availability: public

## Authored interpretation

Composable exposing register and unregister backed by the shared scroll lock registry.

## Framework surface

See [authored signatures and interpretation](README.md). Root export useScrollLock returning register(id) and unregister(id).

## Public exports

@ultimate/vue-core#useScrollLock

## Owned source and evidence

packages/vue-core/src/scroll-lock/index.ts
packages/vue-core/src/scroll-lock/use-scroll-lock.ts

```text
packages/vue-core/src/scroll-lock/use-scroll-lock.ts: export function useScrollLock(): {
```

## Relationships

package.ultimate.uix-utils.scroll-lock (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Scroll lock composable is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The Vue core package unit tests passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "26 test files passed; 163 tests passed.",
    "limitations": "Vitest/jsdom execution only; jsdom logged CSS stylesheet parse warnings. No browser or installed-package verification.",
    "run": "docs/inventory/vue-core/product-run.json"
  },
  {
    "state": "verified",
    "behavior": "Vue core package typecheck passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core typecheck",
    "output": "vue-tsc --noEmit; exit code 0.",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "limitations": "Package typecheck only.",
    "run": "docs/inventory/vue-core/typecheck-run.json"
  }
]
```
