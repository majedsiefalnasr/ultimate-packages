# Tooltip — current classification for ticket #277

The Phase 4 report [`tooltip.md`](./tooltip.md) is frozen. This record holds the classification of its partial and missing rows after re-reading the current source, as Spec #167 (Q4) requires. `C` is complete, `I` is an intentional divergence recorded in ADR-118, `N` is not applicable to that Prime baseline.

Evidence keys: **NG** `packages/ng/src/tooltip/tooltip.ts` and `tooltip.spec.ts`, **R** `packages/react/src/tooltip/tooltip.tsx` and `tooltip.spec.tsx`, **V** `packages/vue/src/tooltip/tooltip.ts` and `tooltip.spec.ts`, **E2E** each package's `e2e/tooltip.spec.ts(x)` in Chromium, Firefox and WebKit.

## Angular

| Row | Capability              | Now | Evidence                                                                                |
| --- | ----------------------- | --- | --------------------------------------------------------------------------------------- |
| 2   | Trigger event           | I   | NG `uTooltipEvent`; default `both` (ADR-118 decision 1)                                 |
| 3   | Show/hide delays        | C   | NG `uTooltipShowDelay`, `uTooltipHideDelay`                                             |
| 4   | Placement and collision | C   | NG `alignTooltip`; E2E flip and side tests                                              |
| 5   | Auto-hide               | C   | NG `uTooltipAutoHide`                                                                   |
| 6   | Escape                  | C   | NG `uTooltipHideOnEscape`                                                               |
| 7   | Escaping and content    | C   | NG string or `TemplateRef`, `uTooltipEscape`                                            |
| 11  | Mount target, stacking  | C   | NG `uTooltipAppendTo`, `uTooltipZIndex`                                                 |
| 12  | Content sizing          | C   | NG `uTooltipFitContent`, `uTooltipShowOnEllipsis`; PrimeNG has no pointer tracking; E2E |
| 15  | `pt`                    | C   | NG sections `root`, `arrow`, `text`                                                     |
| 16  | `ptOptions`             | C   | NG base input, applied by `ptm`                                                         |
| 17  | Unstyled                | C   | NG no classes, structural inline styles only                                            |
| 18  | Per-instance `dt`       | C   | NG puts the scope attribute on the appended tooltip                                     |

## React

| Row | Capability              | Now | Evidence                                                                               |
| --- | ----------------------- | --- | -------------------------------------------------------------------------------------- |
| 4   | Placement and collision | C   | R `alignTooltip`; E2E. The tooltip was rendered off screen before                      |
| 5   | Auto-hide               | C   | R `autoHide`                                                                           |
| 7   | Content                 | C   | R `ReactNode`; no escape prop, as PrimeReact has none                                  |
| 11  | Mount target, stacking  | C   | R `appendTo`, `autoZIndex`, `baseZIndex`                                               |
| 12  | Mouse tracking          | C   | R `mouseTrack`, `mouseTrackLeft`, `mouseTrackTop`; E2E                                 |
| 14  | Aura styling            | C   | R `tooltip-style.ts` uses the shared `@ultimate/uix-styles/tooltip` with key `tooltip` |
| 15  | `pt`                    | C   | R sections `root`, `arrow`, `text`                                                     |
| 16  | `ptOptions`             | C   | R `ptOptions`                                                                          |
| 17  | Unstyled                | C   | R `unstyled`                                                                           |

## Vue

| Row | Capability              | Now | Evidence                                                                                    |
| --- | ----------------------- | --- | ------------------------------------------------------------------------------------------- |
| 2   | Trigger event           | I   | V `event` option and `.focus` modifier; default `both` (ADR-118 decision 1)                 |
| 4   | Placement and collision | C   | V `position` option and modifiers, `alignTooltip`; E2E                                      |
| 11  | Mount target, stacking  | C   | V appends to `document.body` with z-index base 1100; PrimeVue's directive has no `appendTo` |
| 12  | Content sizing          | C   | V `fitContent`; PrimeVue 4.5.5 has no pointer tracking or ellipsis option                   |
| 15  | `pt`                    | C   | V `pt` in the binding value                                                                 |
| 16  | `ptOptions`             | C   | V `ptOptions` in the binding value                                                          |
| 17  | Unstyled                | C   | V `unstyled` in the binding value                                                           |
| 18  | Per-instance `dt`       | C   | V `dt` in the binding value                                                                 |

## Rows the report had as complete that were not

Vue row 6 (Escape): there was no key handler. Vue row 5 (auto-hide): `autoHide: false` never hid the tooltip. Both are fixed here (ADR-118 decision 6).

Row 9 (`aria-describedby`) stays `N` plus a reference defect, per the 2026-11-20 ruling. It was not treated as a gap.
