# Performance Baseline

Phase 1 (`UltimateUIX Foundation`) baseline measurements, recorded once at Phase 1 completion for later comparison. Per the Blueprint's performance strategy ("do not optimize based on assumptions; establish benchmarks"), these numbers are not a budget or a CI gate — they are a reference point for Phase 2+.

## Package size

| Package             | dist/ size | dist/ file count | index.mjs gzip size |
| ------------------- | ---------- | ---------------- | ------------------- |
| packages/uix-motion | 33.3 KB    | 3                | 2.05 KB             |
| packages/uix-styled | 111.0 KB   | 3                | 8.10 KB             |
| packages/uix-styles | 14.3 KB    | 6                | 0.65 KB             |
| packages/uix-utils  | 371.7 KB   | 24               | 13.30 KB            |
| packages/uix-data   | 7.0 KB     | 3                | 0.34 KB             |

Measured with `node scripts/provenance/measure-package-size.mjs` against a fresh `pnpm run build` (Node v24.15.0, pnpm 9.6.0).

Note: `packages/uix-data` row measured 2026-09-02 under Node v24.20.0, pnpm 9.6.0 (the four earlier rows unchanged).

## Tree-shaking spot-check

Bundled `@ultimate/uix-utils/classnames` alone via esbuild 0.27.7 (`--bundle --format=esm`): output was `27` lines, containing zero references to `dom`-module-specific functions (`hasClass`, `getScrollableParents`, `blockBodyScroll`) — confirms subpath imports do not pull in unrelated submodules. The bundled output contains only the `classnames`/`cn` implementation.

Note: the brief's alias form (`--alias:@ultimate/uix-utils=<dist>`) does not resolve for a scoped, multi-segment specifier under esbuild's alias substitution — it does not walk the package's `exports` map (`"./*": "./dist/*/index.mjs"`) for subpaths. The check was run with the alias pointed at the resolved subpath file directly (`--alias:@ultimate/uix-utils/classnames=<dist>/classnames/index.mjs`), which is equivalent to how a bundler resolves the subpath export in practice.

## Notes

- No runtime/initialization-cost benchmark is included — these packages have no framework consumer yet (Phase 2+). Re-baseline runtime cost at Phase 2 exit.
- Numbers reflect an unoptimized first build; re-measure after any build-config change in a later phase.

## Phase 2 — UltimateNG

