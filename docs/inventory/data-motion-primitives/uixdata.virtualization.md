# Virtualization math

ID: uixdata.virtualization

Framework: shared; availability: public

## Authored interpretation

Framework-neutral windowing, sizing, lazy-range and scroll-position calculations for virtualized scrolling.

## Framework surface

See [authored signatures and interpretation](README.md). Root export of @ultimate/uix-data only (the package declares a single "." export and tsup builds one entry). Runtime functions: calculateNumItemsInViewport(contentSize, itemSize): number (zero-guarded ceil division); calculateLast(first, numItemsInViewport, numToleratedItems, isColumns?): number, whose isColumns parameter is declared but unused; resolveItemSize(itemSize: number | readonly number[], orientation): ScrollerAxisSize (a tuple gives rows = [0] ?? 0 and cols = [1] ?? rows regardless of orientation; a number gives {rows: 0, cols: size} for horizontal and {rows: size, cols: size} otherwise); calculateLazyRange(first, last, count, step): {first, last}, a range clamped to [0, count] and aligned to step when step > 0; calculateScrollInViewPosition(index, itemSize, visibleCount, to?): number, which always aligns the requested item (viewport end for to-end, otherwise viewport start); calculateContentTranslate(first, itemSize, orientation, appendOnly): string, a CSS translate3d value that stays at zero in appendOnly mode. Types: ScrollerOrientation = "vertical" | "horizontal" | "both" and ScrollerAxisSize { rows: number; cols: number }. calculateLast does not clamp against the collection length.

## Public exports

@ultimate/uix-data#ScrollerAxisSize
@ultimate/uix-data#ScrollerOrientation
@ultimate/uix-data#calculateContentTranslate
@ultimate/uix-data#calculateLast
@ultimate/uix-data#calculateLazyRange
@ultimate/uix-data#calculateNumItemsInViewport
@ultimate/uix-data#calculateScrollInViewPosition
@ultimate/uix-data#resolveItemSize

## Owned source and evidence

packages/uix-data/src/virtualization/index.ts

```text
packages/uix-data/src/virtualization/index.ts: export function calculateNumItemsInViewport(
packages/uix-data/src/virtualization/index.ts: export function calculateLast(
```

## Relationships

uixdata.root

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Virtualization math is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "Product behavior and type tests were not run for this documentation-only inventory; no product source was changed. Test files under packages/uix-data/test exist but their presence is not a passing result."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "command": "node scripts/inventory/pilot.mjs --root . --input scripts/inventory/data-motion-primitives.json --out docs/inventory/data-motion-primitives (run twice; authored README SHA-256 checked before and after)",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Scoped reconciliation passed twice with identical generated views: 11 source files, 40 root export identities, 11 records, no problems; the authored README SHA-256 was unchanged. Cross-scope relationships remain in the pending ledger because the pilot resolves references within one input. Global completeness, installed package resolution, and product behavior are not asserted.",
    "limitations": "Scoped source, export, ownership, evidence and in-scope reference reconciliation only; cross-scope relationships remain pending, and global completeness, installed package resolution and product behavior are not asserted.",
    "run": "docs/inventory/data-motion-primitives/pilot-run.json",
    "behavior": "The scoped inventory reconciles owned source files, named exports, source evidence, ownership, aliases and in-scope references; repeated generation is stable and preserves the authored README hash."
  }
]
```
