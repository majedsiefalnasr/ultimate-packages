# ScrollPanel — ticket #268 current-source verification

This ticket-specific record supplements the frozen Phase 4 report at `scrollpanel.md`. The frozen report remains unchanged. Classifications below describe the source, unit tests and Chromium Storybook measurements after ticket #268, including the shared-style-module follow-up.

## Current classifications

| Framework | Row                           | Current classification | Evidence                                                                                                                                                              |
| --------- | ----------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Angular   | 6 — named `#content` template | complete               | The `#content` template renders inside the viewport and replaces default content. PrimeNG also accepts `pTemplate="content"`; Ultimate has no `pTemplate` (ADR-114).  |
| Angular   | 11 — `pt`                     | complete               | Parts `host`, `root`, `contentContainer`, `content`, `barX`, `barY` (PrimeNG names, ADR-077).                                                                         |
| Angular   | 11a — `ptOptions`             | partial                | Instance merge callback is exercised. Global `pt` is unavailable, so ADR-080 keeps the row partial.                                                                   |
| Angular   | 12 — `unstyled`               | complete               | Root and state classes are skipped when unstyled. `data-p-scrollpanel-hidden` and `data-p-scrollpanel-grabbed` are set as in PrimeNG 21.1.9, whether or not unstyled. |
| Angular   | 12a — per-instance `dt`       | complete               | Re-read: `UBaseComponent` scopes `dt` to the host. No code change was needed.                                                                                         |
| React     | 7 — `max-height`              | complete               | The root height is calculated on mount. The React stylesheet now follows PrimeReact's layout, without which `max-height` had no effect.                               |
| React     | 8 — public methods and getter | complete               | The handle exposes `refresh`, `scrollTop`, `getElement`, `getContent`, `getXBar`, `getYBar`.                                                                          |
| React     | 9 — root attributes           | complete               | `UScrollPanelProps` extends `React.HTMLAttributes<HTMLDivElement>`.                                                                                                   |
| React     | 11 — `pt`                     | complete               | Parts `root`, `wrapper`, `content`, `barx`, `bary` (PrimeReact names, ADR-077).                                                                                       |
| React     | 11a — `ptOptions`             | partial                | Instance merge callback is exercised. Global `pt` is unavailable, so ADR-080 keeps the row partial.                                                                   |
| React     | 12 — `unstyled`               | complete               | Class names are removed. The hidden/grabbed state classes are still toggled after interaction, exactly as in PrimeReact 10.9.9.                                       |
| Vue       | 4 — bar ARIA                  | complete               | The content element now has the id that both bars reference; verified in the browser. See the keyboard note below.                                                    |
| Vue       | 9 — root attributes           | complete               | Root binds `ptmi('root')`, which forwards attributes and listeners.                                                                                                   |
| Vue       | 11 — `pt`                     | complete               | Parts `root`, `contentContainer`, `content`, `barx`, `bary` (PrimeVue names).                                                                                         |
| Vue       | 11a — `ptOptions`             | partial                | Instance merge callback is exercised. Global `pt` is unavailable, so ADR-080 keeps the row partial.                                                                   |
| Vue       | 12 — `unstyled`               | complete               | Root and state classes are skipped when unstyled. `data-p-scrollpanel-hidden` and `data-p-scrollpanel-grabbed` are set as in PrimeVue 4.5.5, whether or not unstyled. |
| Vue       | 12a — per-instance `dt`       | complete               | Re-read: the base component applies `dt` as scoped variables. No code change was needed.                                                                              |

## Differences from Prime that remain

- PrimeReact 10.9.9 toggles classes only and sets no `data-p-scrollpanel-*` attributes. Angular and Vue set those attributes as PrimeNG and PrimeVue do, so unstyled consumers can read the state. React is unchanged.
- The Angular host uses shared `display: block`, as PrimeNG does. Because it is stylesheet-based, a consumer class can now override it; ADR-115 supersedes ADR-114's inline-style ruling.

## Provenance classes