Phase 2 (`UltimateNG` Angular foundation) baseline measurements, recorded once at Phase 2 completion, extending the same `scripts/provenance/measure-package-size.mjs` script used for Phase 1 (its package-discovery filter now matches both `uix*` and `ng*` prefixes, mirroring `scripts/provenance/validate-provenance.mjs`'s `MANIFEST_WATCHED_PREFIXES` pattern). As with Phase 1, these numbers are a reference point, not a budget or CI gate.

### Package size

| Package          | dist/ size | dist/ file count | index.mjs gzip size |
| ---------------- | ---------- | ---------------- | ------------------- |
| packages/ng-core | 105.0 KB   | 6                | 9.91 KB             |
| packages/ng      | 225.8 KB   | 6                | 19.67 KB            |

Measured with `node scripts/provenance/measure-package-size.mjs` against a fresh `pnpm run build` (Node v23.11.0, pnpm 9.6.0). Unlike the tsup-built `uix-*` packages, `ng`/`ng-core` are built by `ng-packagr` in partial-compilation mode and publish their barrel entry as `dist/fesm2022/<package-name>.mjs` (declared via `package.json`'s `module`/`main` fields) rather than `dist/index.mjs`; the script now resolves each package's real entry file from its own `package.json` instead of assuming a fixed path, so both layouts are measured correctly by the same script.

Note: Node v23.11.0 was used for this measurement run (the active environment Node), which differs from Phase 1's Node v24.15.0 — recorded here for the record since the script's own comment cites the Node version used at measurement time; this difference does not affect build output size (`ng-packagr`/`tsup` output is deterministic given identical source and dependency versions).

### Component-creation cost

Measured via a throwaway benchmark (not committed, per the Phase 2 spec) that wrapped `TestBed.createComponent(...)` + `detectChanges()` + `destroy()` in `performance.now()` calls, 100 iterations each, for `UButton` (a simple component with no overlay) and `UDialog` (overlay + focus-trap + motion dependencies), run via `pnpm --filter @ultimate/ng test`:

| Component | mean         | median  | min     | max          |
| --------- | ------------ | ------- | ------- | ------------ |
| UButton   | 0.58–0.63 ms | 0.28 ms | 0.21 ms | 17.1–24.2 ms |
| UDialog   | 0.18–0.19 ms | 0.14 ms | 0.11 ms | 2.0–2.4 ms   |

Two consecutive runs produced consistent medians and minimums (UButton: 0.2876 ms / 0.2755 ms median; UDialog: 0.1385 ms / 0.1377 ms median); the mean and max in both components are dominated by a single first-iteration JIT-warmup outlier (visible only on iteration 1 of each 100-iteration loop), not by a per-component cost difference. Read the median as the representative per-creation cost. Counterintuitively, `UDialog`'s median creation cost measured lower than `UButton`'s across both runs — `UButton` is the first component instantiated in the suite's test file ordering in this benchmark, so its higher mean/max most likely reflects one-time TestBed/Angular DI warmup rather than `UDialog`'s overlay/focus-trap/motion dependencies being cheaper to construct. This ordering effect is a known limitation of this quick, non-isolated benchmark; a rigorous per-component isolation benchmark (separate warm-up phase, randomized order) is out of scope for this measurement-only task.

### Tree-shaking spot-check (Task 17 re-confirmation)

Re-ran `node scripts/provenance/verify-tree-shaking.mjs` against the fresh Phase 2 build: **still fails**, with the same exit code and message recorded in Task 17's report — `[verify-tree-shaking] FAIL: importing only UButton pulled in Dialog-related code`. This is not a regression; it reconfirms Task 17's documented, accepted finding: `ng-packagr`'s partial-compilation output carries no `/* @__PURE__ */` purity annotations on Angular's declared component/factory/directive fields, so a generic bundler (this script uses raw esbuild, not the Angular linker) cannot prove `UDialog`'s class body is safe to eliminate from the single `@ultimate/ng` barrel even when only `UButton` is imported. `sideEffects: true` (set in Task 17) accurately reflects this — it does not claim tree-shaking safety. See Task 17's report for the full root-cause investigation; this task only re-confirms the finding still holds against the current build, it does not attempt to fix it.

### Tree-shaking spot-check (Blueprint Completion re-run, secondary entry points added)

Following Blueprint Completion's addition of 8 real `ng-packagr` secondary entry points (GAP-009/GAP-023 — `packages/ng/{checkbox,paginator,scroller,tooltip,autofocus,badge,fluid,ripple}/ng-package.json`, each with its own `lib.entryFile`, plus a matching per-component `exports` map in `packages/ng/package.json`), `node scripts/provenance/verify-tree-shaking.mjs` was re-run against the new build: **still FAIL** — `[verify-tree-shaking] FAIL: importing only UButton pulled in Dialog-related code — the bundler is not eliminating unused exports from the single @ultimate/ng barrel`. (Re-running this script first required adding a missing `@ultimate/uix-utils/escape` alias entry to the script itself — Blueprint Completion's own WP5/Task 3 added that import to `dialog.ts` and never updated this script, a gap that only surfaced now because this is the first task to re-run it since.) The secondary-entry-point split did not resolve this specific script's failure mode, and could not have: this script only ever exercises the _primary_ `@ultimate/ng` barrel import (`import { UButton } from "@ultimate/ng"`), which is unchanged by this task — `UButton` itself was not made a secondary entry point (see GAP-009's amended entry: `button` is one of 4 composites excluded by an unrelated upstream `ng-packagr` defect). `ng-packagr`'s Angular Package Format output still lacks `/* @__PURE__ */` purity annotations regardless (Task 17's own already-documented, unrelated root cause — only the real Angular linker inside a real application build adds those, which requires GAP-008's still-open real-consumer-app scope). Per-component `exports` subpaths are still added for the 8 leaf components regardless, since they resolve GAP-023's own distinct claim (no per-component subpath exports at all) independently of this script's result, and a consumer importing e.g. `@ultimate/ng/tooltip` directly now reaches a genuinely separate output file rather than the shared barrel — this script does not test that path.

### Notes

