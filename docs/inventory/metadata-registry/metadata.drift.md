# API drift, source mapping and exclusions

ID: metadata.drift

Framework: shared; availability: internal

## Authored interpretation

Tooling that extracts prop and event names from Angular, React and Vue source and compares them with the registry records, with a source map and recorded exclusions.

## Framework surface

See [authored signatures and interpretation](README.md). scripts/check-api-drift.mjs exports REPO_ROOT, FRAMEWORKS, NATIVE_EVENT_PASSTHROUGH, extractApi, extractSources, diffApi, readSourceMap, readExclusions, collectDrift, formatProblem, driftProblems, applyExclusions and runDriftCheck, and runs as drift:check when executed directly (importing ALL_COMPONENTS from ../dist/index.mjs, so it requires a prior build). In React extraction, non-callable on* members are treated as props rather than events and files exporting multiple *Props types are disambiguated by matching u<stem>props. scripts/source-map.json maps 107 components to their framework source files (81 ng/react/vue, 7 ng/vue, 7 react, 5 vue, 4 ng, 3 react/vue). scripts/drift-exclusions.json lists three deliberate exclusions: Dialog vue event after-hide, Scroller react prop contentTemplate (note: its citation packages/component-metadata/src/records/scroller.ts:79-91 is stale and now points to id/style/styleClass props) and Table vue event update:selection. These helpers are script exports, not package root exports.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/component-metadata/scripts/check-api-drift.mjs
packages/component-metadata/scripts/source-map.json
packages/component-metadata/scripts/drift-exclusions.json

```text
packages/component-metadata/scripts/check-api-drift.mjs: export function runDriftCheck(
packages/component-metadata/scripts/check-api-drift.mjs: export function applyExclusions(
packages/component-metadata/scripts/source-map.json: "Tooltip": {
packages/component-metadata/scripts/drift-exclusions.json: "name": "after-hide"
```

## Relationships

metadata.root
metadata.docs

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for API drift tooling is present; this record describes the current source without asserting framework parity."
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
