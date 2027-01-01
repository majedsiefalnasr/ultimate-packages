# Metadata registry — ticket #153

This is a bounded, source-backed inventory of `@ultimate/component-metadata`: the registry of populated product component metadata records (including Button, Checkbox, Dialog, Menu, Paginator, Scroller, Steps, Table and Tooltip) and its validation, API drift, source mapping, exclusion, docs generation and coverage tooling. The registry contains 107 records: 9 are individually described and 98 additional records are grouped under `metadata.additional-records` (ownership, single export declaration, `SCHEMA_VERSION` import and `ALL_COMPONENTS` membership verified against current source; full field-by-field parity against framework sources was not re-read in this pass). The records are treated as a hand-maintained description of source rather than as superior to it. It describes current source and package configuration only, makes no framework parity claims and does not assert platform-wide completeness. Source facts were re-read at `f3918c3b79710309009e0d41bd13a1939765031d`; the structured input and generated views account for 115 files under `packages/component-metadata/src` and `packages/component-metadata/scripts` (114 owned across 15 inventory records plus 1 explicit file disposition, `scripts/rename-dts.mjs`) and 1 named root export identity. `packages/component-metadata/test` lies outside the inventoried roots. See the [generated index](index.md), [scoped validation](validation.md), and [structured input](../../../scripts/inventory/metadata-registry.json).

## Package availability

The package declares a single `"."` export (types, import and default point at `./dist/index.*`) built by tsup from `src/index.ts`; there are no subpaths and `sideEffects` is `false`. The only root export identity is `ALL_COMPONENTS` (`ComponentMetadata[]`, owned by `metadata.root`). The 107 record constants and every script export are not reachable from the package root. The scripts are wired as package scripts `validate`, `drift:check`, `docs:generate` and `coverage:report`. Installed or published package resolution was not exercised.

## Interface summary

- Registry (`metadata.root`): `ALL_COMPONENTS`, containing 107 records in alphabetical order (`ACCORDION_METADATA` through `TRI_STATE_CHECKBOX_METADATA`).
- Records (`metadata.button` … `metadata.tooltip`): one `<NAME>_METADATA: ComponentMetadata` constant each, internal to the package, with Angular, React and Vue API facts. Categories: Button `Primitive`, Checkbox `Form`, Dialog and Tooltip `Overlay`, Menu and Steps `Navigation`, Paginator, Scroller and Table `Data`.
- Additional records (`metadata.additional-records`): 98 additional `<NAME>_METADATA: ComponentMetadata` constants, each importing `SCHEMA_VERSION` and included in `ALL_COMPONENTS`.
- Validation (`metadata.validate`): runs `validateComponentMetadata` for every record against the built `dist` output.
- Drift (`metadata.drift`): `scripts/check-api-drift.mjs` exports 13 helpers (including `REPO_ROOT`, `FRAMEWORKS`, `NATIVE_EVENT_PASSTHROUGH` and `runDriftCheck`), extracts framework source names (disambiguating multi-`*Props` React files and treating non-callable `on*` members as props), compares them with records, applies `scripts/source-map.json` (107 entries: 81 `ng/react/vue`, 7 `ng/vue`, 7 `react`, 5 `vue`, 4 `ng`, 3 `react/vue`) and the three entries of `scripts/drift-exclusions.json` (Dialog vue `after-hide`, Scroller react `contentTemplate`, Table vue `update:selection`).
- Docs generation (`metadata.docs`): `scripts/generate-api-docs.mjs` exports `renderApiPage`, `apiPagePath`, `plannedPages` and `syncApiPages`, and supports `--check`.
- Coverage tooling (`metadata.coverage`): `scripts/coverage-report.mjs` exports 11 helpers (including `REPO_ROOT`, `FRAMEWORKS`, `NON_COMPONENT_SUBPATHS`, `coverageReport` and `runCoverageReport`), exiting 0 in default report mode unless `--enforce` is passed.
- `scripts/rename-dts.mjs` is an explicit disposition (build tooling that renames emitted `.d.ts`/`.d.ts.map` files to `.d.mts`/`.d.mts.map`).

## Source observations retained without repair

- All four CLI scripts (`scripts/validate-all.mjs`, `scripts/check-api-drift.mjs`, `scripts/generate-api-docs.mjs`, `scripts/coverage-report.mjs`) import `ALL_COMPONENTS` from `../dist/index.mjs` when run directly, so all four require a prior build and cannot run against source alone.
- Drift detection compares names only; types, defaults and descriptions in records are not checked against source.
- Three framework API items are deliberately unmodeled and recorded as exclusions rather than modeled.
- In `scripts/drift-exclusions.json`, the `Scroller` react `contentTemplate` exclusion cites `packages/component-metadata/src/records/scroller.ts:79-91`, which is stale: lines 79-91 now define `id`, `style` and `styleClass` props rather than the `contentTemplate` rationale comment.
- Record files carry long header comments asserting ground truth from framework sources; those comments are not evidence and were not re-verified here.
- The registry depends on `@ultimate/component-schema` at runtime for the version constant and at build time for types.

## Relationships

The schema contract and validator come from `@ultimate/component-schema` (#152, `package.ultimate.component-schema.root`), referenced by identity. Record source maps point at framework packages (`packages/ng`, `packages/react`, `packages/vue`); those components belong to other inventories. Prime-related references, where present, are neutral.

## Verification and CI

- Regenerate with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/metadata-registry.json --out docs/inventory/metadata-registry`.
- Product behavior, validate, drift, docs and coverage scripts were not run, per the documentation-only scope. Test files exist under `packages/component-metadata/test`, but their presence is not a result. No product code was changed.
- The workflow `.github/workflows/ci.yml` gates `build`, `typecheck`, `validate`, `drift:check`, `docs:generate -- --check`, `coverage:report` and `test` on `steps.classify.outputs.scope != 'docs'`, so they are skipped on the documentation-only path and no execution is claimed. No remote CI result is claimed.
- Check outcomes are in [quality evidence](quality-run.json); regeneration evidence is in [pilot run evidence](pilot-run.json).
