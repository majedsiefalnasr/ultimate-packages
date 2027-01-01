# React feedback and utility inventory (#141)

Start with the [generated index](index.md) and [scoped validation](validation.md). Eleven scoped families produce twelve records: eleven component/hook records (including Ripple, #267) and an independent public terminal event bus contract. All 63 scoped files have exactly one owner or reasoned supporting-file disposition: 31 runtime/barrel/style files and 32 supporting exclusions. There are 68 entry-qualified exports across root and family entries. Family labels do not determine product count.

Edit `scripts/inventory/react-feedback.json`, not the generated detail pages. The unchanged pilot generator reconciles files, explicit barrel exports, evidence, relationships and ownership aliases from #98. Declared distribution entries do not establish publication. `terminalEventBus` and `UTerminalCommand` are public at the terminal and root entries; the singleton has independent consumer use and its own record. Local style modules belong to the corresponding components and are source-only exports, not public family exports.

Progress-bar, progress-spinner, meter-group, skeleton, terminal, inplace, scroll-top, deferred-content and ripple integrate with `@ultimate/react-core` (`useComponentBase` or `useComponentStyle`). Progress-bar, progress-spinner, meter-group, skeleton, terminal, inplace, scroll-top, deferred-content and ripple forward refs. Progress-bar, progress-spinner, meter-group, skeleton, terminal, inplace and deferred-content expose `unstyled`, `pt` and `ptOptions`; ripple exposes `pt` and `ptOptions` without `unstyled`. None exposes per-instance `dt`. Scroll-top has no `dt`, `unstyled` or `pt`. Progress-bar, progress-spinner, skeleton, terminal, inplace and ripple import `@ultimate/uix-styles`. Aura registers progressbar, progressspinner, metergroup, skeleton, terminal, inplace and ripple; scroll-top, deferred-content, key-filter and style-class have no Aura preset registration. Every family here except key-filter, style-class and terminal-event-bus has a component-metadata record path matching `packages/react/src/<family>`.

React core base and z-index (#149), shared EventBus (#144) and theme presets (#151) stay with their separate inventory scopes. Scroll-top composes React UButton (#108). Those cross-batch relationships assert ownership, not completion. No product fix, architecture decision or parity score is included.

## Executed verification

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Product source was not changed. Node v24.15.0 was used with the worktree's existing dependencies and workspace build output.

```sh
node --test scripts/inventory/react-feedback.test.mjs
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-feedback.json --out docs/inventory/react-feedback
```

Product run:

```sh
pnpm --filter @ultimate/react exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/key-filter/ src/style-class/ src/ripple/
```

[Recorded result](product-run.json):

```text
Vitest: Test Files 12 passed (12)
Tests 138 passed (138)
```

These are local jsdom unit tests; browser layout, accessibility, visual behavior, Storybook, publication and remote CI were not exercised.

The configured non-docs CI Test step invokes root `pnpm run test`, recursively including React's `vitest run`, conditional on scope, cancellation and prerequisite steps. A separate `ci.yml` step runs `node --test scripts/inventory/*.test.mjs`; `test:scripts` covers provenance tests only. This is configuration evidence only; no remote run or branch protection was observed.

## Current source observations

Progress-bar does not clamp values. Meter-group exposes raw `totalValue` as `aria-valuenow` and as `totalPercent` in `contentOptions`/`labelListOptions` (while meter templates receive `percent(totalValue)`); per-item `percentages` divide by the running sum. Inplace is controlled only when `onToggle` exists; uncontrolled `active` prop changes sync via `useUpdateEffect` and fire `onOpen`/`onClose` with no event. Terminal's shared bus broadcasts across instances; `clear()` removes event listeners whereas `emit("clear")` clears mounted command logs.

Scroll-top starts hidden until a scroll event and has no explicit unmount z-index clear. Deferred-content triggers on mount and window `scroll` via `document.documentElement.clientHeight >= el.getBoundingClientRect().top` (not `IntersectionObserver`); nested scrollers do not trigger it. Key-filter's `validateOnly` bypass applies to keypress, beforeinput and paste; custom stateful regex `lastIndex` is not reset. Style-class caches its target and does not clean up in-flight `animationend` listeners or reset its animating flag.
