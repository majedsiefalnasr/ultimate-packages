# Metadata registry

ID: metadata.root

Framework: shared; availability: public

## Authored interpretation

The package entry that exposes the registry array of populated product component metadata records.

## Framework surface

See [authored signatures and interpretation](README.md). src/index.ts imports 107 record constants (plus the ComponentMetadata type) and exports them in ALL_COMPONENTS: ComponentMetadata[] in alphabetical order (ACCORDION_METADATA through TRI_STATE_CHECKBOX_METADATA). Nine are separately described in this inventory and 98 are grouped under metadata.additional-records for source ownership, export and membership checks. ALL_COMPONENTS is the only root export identity; the individual record constants are not exported from the root.

## Public exports

@ultimate/component-metadata#ALL_COMPONENTS

## Owned source and evidence

packages/component-metadata/src/index.ts

```text
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/component-metadata/src/index.ts: import { TOOLTIP_METADATA } from "./records/tooltip";
```

## Relationships

metadata.button
metadata.checkbox
metadata.dialog
metadata.menu
metadata.paginator
metadata.scroller
metadata.table
metadata.tooltip
package.ultimate.component-schema.root (pending cross-batch)
metadata.steps
metadata.additional-records

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Metadata registry is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "Product behavior and type tests were not run for this documentation-only inventory; no product source was changed. Test files under packages/component-metadata/test exist but their presence is not a passing result."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes. The metadata drift check, API docs check and coverage report steps in the same workflow are skipped on that path, so none of them is claimed as exercised.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "command": "node scripts/inventory/pilot.mjs --root . --input scripts/inventory/metadata-registry.json --out docs/inventory/metadata-registry",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Scoped reconciliation completed with no problems: 115 source files under src and scripts accounted for (114 owned across 15 records plus 1 explicit disposition), 1 root export identity attributed to metadata.root, cross-scope references recorded as pending.",
    "limitations": "Scoped source, export, ownership, evidence and in-scope reference reconciliation only; cross-scope relationships remain pending, and global completeness, installed package resolution and product behavior are not asserted.",
    "run": "docs/inventory/metadata-registry/pilot-run.json",
    "behavior": "The scoped inventory reconciles owned source files, named exports, source evidence, ownership, aliases and in-scope references; repeated generation is stable and preserves the authored README hash."
  }
]
```
