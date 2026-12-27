# ScrollPanel — ticket #268 current-source verification

This ticket-specific record supplements the frozen Phase 4 report at `scrollpanel.md`. The frozen report remains unchanged. Classifications below describe the source, unit tests and Chromium Storybook measurements after ticket #268.

## Current classifications

| Framework | Row                           | Current classification | Evidence                                                                                                                                                             |
| --------- | ----------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Angular   | 6 — named `#content` template | complete               | The `#content` template renders inside the viewport and replaces default content. PrimeNG also accepts `pTemplate="content"`; Ultimate has no `pTemplate` (ADR-114). |
| Angular   | 11 — `pt`                     | complete               | Parts `host`, `root`, `contentContainer`, `content`, `barX`, `barY` (PrimeNG names, ADR-077).                                                                        |
| Angular   | 11a — `ptOptions`             | complete               | Inherited from `UBaseComponent` and applied to the parts above.                                                                                                      |
| Angular   | 12 — `unstyled`               | complete               | Root classes, the host `display` style and the hidden/grabbed state classes are skipped.                                                                             |
| Angular   | 12a — per-instance `dt`       | complete               | Re-read: `UBaseComponent` scopes `dt` to the host. No code change was needed.                                                                                        |
| React     | 7 — `max-height`              | complete               | The root height is calculated on mount. The React stylesheet now follows PrimeReact's layout, without which `max-height` had no effect.                              |
| React     | 8 — public methods and getter | complete               | The handle exposes `refresh`, `scrollTop`, `getElement`, `getContent`, `getXBar`, `getYBar`.                                                                         |
| React     | 9 — root attributes           | complete               | `UScrollPanelProps` extends `React.HTMLAttributes<HTMLDivElement>`.                                                                                                  |
| React     | 11 — `pt`                     | complete               | Parts `root`, `wrapper`, `content`, `barx`, `bary` (PrimeReact names, ADR-077).                                                                                      |
| React     | 11a — `ptOptions`             | complete               | Passed to the pass-through resolver.                                                                                                                                 |
| React     | 12 — `unstyled`               | complete               | Class names are removed. The hidden/grabbed state classes are still toggled after interaction, exactly as in PrimeReact 10.9.9.                                      |
| Vue       | 4 — bar ARIA                  | complete               | The content element now has the id that both bars reference; verified in the browser. See the keyboard note below.                                                   |
| Vue       | 9 — root attributes           | complete               | Root binds `ptmi('root')`, which forwards attributes and listeners.                                                                                                  |
| Vue       | 11 — `pt`                     | complete               | Parts `root`, `contentContainer`, `content`, `barx`, `bary` (PrimeVue names).                                                                                        |
| Vue       | 11a — `ptOptions`             | complete               | Inherited from the base component and applied to the parts above.                                                                                                    |
| Vue       | 12 — `unstyled`               | complete               | Root classes and the hidden/grabbed state classes are skipped, as in PrimeVue 4.5.5.                                                                                 |
| Vue       | 12a — per-instance `dt`       | complete               | Re-read: the base component applies `dt` as scoped variables. No code change was needed.                                                                             |

## Differences from Prime that remain

- Prime marks hidden and grabbed bars with `data-p-scrollpanel-hidden` and `data-p-scrollpanel-grabbed` even when unstyled. Ultimate sets neither attribute, so an unstyled consumer cannot read that state. No row in scope asks for them.
- PrimeNG sets the Angular host's `display: block` in a stylesheet. Ultimate sets it inline, because the style module is pinned to the upstream `@primeuix` rules, so a consumer class cannot override it.

## Provenance classes

| File                                                         | Class    | Comparison                                                                                                                |
| ------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------- |
| `packages/react/src/scroll-panel/scroll-panel-style.ts`      | COPY     | Against PrimeReact 10.9.9 `ScrollPanelBase.js`: subset of its layout declarations, with Ultimate class names and colours. |
| `packages/ng/src/scroll-panel/scroll-panel-gaps.spec.ts`     | ORIGINAL | No upstream counterpart.                                                                                                  |
| `packages/react/src/scroll-panel/scroll-panel-gaps.spec.tsx` | ORIGINAL | No upstream counterpart.                                                                                                  |
| `packages/vue/src/scroll-panel/scroll-panel-gaps.spec.ts`    | ORIGINAL | No upstream counterpart.                                                                                                  |

## Layout defects found in the browser

The Phase 4 report marked these behaviors complete from source. Browser measurement showed otherwise, and they are fixed here:

- Angular and Vue did not subtract the root's padding and border when calculating the `max-height` height, so a bordered panel collapsed. PrimeNG and PrimeVue subtract both.
- React's stylesheet positioned the bars and viewport differently from PrimeReact, so `max-height` never applied and the horizontal bar sat off screen.
- The Angular host was inline, so `width` and `max-height` on it had no effect. PrimeNG's style sets `display: block`; Ultimate now does the same on the host.

## Browser measurements

Story `MaxHeight` in each framework: width 200px, `max-height` 150px, 1px border, 400x400 content, Chromium.

- All three: root 200x150, computed height 150px, both bars visible.
- Wheel scrolling moved the content by 60px; dragging the bar by 20px moved it by 50px.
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
- The `scrollpanel.barfocus.ring.*` tokens do not resolve, so the bar focus ring is the browser default or invisible.
- React's scroll panel styles use hard-coded colours, not theme tokens.
