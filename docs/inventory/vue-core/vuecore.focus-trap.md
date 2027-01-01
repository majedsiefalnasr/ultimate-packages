# Focus trap directive

ID: vuecore.focus-trap

Framework: vue; availability: public

## Authored interpretation

Directive that inserts hidden sentinels, keeps tab focus inside the host, and restores focus after removal of the focused child.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports focusTrapDirective and the types FocusTrapBindingValue (disabled, autoFocus, autoFocusSelector, firstFocusableSelector, lastFocusableSelector, tabIndex, onFocusIn, onFocusOut), FocusTrapElement and FocusTrapPublicApi (autoFocus). Per-element observer and listener state is kept in a WeakMap; the element exposes $focustrap.autoFocus.

## Public exports

@ultimate/vue-core#focusTrapDirective
@ultimate/vue-core#FocusTrapBindingValue
@ultimate/vue-core#FocusTrapElement
@ultimate/vue-core#FocusTrapPublicApi

## Owned source and evidence

packages/vue-core/src/focus-trap/index.ts
packages/vue-core/src/focus-trap/focus-trap.ts

```text
packages/vue-core/src/focus-trap/focus-trap.ts: export interface FocusTrapBindingValue {
packages/vue-core/src/focus-trap/focus-trap.ts: const stateByElement = new WeakMap<HTMLElement, TrapState>();
```

## Relationships

vuecore.directive
package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Focus trap directive is present; this record describes the current source without asserting framework parity."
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
