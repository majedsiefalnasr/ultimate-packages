# GAP-094 B02 evidence — MeterGroup, OverlayBadge, ProgressBar, Skeleton, Toast (#358)

**Date:** 2027-01-02. **Base:** `9edf39c054d59da9d1c46940338ac84ccffc9a2d`, matching `origin/docs/349-provenance-backfill` after fetch. Child branch `docs/358-provenance-b02`, initially clean and without an upstream. **Status:** Gate 1 evidence independently reviewed and owner decisions recorded; Gate 2 and Gate 3 results are at the end.

## Baseline and method

- Authority: [approved plan](2027-01-02-gap-094-backfill-plan.md) Gates 1–3, [ADR-062/064/065/072](../DECISIONS.md), [PROVENANCE.md](../PROVENANCE.md), and the [B01 record](2027-01-02-gap-094-backfill-b01-evidence.md), including its owner decision on retained multi-prop declarations.
- Membership: 19 paths in `known-missing.json` (ng 6, react 5, vue 8), none with a manifest entry at base. Overall debt 386 (ng 96, react 133, vue 157). `pnpm run provenance:validate` exited 1 with 386 missing paths and no other problem; the ratchet run against `origin/docs/349-provenance-backfill` passed with 386 remaining.
- Production/excluded snapshot of the 12 watched packages (same serialization as B01): SHA-256 `574aedfe0b2abd583f8179c6c72f08100c36db3785e23c666fcfbf7f89c00df3`, identical to the B01 baseline.
- `pnpm run vendor:fetch -- primeng primevue primereact @primeuix/utils @primeuix/styled @primeuix/styles @primeuix/motion @primeuix/themes` under Node 24.15.0 (the first attempt failed on a `primereact-10.9.9.tar.gz.part` ENOENT; the retry succeeded). All eight archives were independently rehashed and match `docs/architecture/checksums.json`. Selected members were extracted into an isolated directory and only read.

| Archive          | Version | Verified SHA-256                                                   |
| ---------------- | ------- | ------------------------------------------------------------------ |
| primeng          | 21.1.9  | `1e8c92cd663d5e36b0edd967177eb0a1302b760403d51d6c9ad3492a8c0a640c` |
| primevue         | 4.5.5   | `f34c320efa3cab3f4f5dc2ace0e6159b61d4dda3af9176ee090da4ef199b546d` |
| primereact       | 10.9.9  | `9598e1e3709641b13111a0b222db1430160ae47c08277d2037520482e0e78ecf` |
| @primeuix/utils  | 0.7.2   | `ed1e149a417156fc2a670fdd206609c2a48f7df050fdb75e4d9684a4d5adda9b` |
| @primeuix/styled | 0.7.4   | `d2c73f64b0cdb7a9f4f3374fd2ae388f2f5a966757e3b891b4e7ccc57fbef43d` |
| @primeuix/styles | 2.0.3   | `e4f6ef614d2412c223560403c8b0c1bebe6ab07d8242470572310f3e23423403` |
| @primeuix/motion | 0.0.10  | `24f98f141735c0d8835e2027ea87c42bfc2757d9940992c594583fbc549c62d3` |
| @primeuix/themes | 2.0.3   | `e8989698e5f5036767c4fecb93e09c8bb8681d479d95bee86b2254f27fd10e99` |

Notation: destinations are relative to `packages/<framework>/src/`. `NG:` = PrimeNG `packages/primeng/src/`; `R:` = PrimeReact `components/lib/`; `V:` = PrimeVue `packages/primevue/src/`.

## Governing lineage records

Retired records are readable with `git show <commit>:<path>`.

