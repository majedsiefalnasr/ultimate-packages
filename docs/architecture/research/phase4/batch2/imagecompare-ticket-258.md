# ImageCompare — ticket #258 current-source verification

This ticket-specific record supplements the frozen Phase 4 report at `imagecompare.md`. The frozen report remains unchanged. Classifications below describe the source after ticket #258 and cite the implementation or runtime evidence used to re-read each row.

For file-by-file provenance classification and pinned source comparison, see [the source classification record](imagecompare-ticket-258-source-classification.md).

## Current classifications

| Framework | Row                     | Current classification                   | Evidence                                                                                                                                                                                                                               |
| --------- | ----------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Angular   | 3 — RTL reveal on input | **complete**                             | `UImageCompare.onSlide` writes the prefix-aware `$dt("imagecompare.scope.x").name` property; the existing `:dir(rtl)` rule computes the mirrored polygon. Chromium verifies pointer drag and ArrowRight while the component is in RTL. |
| Angular   | 4 — direction tracking  | **complete**                             | CSS `:dir(rtl)` follows the inherited direction without a component observer. Chromium changes the parent `dir` after mount and verifies both RTL and LTR reveal positions.                                                            |
| Angular   | 8 — `pt`                | **complete**                             | The host maps `host` and `root` with `ptms`; the range maps `slider` with `ptm`. DOM tests verify all three sections.                                                                                                                  |
| Angular   | 9 — `ptOptions`         | **partial**                              | The shared core accepts `ptOptions`, but ADR-080 keeps the row partial until a global `pt` source exists. Family DOM tests verify only the mapped `pt` sections.                                                                       |
| Angular   | 10 — `unstyled`         | **complete (reclassified from partial)** | `UBaseComponent` consumes the inherited `unstyled` input and applies the ADR-085 style contract. ImageCompare retains direction-aware inline clipping on input in unstyled mode, matching PrimeNG.                                     |
| Angular   | 11 — per-instance `dt`  | **complete (reclassified from partial)** | `UBaseComponent` consumes and disposes per-instance `dt` under ADR-085. ImageCompare needs no family-specific implementation.                                                                                                          |
| Vue       | 3 — RTL reveal on input | **complete**                             | `ImageCompare.vue` writes the prefix-aware `$dt("imagecompare.scope.x").name` property; the existing `:dir(rtl)` rule computes the mirrored polygon. Chromium verifies pointer drag and ArrowRight in RTL.                             |
| Vue       | 7 — root attributes     | **complete**                             | With `inheritAttrs: false`, the root uses `ptmi('root')`. A DOM test verifies consumer `id` and `title` reach the rendered root.                                                                                                       |
| Vue       | 8 — `pt`                | **complete**                             | The root maps `root` through `ptmi`; the range maps `slider` through `ptm`. DOM tests verify both sections.                                                                                                                            |
| Vue       | 9 — `ptOptions`         | **partial**                              | The shared core accepts `ptOptions`, but ADR-080 keeps the row partial until a global `pt` source exists. Family DOM tests verify only the mapped `pt` sections.                                                                       |
| Vue       | 10 — `unstyled`         | **complete (reclassified from missing)** | `createBaseComponent` consumes the inherited `unstyled` prop and applies the ADR-085 style contract. ImageCompare needs no family-specific implementation.                                                                             |
| Vue       | 11 — per-instance `dt`  | **complete (reclassified from missing)** | `createBaseComponent` consumes and applies per-instance `dt` under ADR-085. ImageCompare needs no family-specific implementation.                                                                                                      |

All React rows remain n/a because PrimeReact has no ImageCompare family.

## Browser observations

- Both frameworks reveal from the initial 50% right-side clip before input in RTL, reveal from the left during LTR dragging, and reveal from the right during RTL pointer dragging and update the reveal with keyboard input. Changing the ancestor `dir` after mount updates the clipping direction without component code observing the DOM.
- With the test story's explicit `tabindex=0`, Tab moves from the component root to the range slider in both frameworks.
- Angular exposes the supplied `ariaLabel` on the range slider. Vue exposes it on the root while its range slider remains unnamed. This confirms the pre-existing Vue/reference naming difference; ticket #258 does not change that row.

## Checks performed

- `cd packages/ng && pnpm exec ng test --project=ng --include='**/image-compare/*.spec.ts'` — 7 tests passed, including custom theme prefix, mounted prefix changes and unstyled clipping/restoration.
- `cd packages/vue && pnpm exec vitest run src/image-compare/image-compare.spec.ts` — 8 tests passed, including custom theme prefix, mounted prefix changes and slider/reveal alignment after Vue attribute updates.
- `pnpm exec playwright test packages/ng/e2e/image-compare.spec.ts packages/vue/e2e/image-compare.spec.ts --project=ng-chromium --project=vue-chromium --workers=1` — 10 Chromium tests passed.
- `pnpm --filter @ultimate/component-metadata run docs:generate` — 269 API pages current.
- Component metadata validation — 104 records passed; API drift check — 104 records passed; component-metadata test suite — 13 files and 122 tests passed.

- Shared CSS scope/export/fidelity checks: 32 uix-styles tests, 8 theme fidelity tests, 14 Angular G3-E style tests, 2 scoped Vue G3-E ImageCompare tests and 9 tree-shaking classifier tests passed.

## Implementation boundary

The styled input handler resolves the scoped CSS custom property through `$dt` and leaves polygon calculation to the shared structural stylesheet (ADR-082). While mounted, each component migrates its last input value to the new variable name on `theme:change` and removes its listener at teardown. Angular preserves PrimeNG inline clipping on input in `unstyled` mode; Vue relies on consumer-supplied CSS in `unstyled` mode, matching PrimeVue. The Angular positioning adjustment remains framework-local.

## Governing decisions

- ADR-077 defines the per-part `pt`/`ptOptions` builder; ADR-079 defines host-instance lookup; ADR-080 keeps both `ptOptions` rows partial.
- ADR-082 defines shared structural styles.
- ADR-085 defines Angular and Vue per-instance `unstyled`/`dt` behavior and requires reclassification after re-reading source outside the frozen Phase 4 reports.
