# Vue core entry

ID: vuecore.root

Framework: vue; availability: internal

## Authored interpretation

The package entry barrel that selects which Vue core primitives are public.

## Framework surface

See [authored signatures and interpretation](README.md). src/index.ts star re-exports twelve modules (base, config, directive, escape, focus-trap, icons, motion, overlay, scroll-lock, service, styling, zindex). Availability is internal because the barrel owns no export identities; the identities it forwards are attributed to the module records.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/vue-core/src/index.ts

```text
packages/vue-core/src/index.ts: export * from "./base";
packages/vue-core/src/index.ts: export * from "./zindex";
```

## Relationships

vuecore.base
vuecore.directive
vuecore.escape
vuecore.focus-trap
vuecore.icons
vuecore.motion
vuecore.overlay
vuecore.scroll-lock
vuecore.service
vuecore.styling
vuecore.zindex
vuecore.config

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Vue core entry is present; this record describes the current source without asserting framework parity."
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
