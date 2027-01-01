# Toast — Ticket #276 Reclassification Record

The frozen Phase 4 report `docs/architecture/research/phase4/batch7/toast.md` is unchanged. This record captures the current-source classification after ticket #276 (spec #167).

## Closed rows

| # | Capability | Angular | React | Vue | Evidence |
| --- | ---------------------------------------------- | ------- | ----- | --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | ---- | --- | ----------------------------------------------------------------------------------------------------- |
| 7 | Programmatically remove one specific message | N | C | C | React `ref.current.remove(message)` (`packages/react/src/toast/toast.tsx`) matches by reference or `id`. |
| 9 | Custom message/headless renderer | C | C | C | Angular `#message`/`#headless` templates; React `message.content` node or render fn; Vue `#message`/`#container` slots. |
| 11 | Pause auto-dismiss on hover | C | C | C | Hover stops the timer. On leave, Angular and React restart the full life (PrimeNG, PrimeReact); Vue resumes the remaining time (PrimeVue). |
| 12 | Enter/leave transition for messages | C | C | C | Shared keyframes in `@ultimate/uix-styles/toast`; Angular/React use `createMotion` (`u-toast-message`, `motionOptions`); Vue uses `<transition-group name="u-toast-message">`. |
| 13 | Managed overlay stacking / portal placement | C | C | C | Angular `ZIndex` (`baseZIndex`/`autoZIndex`); React `Portal` (`appendTo`) + `useZIndex`; Vue `UPortal` (`appendTo`) + `ZIndex`. With `baseZIndex` 0 the layer starts at 1100 (Angular, Vue) or 1200 (React). Angular and Vue stacking checked in Chromium; React in unit tests only (no React e2e). Competing overlays and corner placement were not checked in a browser. |
| 14 | Configurable responsive breakpoints | C | N | C | Angular and Vue `breakpoints` inject/clean scoped `@media` rules. Verified at 1280px and 640px viewports in Chromium. |
| 15 | Forward consumer attributes to rendered root | C | C | C | React spreads `...rest` via `mergeProps`; Vue merges `this.$attrs` with `ptm('root')`. |
| 16 | Pass-through `pt` | C | C | C | `ptm(...)` wired across root, message, messageContent, messageText, summary, detail and closeButton. |
| 17 | Pass-through `ptOptions` | P | P | P | Instance `ptOptions` supported via base components (Angular/Vue) and `createPassThrough` (React). Partial because global PT remains deferred (ADR-080). |
| 18 | `unstyled` | C | C | C | `unstyled` drops Ultimate component classes and style registration in all three frameworks. |
| 19 | Per-instance `dt` | C | N | C | Angular and Vue inherit scoped `dt` theming from their base components. |
| 20 | Aura token/theme integration | C | C | C | All three frameworks import shared `@ultimate/uix-styles/toast` (ADR-082) using `dt('toast.*')` tokens mapped to `packages/themes/src/presets/aura/toast.ts`. |
| 21 | Suppress duplicate messages when configured | C | N | N | Angular `preventOpenDuplicates` and `preventDuplicates`. |
| 23 | Preserve exact zero-duration message semantics | C | C | C | Angular/React use `entry.life \|\| life \|\| 3000` (PrimeNG/PrimeReact parity); Vue starts a timer only when duration is truthy (PrimeVue parity). |

## Prior rulings preserved

- React group routing (row 2): remains `N` + reference defect per working-log ruling 2026-11-20. Not implemented.

## Verification notes

- Unit tests: Angular 19/19, React 19/19, Vue 19/19 passed (`src/toast/toast.spec.ts(x)`); `@ultimate/uix-styles` 145/145; `@ultimate/themes` 837 passed, 110 skipped.
- Typechecks: `@ultimate/uix-styles`, `@ultimate/ng`, `@ultimate/react`, `@ultimate/vue` passed with zero errors.
- Component metadata: `@ultimate/component-metadata` `build`, `docs:generate` (279 pages), `validate` (107 records), `drift:check` (107 records), and `test` (15 files / 126 tests, 0 type errors) passed.
- Playwright Chromium:
  - `packages/ng/e2e/toast.spec.ts` and `packages/vue/e2e/toast.spec.ts`: 2/2 each (breakpoints; enter and leave animations).
  - `g3a-aura-styles.spec.ts -g Toast` (ng, vue): layout and accessibility passed. The visual screenshot differs by 6252px on macOS; an untouched checkout of `6890ec19` (Vue) gives the same 6252px, so the difference predates this ticket. Baselines were not updated.