- No app in this monorepo consumes `@ultimate/ng`/`@ultimate/ng-core` via normal `node_modules` resolution yet — both the package-size and tree-shaking measurements above reflect the packages' own published `dist/` output, not an application bundle produced through a real Angular CLI build (which would run the Angular linker and could tree-shake differently; see Task 17's report caveat).
- Numbers reflect the current single-barrel-export architecture (Task 12's correction — no per-component subpaths) for the primary entry point. Blueprint Completion added 8 real per-component secondary entry points (`checkbox`, `paginator`, `scroller`, `tooltip`, `autofocus`, `badge`, `fluid`, `ripple`) — see the Blueprint Completion re-run note above; re-baseline after any future change to the package's entry-point structure.

## Phase 3 — UltimateReact

No dedicated narrative section was recorded at Phase 3's own completion (unlike Phase 1/2, which were baselined immediately). Real package-size and coverage measurements for `packages/react-core`/`packages/react` do exist, however — Phase 10 Track B extended `scripts/provenance/measure-package-size.mjs`'s scope from the original `uix*`/`ng*` prefix filter to all 17 publishable packages, so the "Phase 10 — CI/Security/Quality Gates" section below already carries both packages' real numbers as part of that later, broader baseline. See that section's Package size table for `packages/react-core` (67.0 KB dist, 3 files, 6.64 KB gzip) and `packages/react` (370.6 KB dist, 27 files, 10.60 KB gzip), and its Coverage table for `react-core` (89.39%) and `react` (89.69%) — both measured 2026-09-09 against commit `62480b6`. No React-specific tree-shaking spot-check or component-creation-cost benchmark analogous to Phase 2's has been performed; this remains open backlog.

## Phase 4 — UltimateVue

No dedicated narrative section was recorded at Phase 4's own completion. Real package-size and coverage measurements for `packages/vue-core`/`packages/vue` do exist, carried by the same Phase 10 Track B baseline-scope extension described above. See the "Phase 10 — CI/Security/Quality Gates" section below's Package size table for `packages/vue-core` (82.2 KB dist, 3 files, 8.22 KB gzip) and `packages/vue` (643.5 KB dist, 90 files, 19.68 KB gzip), and its Coverage table for `vue-core` (90.59%) and `vue` (92.13%) — both measured 2026-09-09 against commit `62480b6`. No Vue-specific tree-shaking spot-check or component-creation-cost benchmark analogous to Phase 2's has been performed; this remains open backlog.

## Phase 5 — Themes

No dedicated narrative section was recorded at Phase 5's own completion. Real package-size and coverage measurements for `packages/themes` do exist, carried by the same Phase 10 Track B baseline-scope extension described above. See the "Phase 10 — CI/Security/Quality Gates" section below's Package size table for `packages/themes` (110.7 KB dist, 3 files, 5.23 KB gzip), and its Coverage table for `themes` (97.9%) — both measured 2026-09-09 against commit `62480b6`. No Themes-specific tree-shaking spot-check or component-creation-cost benchmark analogous to Phase 2's has been performed; this remains open backlog.

## Phase 10 — CI/Security/Quality Gates

Phase 10 Track B extends `scripts/provenance/measure-package-size.mjs`'s package-discovery scope from the `uix*`/`ng*` prefix filter to an explicit, exhaustive list of all 17 publishable packages, and adds `scripts/provenance/validate-bundle-size.mjs` as a CI gate (R6) enforcing a merge-base-anchored, two-step baseline acceptance lifecycle (see the spec and `task-6-brief.md` for the full design). This table is the gate's baseline of record: `size:validate` reads each row's value at the merge-base commit and fails a source-changing PR whose fresh measurement regresses more than 15% relative to that value.

Real Stage-1 baseline, measured 2026-09-09 against commit `62480b6` (Node v22.22.2, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`.

Re-baselined 2027-01-01 against commit `f3918c3b` (`feat/gap-l0b`, Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`, refreshing the Phase 10 table to the integrated L0b state (#327). The growth below is accepted. Against `origin/develop` four gzip entries exceed the 15% gate: `component-metadata` (10.03 KB → 43.54 KB, +334.1%; metadata records added for every component, #289), `react` (87.16 KB → 125.52 KB, +44.0%) and `vue` (132.3 KB → 163.03 KB, +23.2%; L0b components), and `uix-data` (0.34 KB → 0.80 KB, +135.5%; VirtualScroller work, #278, on a very small entry). `ng` drops from 202.86 KB to 67.58 KB because the old value was recorded before the barrel started re-exporting secondary entries by package specifier (GAP-081, `28e0212e`) and was not refreshed then; this column measures only the barrel file.

Re-baselined row (`component-metadata`), measured 2026-10-21 against commit `a5195a6b` (Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`: the package ships its component records as data, and their source grew from about 85 KB to about 110 KB after the Table, Scroller and Paginator public-API facts were recorded (`320dfc78`, `286eac66`, 2026-10-18; `table.ts` alone grew from about 25 KB to about 42 KB). `index.mjs` gzip went from 7.93 KB to 10.03 KB (+26.5%), past the 15% gate. All other rows are unchanged.

Re-baselined rows (`uix-styled`, `vue-core`), measured 2026-11-22 against commit `d9fef27b` (Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`: the gap-closing Stage 1 foundations (spec #167) grew both barrels past the 15% gate. `uix-styled` gzip went from 8.45 KB to 10.28 KB (+21.7%) and `vue-core` from 8.66 KB to 10.48 KB (+21.0%). For `uix-styled`, measured per source commit, `develop` was already at 9.26 KB (+9.6%) before Stage 1, Stage 1 before ticket #176 reached 10.05 KB, and #176 (shared base module registered by the three cores, ADR-081) added 0.23 KB (+2.3%). The `vue-core` figure was measured only end to end, not per commit. All other rows are unchanged.

Re-baselined row (`ng-core`), measured 2026-11-26 against commit `3cefa218` (Node v24.15.0, pnpm 9.6.0) via a build of `packages/*` and `pnpm run size:measure`: `index.mjs` gzip went from 16.53 KB to 19.18 KB (+16.0%), past the 15% gate. Measured per commit, `develop` (`1e4eab58`) and `feat/gap-l0a` before ticket #206 (`85796708`) were already at 18.96 KB (+14.7%), and #206 (the ColorPicker overlay inputs on `UOverlay`, ADR-104) added 0.22 KB (+1.3 points). The growth up to 18.96 KB was not measured per commit. All other rows are unchanged.

Re-baselined row (`react-core`), measured 2026-11-26 against commit `8bc56f06` (Node v24.15.0, pnpm 9.6.0) via a build of `packages/*` and `pnpm run size:measure`: `index.mjs` gzip went from 6.76 KB to 7.65 KB (+13.1%). The row was still inside the 15% gate. It is re-baselined because the code of ticket #195 (Checkbox, which adds the shared `renderIcon` helper to `react-core` and extends its check icon) measures 7.82 KB (+15.6%) against the old value. Measured per commit, `develop` (`1e4eab58`) and `feat/gap-l0a` before ticket #207 (`77ffe3cd`) were already at 7.60 KB, and #207 added 0.05 KB. The growth up to 7.60 KB was not measured per commit. All other rows are unchanged.

Re-baselined rows (`ng-core`, `react-core`), measured 2026-12-11 against commit `6834abe0` (`develop` after PR #245, Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`: `ng-core` gzip went from 19.18 KB to 20.04 KB (+4.5%), and `react-core` from 7.65 KB to 7.82 KB (+2.2%). PR #245's bundle-size check used its merge base (`85b05bdc`), which recorded 16.53 KB for `ng-core` and 6.76 KB for `react-core`. The CI log reported increases of 21.3% and 15.6% against those values.

Re-baselined row (`react`), measured 2026-12-28 against ticket base `8ba2d301` (`feat/gap-l0b`, Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`: `react` gzip went from 102.43 KB (`05fa901b`) to 117.07 KB (+14.3%), from L0b components merged before #268. Ticket #268 itself adds 1.17 KB (118.24 KB at its HEAD, +1.0%), within the 15% gate. The 15% gate was exceeded only because the old baseline predated the L0b work; the baseline is re-set to the ticket base.

Re-baselined rows (`component-metadata`, `react`), measured 2026-12-22 against commit `05fa901b` (Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`: `component-metadata` gzip went from 10.03 KB to 38.97 KB as Stage 2 component records were added, and `react` from 87.16 KB to 102.43 KB as L0b components were added. These measurements record the integrated L0b state before the next ticket cycle.

Re-baselined rows (`component-metadata`, `react`, `uix-data`, `vue`, and all other packages at `f3918c3b`), measured 2027-01-01 against commit `f3918c3b` (`feat/gap-l0b`, Node v24.15.0, pnpm 9.6.0) via `pnpm run build && pnpm run size:measure`: refreshes the Phase 10 table to the integrated L0b state for #327. Against `origin/develop`, `component-metadata` (10.03 KB → 43.54 KB, +334.1%), `react` (87.16 KB → 125.52 KB, +44.0%), `uix-data` (0.34 KB → 0.80 KB, +135.5%), and `vue` (132.3 KB → 163.03 KB, +23.2%) exceeded the 15% gate because of L0b components and metadata records. Note: `ng` dropped from 202.86 KB to 67.58 KB (-66.7%) in the measured `index.mjs` gzip output.

### Package size

| Package                     | dist/ size | dist/ file count | index.mjs gzip size |
| --------------------------- | ---------- | ---------------- | ------------------- |
| packages/ai                 | 137.4 KB   | 7                | 3.35 KB             |
| packages/cli                | 100.5 KB   | 6                | 0.05 KB             |
| packages/component-metadata | 1226.8 KB  | 3                | 43.54 KB            |
| packages/component-schema   | 30.3 KB    | 3                | 2.43 KB             |
| packages/mcp                | 95.9 KB    | 6                | 3.07 KB             |
| packages/ng-core            | 241.9 KB   | 6                | 20.46 KB            |
| packages/ng                 | 3883.7 KB  | 294              | 67.58 KB            |
| packages/react-core         | 99.1 KB    | 3                | 8.22 KB             |
| packages/react              | 4661.4 KB  | 473              | 125.52 KB           |
| packages/themes             | 503.6 KB   | 3                | 13.85 KB            |
| packages/uix-data           | 13.6 KB    | 3                | 0.80 KB             |
| packages/uix-motion         | 32.8 KB    | 3                | 2.06 KB             |
| packages/uix-styled         | 151.0 KB   | 3                | 10.28 KB            |
| packages/uix-styles         | 505.6 KB   | 182              | 0.60 KB             |
| packages/uix-utils          | 421.4 KB   | 30               | 14.97 KB            |
| packages/vue-core           | 154.0 KB   | 3                | 10.81 KB            |
| packages/vue                | 7456.2 KB  | 604              | 163.03 KB           |

### Coverage

Task 7 adds `@vitest/coverage-v8` to all 15 Vitest-native packages (`coverage: { provider: "v8", reporter: ["text", "json-summary"], reportsDirectory: "./coverage" }` in each `vitest.config.ts`) plus `coverage`/`coverageReporters` on `ng`/`ng-core`'s `angular.json` `test` target (the Angular-idiomatic equivalent, invoked via `ng test --project=<name> --coverage`, using the same underlying Vitest 4.0.8 coverage engine `@angular/build` bundles), and adds `scripts/provenance/validate-coverage.mjs` as a CI gate (R7) enforcing the identical merge-base-anchored, two-step baseline acceptance lifecycle as R6 (see `task-6-brief.md`/`task-7-brief.md`). This table is the gate's baseline of record: `coverage:validate` reads each row's `line-coverage %` value at the merge-base commit and fails a source-changing PR whose fresh measurement drops more than 2 percentage points (absolute delta) below it.

Real Stage-1 baseline, measured 2026-09-09 against commit `62480b6` (Node v22.22.2, pnpm 9.6.0) via `pnpm run coverage:measure`. Each value is that package's real `total.lines.pct` from its own `coverage-summary.json` (15 packages) or `coverage/<projectName>/coverage-summary.json` (`ng`/`ng-core`).

| Package            | line-coverage % |
| ------------------ | --------------- |
| ai                 | 75.7            |
| cli                | 86.9            |
| component-metadata | 95.85           |
| component-schema   | 80.41           |
| mcp                | 78.33           |
| ng-core            | 83.54           |
| ng                 | 88.6            |
| react-core         | 89.39           |
| react              | 91.65           |
| themes             | 97.9            |
| uix-data           | 40.0            |
| uix-motion         | 33.45           |
| uix-styled         | 43.76           |
| uix-styles         | 28.57           |
| uix-utils          | 18.16           |
| vue-core           | 90.59           |
| vue                | 95.11           |

## GAP-064 G3-E — X-10 size measurement

Measured 2026-10-11 against branch head `57a3ced` (`feature/gap-064-g3e-media-data`) and its branch point `cad9f85` (Node v23.11.0, pnpm 9.6.0, gzip level 9). Both trees were built with `ng-packagr` (`@ultimate/ng`) and the full `@ultimate/vue` build script. The metric is the G3 tranche X-10 metric: Angular is the per-file gzip sum of `packages/ng/dist/fesm2022/*.mjs`; Vue is the gzip size of `packages/vue/dist/index.mjs`.

| Package       | `cad9f85` (bytes) | `57a3ced` (bytes) | Change           |
| ------------- | ----------------- | ----------------- | ---------------- |
| @ultimate/ng  | 327557            | 329466            | +1909 (+0.583 %) |
| @ultimate/vue | 143201            | 144597            | +1396 (+0.975 %) |

Both are well below the 15 % X-10 limit. Per-batch measurements:

| Batch | ng      | vue     |
| ----- | ------- | ------- |
| E-1   | +0.17 % | +0.40 % |
| E-2   | +0.20 % | +0.25 % |
| E-3   | +0.01 % | −0.07 % |
| E-4   | +0.08 % | +0.28 % |

The E-4 figures exclude the later E4-V1 spinner template change, which is included in the branch totals. Evidence: the G3-E batch records.
