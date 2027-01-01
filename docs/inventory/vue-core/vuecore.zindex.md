# Z-index composable

ID: vuecore.zindex

Framework: vue; availability: public

## Authored interpretation

Composable that sets and clears stacked z-index values by named key.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports useZIndex and Z_INDEX_KEYS (modal, menu, tooltip, overlay). There is no base-value table in this package; baseZIndex is forwarded to ZIndex.set unchanged.

## Public exports

@ultimate/vue-core#useZIndex
@ultimate/vue-core#Z_INDEX_KEYS

## Owned source and evidence

packages/vue-core/src/zindex/index.ts
packages/vue-core/src/zindex/use-z-index.ts

```text
packages/vue-core/src/zindex/use-z-index.ts: export function useZIndex(): {
packages/vue-core/src/zindex/use-z-index.ts: export const Z_INDEX_KEYS = {
```

## Relationships

package.ultimate.uix-utils.zindex (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Z-index composable is present; this record describes the current source without asserting framework parity."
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