| File | Class | Comparison |
| ---------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | |
| `packages/uix-styles/src/scrollpanel/index.ts` | COPY | Combines `@primeuix/styles@2.0.3` `src/scrollpanel/index.ts` with PrimeNG 21.1.9 `packages/primeng/src/scrollpanel/style/scrollpanelstyle.ts`, PrimeReact 10.9.9 `components/lib/scrollpanel/ScrollPanelBase.js` and PrimeVue 4.5.5 `packages/primevue/src/scrollpanel/style/ScrollPanelStyle.js`; selectors are adapted to Ultimate DOM classes. The bars are `position: relative`. The root `position: relative` is an Ultimate addition, not a PrimeReact root rule; it is not browser-verified for floating children. |
| `packages/ng/src/scroll-panel/scroll-panel.ts` | COPY | Adapted from PrimeNG 21.1.9 `packages/primeng/src/scrollpanel/scrollpanel.ts`; behavior and calculations follow the source with Ultimate base, pass-through, lifecycle and API integration. |
| `packages/react/src/scroll-panel/scroll-panel.tsx` | COPY | Adapted from PrimeReact 10.9.9 `components/lib/scrollpanel/ScrollPanel.js`; component behavior and ref API follow the source with Ultimate composition, pass-through and token integration. |
| `packages/vue/src/scroll-panel/ScrollPanel.vue` | COPY | Adapted from PrimeVue 4.5.5 `packages/primevue/src/scrollpanel/ScrollPanel.vue`; SFC behavior follows the source with Ultimate base composition, pass-through and lifecycle integration. |
| `packages/{ng,react,vue}/src/scroll-panel/scroll-panel-style.ts` | REFERENCE (Angular, Vue) / COPY `adapted` (React) | Each adapter binds framework class maps to the shared stylesheet. Angular and Vue keep their historical G3-B manifest records unchanged under ADR-064 (REFERENCE, `reference-derived`). React's new adapter is recorded as COPY `adapted` against PrimeReact's `ScrollPanelBase.js`, because its class-map contract retains upstream expression (ADR-064 rule 2). |
| `packages/ng/src/scroll-panel/scroll-panel-gaps.spec.ts` | ORIGINAL | No matching gap-spec file in PrimeNG `packages/primeng/src/scrollpanel/`. |
| `packages/react/src/scroll-panel/scroll-panel-gaps.spec.tsx` | ORIGINAL | No matching gap-spec file in PrimeReact `components/lib/scrollpanel/`. |
| `packages/vue/src/scroll-panel/scroll-panel-gaps.spec.ts` | ORIGINAL | No matching gap-spec file in PrimeVue `packages/primevue/src/scrollpanel/`. |

## Layout defects found in the browser

The Phase 4 report marked these behaviors complete from source. Browser measurement showed otherwise, and they are fixed here:

- Angular and Vue did not subtract the root's padding and border when calculating the `max-height` height, so a bordered panel collapsed. PrimeNG and PrimeVue subtract both.
- React's stylesheet positioned the bars and viewport differently from PrimeReact, so `max-height` never applied and the horizontal bar sat off screen.
- The Angular host was inline, so `width` and `max-height` on it had no effect. PrimeNG's `display: block` is now in the shared style module.

## Browser measurements

Story `MaxHeight` in each framework: width 200px, `max-height` 150px, 1px border, 400x400 content, Chromium.

- All three: root 200x150, computed height 150px, both bars visible.
- Wheel scrolling moved the content by 60px (`scrollTop=60`); dragging the vertical bar by 20px moved it another 50.5px (`scrollTop=110.5`). Document `scrollTop` remained 0.
- The shared token resolved to `#27272a`; thumb border radius was 4px in all frameworks.
- No page errors.
- Right-to-left bar geometry was not checked; it is not an acceptance item of this ticket.

## Keyboard timer behavior

Measured in all three frameworks with identical results. The timer code is the same as in the pinned Prime sources, so it is unchanged:

| Input                                   | Scroll distance |
| --------------------------------------- | --------------- |
| `keydown` repeated every 15ms, 8 times  | 0px             |
| `keydown` repeated every 100ms, 8 times | 40px            |
| Tap shorter than 40ms                   | 0px             |
| Single hold of 300ms                    | 5px             |

A key repeat faster than the 40ms timer keeps resetting it, so no scrolling happens while such a key is held.

## Not changed

These are inherited Prime defects and are not parity requirements:

- Angular and React leave the content element without the id that `aria-controls` references.
- The `scrollpanel.barfocus.ring.*` tokens do not resolve, so the bar focus ring is the browser default or incomplete.

Update: follow-up #344 fixed both.

## Ruling on the focus reveal (#344)

A scrollbar with keyboard focus is shown, while PrimeNG, PrimeReact and PrimeVue keep it hidden unless the pointer is over the panel. The user ruled on 2027-01-02 that this is an intentional Ultimate difference (class C in `PARITY_PLAYBOOK.md` §8.2), because the focus ring must be visible. The ruling was recorded after the code was written.
