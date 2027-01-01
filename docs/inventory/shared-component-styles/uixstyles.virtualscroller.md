# Virtual scroller styles

ID: uixstyles.virtualscroller

Framework: shared; availability: public

## Authored interpretation

Shared CSS for virtual scroller layout, scrolling, and loader.

## Framework surface

See [authored signatures and interpretation](README.md). The module exports one named string constant, style, a CSS template (/*css*/) with 5 embedded dt('...') design-token placeholders and no imports or runtime logic. It is available at the subpath @ultimate/uix-styles/virtualscroller only (it is not re-exported from the package root). Defines layout and scrolling selectors (.u-scroller, .u-scroller-content, .u-scroller-spacer, .u-scroller-loading > .u-scroller-content, .u-scroller-content-loading, .u-scroller-inline .u-scroller-content, .u-scroller-horizontal > .u-scroller-content, .u-scroller-row) plus loader selectors (.u-scroller-loader, .u-scroller-loader-mask, .u-scroller-loading-icon) using virtualscroller.loader.* tokens.

## Public exports

@ultimate/uix-styles/virtualscroller#style

## Owned source and evidence

packages/uix-styles/src/virtualscroller/index.ts

```text
packages/uix-styles/src/virtualscroller/index.ts: export const style = /*css*/ `
packages/uix-styles/src/virtualscroller/index.ts: .u-scroller-loader {
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Virtual scroller styles is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "Product behavior and snapshot tests were not run for this documentation-only inventory; no product source was changed. Test files under packages/uix-styles/test exist but their presence is not a passing result."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "command": "node scripts/inventory/pilot.mjs --root . --input scripts/inventory/shared-component-styles.json --out docs/inventory/shared-component-styles (run twice; authored README SHA-256 checked before and after)",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Scoped reconciliation passed twice with identical generated views: 46 source files, 46 named export identities, 45 records, no problems; the authored README SHA-256 was unchanged. Cross-scope relationships remain in the pending ledger because the pilot resolves references within one input. Global completeness, installed package resolution, and product behavior are not asserted.",
    "limitations": "Scoped source, export, ownership, evidence and in-scope reference reconciliation only; cross-scope relationships remain pending, and global completeness, installed package resolution and product behavior are not asserted.",
    "run": "docs/inventory/shared-component-styles/pilot-run.json",
    "behavior": "The scoped inventory reconciles owned source files, named exports, source evidence, ownership, aliases and in-scope references; repeated generation is stable and preserves the authored README hash."
  }
]
```
