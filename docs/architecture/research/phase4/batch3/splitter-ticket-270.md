# Splitter — ticket #270 current-source verification

This ticket-specific record supplements the frozen Phase 4 report at `splitter.md`, which remains unchanged. Row numbers follow the report. Oracles: PrimeNG 21.1.9, PrimeReact 10.9.9, PrimeVue 4.5.5. Divergences are recorded in ADR-114.

## Current classifications

C = matches the pinned oracle or a recorded divergence, P = partial, N/A = not applicable in that framework's pinned oracle, `—` = not a ticket row for that framework. Cells marked `C (ADR-114)` are provisional until ADR-114 moves from Proposed to Accepted (spec #167 Q1).

| Row | Capability              | Angular     | React       | Vue         |
| --- | ----------------------- | ----------- | ----------- | ----------- |
| 2   | Initial panel sizes     | C (ADR-114) | C (ADR-114) | C (ADR-114) |
| 3   | Minimum sizes in resize | C (ADR-114) | C (ADR-114) | C (ADR-114) |
| 4   | Mouse and touch drag    | C           | —           | C           |
| 5   | Keyboard resizing       | C (ADR-114) | C (ADR-114) | C (ADR-114) |
| 7   | Event during resize     | N/A         | N/A         | C           |
| 8   | Persist/restore sizes   | C           | C           | C           |
| 9   | `resetState`            | —           | —           | C           |
| 10  | Per-panel attrs/style   | C           | C (ADR-114) | C (ADR-114) |
| 11  | Separator semantics     | —           | C (ADR-114) | —           |
| 12  | Nested splitters        | C (ADR-114) | C (ADR-114) | C (ADR-114) |
| 13  | Root element handle     | —           | C           | —           |
| 14  | `pt`                    | C           | C (ADR-114) | C           |
| 15  | `unstyled`              | C           | C           | C           |
| 16  | Root id/style/attrs     | —           | C           | —           |
| 17  | `ptOptions`             | P (ADR-080) | P (ADR-080) | P (ADR-080) |
| 18  | `dt`                    | C           | —           | C           |
| 19  | Aura token consumption  | —           | C (ADR-067) | —           |

Row 17 stays partial until a global `pt` source exists (ADR-080, ticket #330).

## Corrections to the frozen report

- **Row 3.** The old clamp bounded each side by `100 - otherMin`, so with three or more panels a gutter's two panels could change their total. The total is now kept.
- **Row 4.** Angular mouse drag did not work in desktop Firefox: the handler named the `TouchEvent` global, which that browser does not define, and threw. The report called the row partial only for missing RTL.
- **Row 5.** The report classified Angular and Vue keyboard resizing as complete. All three Ultimate splitters moved the vertical direction the opposite way to Prime; `ArrowDown` now grows the panel above the gutter.

## Browser check

Local Playwright (`npx playwright test packages/ng/e2e/splitter.spec.ts packages/react/e2e/splitter.spec.ts packages/vue/e2e/splitter.spec.ts`, macOS): 27 passed, 6 skipped. Chromium, Firefox and WebKit exercised three-panel clamping and pair geometry, vertical keyboard resizing, and horizontal RTL drag in Angular and Vue. Touch drag was exercised in Chromium in all three frameworks through CDP; Firefox and WebKit touch checks were skipped because CDP is Chromium-specific. The Angular Firefox regression was reproduced before the `TouchEvent` fix and passed afterward.

The affected G3-B layout and accessibility checks also passed locally. In the Linux Playwright image (`mcr.microsoft.com/playwright:v1.63.0-jammy`), 9 approved G3-B Splitter visual baselines were updated (`Ng-Splitter-Default` × 3, `Vue-Splitter-Default` × 3, `Vue-Splitter-Vertical` × 3; `Ng-Splitter-Vertical` × 3 matched byte-for-byte). A subsequent run without `--update-snapshots` passed 15/15 for Angular and 15/15 for Vue across Chromium, Firefox and WebKit.

What changed in the baselines, reviewed against the previous images:

- **Vue Default and Vertical (6 images):** the previous Vue splitter rendered at roughly 26–48 px tall instead of the story's 200 px. The old `USplitter` dropped the `style="height: 200px"` passed by the story; the new root applies it (`ptmi('root')` on the root element). The new images show two equal-height panels with no clipping.
- **Angular Default (3 images):** the splitter measures 200 px in Chromium (`box-sizing: border-box`). The lower border moved about 2 px relative to the previous baseline; the cause of the previous 202 px value was not traced.
- **Angular Vertical (3 images):** unchanged; the three files still match the previous baselines.
- No gutter handle is visible in either the old or the new Default images, so the baselines do not cover the handle appearance.

## Limits

- Nested marking follows each framework's own Prime source (ADR-114 item 9): Angular marks every panel of a splitter that holds a splitter, React marks a panel with a splitter anywhere inside it, and Vue marks a panel only when a splitter is a direct child of its slot content.
- In React, as in PrimeReact, a tap on a gutter can emit a second resize start and end pair through the browser's emulated mouse events. Angular and Vue cancel the touch, as their oracles do.
- React clears a running keyboard repeat timer and document drag listeners on unmount, so a later mouseup writes no storage (not a report row).
