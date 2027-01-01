# Base directive factory

ID: vuecore.directive

Framework: vue; availability: public

## Authored interpretation

Factory that wraps mounted, updated and unmounted hooks into a Vue object directive with a simplified binding.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports createDirective and the types DirectiveBinding and DirectiveInstanceOptions. The simplified binding exposes value, oldValue and modifiers.

## Public exports

@ultimate/vue-core#createDirective
@ultimate/vue-core#DirectiveBinding
@ultimate/vue-core#DirectiveInstanceOptions

## Owned source and evidence

packages/vue-core/src/directive/index.ts
packages/vue-core/src/directive/base-directive.ts

```text
packages/vue-core/src/directive/base-directive.ts: export function createDirective<TValue = unknown>(
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Base directive factory is present; this record describes the current source without asserting framework parity."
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
