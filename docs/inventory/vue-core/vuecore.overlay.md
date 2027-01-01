# Portal component

ID: vuecore.overlay

Framework: vue; availability: public

## Authored interpretation

Teleport based component that renders slot content into a target or inline.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports Portal (registered as UPortal) and the type PortalProps (appendTo, disabled). appendTo defaults to body; self or disabled renders inline; nothing renders until mounted on the client.

## Public exports

@ultimate/vue-core#Portal
@ultimate/vue-core#PortalProps

## Owned source and evidence

packages/vue-core/src/overlay/index.ts
packages/vue-core/src/overlay/portal.ts

```text
packages/vue-core/src/overlay/portal.ts: export const Portal = defineComponent({
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Portal component is present; this record describes the current source without asserting framework parity."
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
