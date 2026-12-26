# Ripple (#267) — Current-Source Reclassification

The frozen Phase 4 report `docs/architecture/research/phase4/batch7/ripple.md` is left unchanged per spec #167 rule Q4. This document records the current classification after closing ticket #267 on branch `feat/gap-l0b`.

## Summary

- **Shared Aura tokens:** Added `packages/themes/src/presets/aura/ripple.ts` (`light: rgba(0,0,0,0.1)`, `dark: rgba(255,255,255,0.3)`), exported from `packages/themes/src/presets/aura/index.ts`.
- **Shared structural CSS:** Added `@ultimate/uix-styles/ripple` (`packages/uix-styles/src/ripple/index.ts`) defining `.u-ripple`, `.u-ink`, `.u-ink-active`, `.u-ripple-disabled .u-ink`, and `@keyframes u-ripple` (ADR-074, ADR-082).
- **Global config default:** `UltimateConfig.ripple` defaults to `true` across Angular (`packages/ng-core`), React (`packages/react-core`), and Vue (`packages/vue-core`) to match the existing `ng-core` singleton contract and avoid breaking existing consumers/tests without a provider. Prime defaults to `false`.

## Row-by-row classification

|   # | Capability                                   | NG  | React |      Vue       | Evidence                                                                                                                                                                                                                      |
| --: | -------------------------------------------- | :-: | :---: | :------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   1 | Create ink effect when global ripple enabled |  C  |   C   |       C        | All three gate ink creation on global `ripple` config (`UltimateConfig` in `ng-core`, `UltimateConfigProvider`/`useUltimateConfig` in `react-core`, `ultimateConfig` in `vue-core`).                                          |
|   2 | Position/size ink from pointer and host      |  C  |   C   |       C        | Sizes ink to `max(outerWidth, outerHeight)` and centers on pointer coordinates relative to `getOffset(host)`.                                                                                                                 |
|   3 | Remove active ink on animation end / timeout |  C  |   C   |       C        | All three clear `.u-ink-active` and `data-u-ink-active` on `animationend`, 401ms timeout fallback, and teardown.                                                                                                              |
|   4 | Global runtime enable/disable behavior       |  C  |   C   |       C        | React responds to `UltimateConfigProvider` changes; Vue watches reactive `ultimateConfig.ripple` (`setUltimateRipple`).                                                                                                       |
|   5 | Host and ink semantics/markers               |  C  |   C   |       C        | Host carries `.u-ripple` (Vue also `data-u-ripple="true"`). Ink carries `role="presentation"`, `aria-hidden="true"`, `.u-ink`, `data-u-ink="true"`, `data-u-ink-active` (Vue also `data-uc-name="ripple"`).                   |
|   6 | `pt` on ink                                  |  N  |   N   | C (historical) | NG/React classified N per ticket #267 rulings and PrimeNG runtime-over-declaration reference defect.                                                                                                                          |
|   7 | `ptOptions`                                  |  N  |   N   |       N        | N per ticket #267 rulings / reference defect.                                                                                                                                                                                 |
|   8 | Unstyled                                     |  N  |   N   |       N        | N per ticket #267 rulings.                                                                                                                                                                                                    |
|   9 | Per-instance `dt`                            |  N  |   N   |       N        | N per ticket #267 rulings.                                                                                                                                                                                                    |
|  10 | Aura token / structural Ripple CSS           |  C  |   N   |       C        | NG and Vue register Aura `ripple` variables and `@ultimate/uix-styles/ripple` structural CSS. React also registers them via `useComponentStyle` while remaining N for Aura tokens in the frozen PrimeReact comparison matrix. |