- **C1:** Phase C Batch 1 spec `docs/superpowers/specs/2026-09-17-phase-c-batch-1-migration-design.md` (same blob at `b8e89232`, `5f1ddb8b`, `be9f35e4`) and plan `docs/superpowers/plans/2026-09-17-phase-c-batch-1-migration-implementation.md`. Spec §3.0 line 54 (Vue Badge unblocks OverlayBadge), §3.2 line 85 (OverlayBadge; React excluded, Vue sequenced after infrastructure), §3.4 line 99 (MeterGroup, ProgressBar, Skeleton), line 107 (Toast), §10 line 207 (pinned archives). Plan lines 18 and 99 (per-component file pattern, including the barrel), line 196 (OverlayBadge: Angular, Vue), lines 220, 222, 226, 235 (MeterGroup, ProgressBar, Skeleton, Toast).
- **Later changes:** `09a1debf` / `ddcb2552` (GAP-064 G3-A, component key `metergroup` / `overlaybadge`); `f146ea8c`, `145ca818`, `ec3112f3` (GAP-082 typed Vue props); `ecdbf793` (GAP-092, formatting only for these files); `122908e6` (#202, ADR-088: `UBadgeDirective` export moved to the OverlayBadge barrel; PROVENANCE.md #202 section); `60b27240`, `25bd74ae` (#263: MeterGroup parity; `docs/architecture/research/phase4/batch1/metergroup-ticket-263.md`, PROVENANCE.md "L0b MeterGroup source disclosure").

## Destination evidence (19 files)

### Barrels (14 files)

Every barrel is a named re-export of local Ultimate modules. None retains upstream re-export syntax or structure; only the component entry identity and public names are shared. All are **REFERENCE**, `reimplemented-with-reference`.

- Angular counterparts are `NG:<name>/public_api.ts` (wildcard re-exports of types, component and style module; OverlayBadge has no types line), named by the sibling `ng-package.json` `entryFile`.
- React and Vue counterparts are `<name>/package.json` (built `main`/`module`/`types` for React, SFC entry for Vue). There is no component-local upstream `index` module.

| Destination                   | Adding / later commits | Current content vs counterpart                                                                                                                                                                                                                            |
| ----------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ng `meter-group/index.ts`     | `5f1ddb8b`             | Named `UMeterGroup` and type `UMeterItem` vs `NG:metergroup/public_api.ts`.                                                                                                                                                                               |
| ng `overlay-badge/index.ts`   | `b8e89232`, `122908e6` | Named `UOverlayBadge` and `UBadgeDirective` vs `NG:overlaybadge/public_api.ts`. `NG:badge/public_api.ts` also compared: wildcard only, names no directive; the directive itself already has a COPY row for `badge-directive.ts`, so no second barrel row. |
| ng `progress-bar/index.ts`    | `5f1ddb8b`             | Named `UProgressBar` vs `NG:progressbar/public_api.ts`.                                                                                                                                                                                                   |
| ng `skeleton/index.ts`        | `be9f35e4`             | Named `USkeleton` vs `NG:skeleton/public_api.ts`.                                                                                                                                                                                                         |
| ng `toast/index.ts`           | `be9f35e4`             | Named `UToast` vs `NG:toast/public_api.ts`.                                                                                                                                                                                                               |
| react `meter-group/index.ts`  | `5f1ddb8b`, `60b27240` | Named component and five types vs `R:metergroup/package.json`; `metergroup.d.ts` declares no barrel.                                                                                                                                                      |
| react `progress-bar/index.ts` | `5f1ddb8b`             | Named component and props type vs `R:progressbar/package.json`.                                                                                                                                                                                           |
| react `skeleton/index.ts`     | `be9f35e4`             | Named component and props type vs `R:skeleton/package.json`.                                                                                                                                                                                              |
| react `toast/index.ts`        | `be9f35e4`             | Named component and three types vs `R:toast/package.json`.                                                                                                                                                                                                |
| vue `meter-group/index.ts`    | `5f1ddb8b`             | `UMeterGroup` default re-export and Ultimate factory vs `V:metergroup/package.json`.                                                                                                                                                                      |
| vue `overlay-badge/index.ts`  | `b8e89232`             | `UOverlayBadge` default re-export vs `V:overlaybadge/package.json`.                                                                                                                                                                                       |
| vue `progress-bar/index.ts`   | `5f1ddb8b`             | `UProgressBar` and Ultimate factory vs `V:progressbar/package.json`.                                                                                                                                                                                      |
| vue `skeleton/index.ts`       | `be9f35e4`             | `USkeleton` default re-export vs `V:skeleton/package.json`.                                                                                                                                                                                               |
| vue `toast/index.ts`          | `be9f35e4`             | `UToast` and Ultimate factory vs `V:toast/package.json`.                                                                                                                                                                                                  |

### MeterGroup implementation and OverlayBadge base (5 files)

All five destinations are **COPY**, `adapted`. Per-source rows are listed under "Proposed manifest rows".

**ng `meter-group/meter-group.ts`** (`5f1ddb8b`; `09a1debf`, `ecdbf793`, `60b27240`, `25bd74ae`; C1, #263)

- `NG:metergroup/metergroup.ts` (`MeterGroupLabel` and `MeterGroup`): retained input defaults (lines 138–163), `ContentChild` names with `descendants: false` (181–213), `percent()` including the `max === min` guard (269–276), `percentValue()` (278–280), `totalPercent()` (290–295), `percentages()` (297–311), `setAttrs(ptms(['host', 'root']))` (227–229), vertical height (237–241), and the legend/meter markup. Changed: label list folded into one standalone component, signals, Ultimate bases and names. COPY.
- `NG:types/metergroup/metergroup.types.ts`: `UMeterItem` retains the `label?`, `color?`, `value`, `icon?` members of `MeterItem` (line 162 onward); `value` is required. Multiple retained declarations, so COPY under the B01 owner decision.

**react `meter-group/meter-group.tsx`** (same history)

- `R:metergroup/MeterGroup.js`: percentage accumulation (24–30), clamped `calculatePercentage`, root `role="meter"` and aria attributes, start/meters/end/label ordering, `ptm` keys and custom-render contexts. COPY.
- `R:metergroup/MeterGroupBase.js`: retained `defaultProps` values (81–90: `min` 0, `max` 100, `orientation`, `labelPosition`, `labelOrientation`). The CSS and class resolver in that file are not in this destination. COPY.
- `R:metergroup/metergroup.d.ts`: `UMeterGroupProps` and the content options retain the `MeterGroupProps` and `CustomRenderProps` members (lines 80–84 and 90–163) with the same unions; `value` renames `values`. COPY.
- `NG:metergroup/metergroup.ts` line 270: the `max === min` → 100 guard has no PrimeReact counterpart. One standard comparison stating equivalent behavior, added in `5f1ddb8b` together with the Angular port. REFERENCE; it does not change the destination class.

**vue `meter-group/BaseMeterGroup.ts`** (`5f1ddb8b`; `f146ea8c`, `145ca818`, `ddcb2552`, `ecdbf793`, `60b27240`, `25bd74ae`)

- `V:metergroup/BaseMeterGroup.vue`: the same six props with the same types and defaults (line 8 onward), except `value` defaults to `[]` rather than `null` and is typed readonly. COPY.

**vue `meter-group/MeterGroup.vue`** (`5f1ddb8b`; `ecdbf793`, `60b27240`, `25bd74ae`)

- `V:metergroup/MeterGroup.vue`: retained template structure and slots, `percent`, `roundedPercent`, meter style and `totalPercent`/`percentages` computations. Changed: upstream's rounded `percentValue` is split into an unrounded `percentValue` for segment geometry and `roundedPercentValue` for labels. COPY.
- `V:metergroup/MeterGroupLabel.vue`: its `ol`/`li`/icon/marker/text markup is folded into the same SFC. COPY.
- `NG:metergroup/metergroup.ts` line 270: same zero-range guard as React, absent from PrimeVue. REFERENCE.

**vue `overlay-badge/BaseOverlayBadge.ts`** (`b8e89232`; `f146ea8c`, `ec3112f3`, `ddcb2552`, `ecdbf793`)

- `V:badge/BaseBadge.vue` (lines 9–20): `value`, `severity`, `size` retained with the same types and `null` defaults. Three retained declarations, so COPY under the B01 owner decision, which covered these same three props. The doc comment's "Option B" wording is historical and does not decide the class (ADR-064).
- `V:overlaybadge/BaseOverlayBadge.vue` was compared: it declares no props (`extends: Badge`, style, provide). Only the component identity is shared; no row.

## Source-boundary screening

None of the 19 files is a style module or contains a theme declaration. The only style values in the three MeterGroup renderers are bindings of the item's own `color` and computed width/height, all present in the in-boundary component sources. No colour, size or token literal occurs, so ADR-064 theme screening finds no distinctive value or combination. No ADR-065 exception is needed.

## Proposed manifest rows (Gate 2)

25 rows for 19 destinations: 9 COPY, 16 REFERENCE (ng 7, react 8, vue 10).

| Destination (`packages/…`)                  | `originalPath`                                              | Class / status                           |
| ------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| `ng/src/meter-group/index.ts`               | `packages/primeng/src/metergroup/public_api.ts`             | REFERENCE / reimplemented-with-reference |
| `ng/src/meter-group/meter-group.ts`         | `packages/primeng/src/metergroup/metergroup.ts`             | COPY / adapted                           |
| `ng/src/meter-group/meter-group.ts`         | `packages/primeng/src/types/metergroup/metergroup.types.ts` | COPY / adapted                           |
| `ng/src/overlay-badge/index.ts`             | `packages/primeng/src/overlaybadge/public_api.ts`           | REFERENCE / reimplemented-with-reference |
| `ng/src/progress-bar/index.ts`              | `packages/primeng/src/progressbar/public_api.ts`            | REFERENCE / reimplemented-with-reference |
| `ng/src/skeleton/index.ts`                  | `packages/primeng/src/skeleton/public_api.ts`               | REFERENCE / reimplemented-with-reference |
| `ng/src/toast/index.ts`                     | `packages/primeng/src/toast/public_api.ts`                  | REFERENCE / reimplemented-with-reference |
| `react/src/meter-group/index.ts`            | `components/lib/metergroup/package.json`                    | REFERENCE / reimplemented-with-reference |
| `react/src/meter-group/meter-group.tsx`     | `components/lib/metergroup/MeterGroup.js`                   | COPY / adapted                           |
| `react/src/meter-group/meter-group.tsx`     | `components/lib/metergroup/MeterGroupBase.js`               | COPY / adapted                           |
| `react/src/meter-group/meter-group.tsx`     | `components/lib/metergroup/metergroup.d.ts`                 | COPY / adapted                           |
| `react/src/meter-group/meter-group.tsx`     | `packages/primeng/src/metergroup/metergroup.ts`             | REFERENCE / reimplemented-with-reference |
| `react/src/progress-bar/index.ts`           | `components/lib/progressbar/package.json`                   | REFERENCE / reimplemented-with-reference |
| `react/src/skeleton/index.ts`               | `components/lib/skeleton/package.json`                      | REFERENCE / reimplemented-with-reference |
| `react/src/toast/index.ts`                  | `components/lib/toast/package.json`                         | REFERENCE / reimplemented-with-reference |
| `vue/src/meter-group/BaseMeterGroup.ts`     | `packages/primevue/src/metergroup/BaseMeterGroup.vue`       | COPY / adapted                           |
| `vue/src/meter-group/MeterGroup.vue`        | `packages/primevue/src/metergroup/MeterGroup.vue`           | COPY / adapted                           |
| `vue/src/meter-group/MeterGroup.vue`        | `packages/primevue/src/metergroup/MeterGroupLabel.vue`      | COPY / adapted                           |
| `vue/src/meter-group/MeterGroup.vue`        | `packages/primeng/src/metergroup/metergroup.ts`             | REFERENCE / reimplemented-with-reference |
| `vue/src/meter-group/index.ts`              | `packages/primevue/src/metergroup/package.json`             | REFERENCE / reimplemented-with-reference |
| `vue/src/overlay-badge/BaseOverlayBadge.ts` | `packages/primevue/src/badge/BaseBadge.vue`                 | COPY / adapted                           |
| `vue/src/overlay-badge/index.ts`            | `packages/primevue/src/overlaybadge/package.json`           | REFERENCE / reimplemented-with-reference |
| `vue/src/progress-bar/index.ts`             | `packages/primevue/src/progressbar/package.json`            | REFERENCE / reimplemented-with-reference |
| `vue/src/skeleton/index.ts`                 | `packages/primevue/src/skeleton/package.json`               | REFERENCE / reimplemented-with-reference |
| `vue/src/toast/index.ts`                    | `packages/primevue/src/toast/package.json`                  | REFERENCE / reimplemented-with-reference |

No destination is ORIGINAL and none is held.

## Independent review and owner decisions (Gate 1)

A separate read-only reviewer checked the 19 destinations, their histories, the named upstream files and the theme screen before any manifest edit. It verified membership, debt, histories, spec/plan blobs, row counts and screening, and found no missed upstream source. It required corrections to line references, one plan citation and the unrecorded Vue `percentValue` split; they are applied above. It raised two judgement calls, which the owner decided on 2027-01-02:

1. The React and Vue zero-range guard gets one REFERENCE row each on `NG:metergroup/metergroup.ts`.
2. Retained TypeScript interface members (`metergroup.types.ts`, `metergroup.d.ts`) are COPY, extending the B01 decision made for Vue props.

## Gate 2 result

The 25 rows above were appended (ng 7, react 8, vue 10) for 6, 5 and 8 destinations. Existing entries keep their bytes. Exactly these 19 paths left `known-missing.json`: 386 → 367 (ng 96 → 90, react 133 → 128, vue 157 → 149).

## Gate 3 — Local verification

Under Node 24.15.0, before commit:

- `pnpm run provenance:validate` exited 1 as expected, with exactly the 367 ratchet paths missing and no classifier error.
- `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0, 367 remaining.
- Manifest prefixes equal the base, appended destinations equal removed paths, appended rows match the table above, and ratchet order is unchanged.
- The production/excluded snapshot of all 12 watched packages is identical to the baseline hash.
- `git diff --check` and Prettier check passed on the batch files.
- `pnpm install --frozen-lockfile`, `pnpm run build` and `pnpm run test:scripts` exited 0 (415 passed, 0 failed, 0 skipped).

These are local checks. They do not establish CI results or GAP-094 completion.
