# Focus trap directive

ID: vuecore.focus-trap

Framework: vue; availability: public

## Authored interpretation

Directive that inserts hidden sentinels, keeps tab focus inside the host, and restores focus after removal of the focused child.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports focusTrapDirective and the types FocusTrapBindingValue (disabled, autoFocus, autoFocusSelector, firstFocusableSelector, lastFocusableSelector, tabIndex, onFocusIn, onFocusOut), FocusTrapElement and FocusTrapPublicApi (autoFocus). Per-element observer and listener state is kept in a WeakMap.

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
    "state": "not-run",
    "behavior": "Product behavior and type tests were not run for this documentation-only inventory; no product source was changed. Test files beside the sources under packages/vue-core/src exist but their presence is not a passing result."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "command": "node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-core.json --out docs/inventory/vue-core (run twice; authored README SHA-256 checked before and after)",
    "revision": "b771b663b3577147faded76c5720b9768f0c75bf",
    "outcome": "passed",
    "output": "Scoped reconciliation completed with no problems: 59 source files accounted for, 53 root export identities each attributed to one public record, cross-scope references recorded as pending.",
    "limitations": "Scoped source, export, ownership, evidence and in-scope reference reconciliation only; cross-scope relationships remain pending, and global completeness, installed package resolution and product behavior are not asserted.",
    "run": "docs/inventory/vue-core/pilot-run.json",
    "behavior": "The scoped inventory reconciles owned source files, named exports, source evidence, ownership, aliases and in-scope references; repeated generation is stable and preserves the authored README hash."
  }
]
```
