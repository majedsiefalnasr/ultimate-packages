# React USplitter

ID: react.splitter

Framework: react; availability: public

## Authored interpretation

Arrange configured content panels and resize adjacent panels with mouse, touch or keyboard gutters.

## Framework surface

USplitter is a forwardRef component whose USplitterHandle ref exposes getElement(). USplitterProps extends the root HTMLAttributes without children and declares panels:USplitterPanelConfig[], layout (default horizontal), gutterSize (4), step (5), onResizeStart, onResizeEnd, stateKey, stateStorage (default session), unstyled, pt (root, panel, gutter, gutterHandler) and ptOptions. USplitterPanelConfig holds content, size, minSize and attrs; panel content is config-driven, with no public USplitterPanel component. Sizes come from size with equal-share fallback, re-initialize when the configured sizes change, are restored from web storage on mount and saved on resize end. A panel with a USplitter at any depth inside it gets u-splitter-panel-nested. A panel's attrs tabIndex, aria-label and aria-labelledby are applied to the separator after it instead of the panel wrapper. A resize keeps the adjacent pair's total and clamps each side to its minSize. The focusable gutter handle has role separator, inverted aria-orientation as PrimeReact does, aria-controls, aria-label, aria-labelledby and aria-value*. Arrows move the gutter (ArrowDown grows the panel above a vertical one), repeating every 40ms until keyup; Home, End and Enter move to the limits. Every gutter keyup, whatever the key, runs the resize-end path, which saves to storage when stateKey is set and calls onResizeEnd; this includes the keyup that follows tabbing onto the gutter. The local splitterStyleModule takes its css from @ultimate/uix-styles/splitter and is not barrel-exported. Each family barrel exports the component and public types; root and family subpath expose the same named surface. Declared dist paths do not establish publication. Exports USplitterResizeEvent. Metadata: SPLITTER_METADATA.

## Public exports

@ultimate/react#USplitter
@ultimate/react/splitter#USplitter
@ultimate/react#USplitterProps
@ultimate/react/splitter#USplitterProps
@ultimate/react#USplitterPanelConfig
@ultimate/react/splitter#USplitterPanelConfig
@ultimate/react#USplitterResizeEvent
@ultimate/react/splitter#USplitterResizeEvent
@ultimate/react#USplitterHandle
@ultimate/react/splitter#USplitterHandle

## Owned source and evidence

packages/react/src/splitter/splitter-style.ts
packages/react/src/splitter/splitter.tsx
packages/react/src/splitter/index.ts

```text
packages/react/src/splitter/index.ts: export { USplitter } from "./splitter";
packages/react/src/splitter/splitter.tsx: componentName: "splitter"
packages/react/src/index.ts: export * from "./splitter";
packages/react/package.json: "./splitter": {
packages/react/src/splitter/splitter-style.ts: export const splitterStyleModule
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/themes/src/presets/aura/index.ts:     splitter,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/splitter/splitter.tsx: const configuredSizes
packages/react/src/splitter/splitter.tsx: setInterval(move, 40)
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.splitter (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, public types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped React product specifications passed; this family contributed 40 tests to the captured run.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/carousel/ src/galleria/ src/image/ src/card/ src/panel/ src/fieldset/ src/splitter/ src/divider/ src/scroll-panel/ --config /private/tmp/327-D1-vitest.config.mjs --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 11 passed (11); Tests 137 passed (137): splitter 40, galleria 22, scroll-panel 18, card 17, carousel 9, divider 9, image 8, fieldset 7, panel 7. Carousel emitted React act(...) warnings.",
    "limitations": "Temporary config /private/tmp/327-D1-vitest.config.mjs was outside tracked files and removed after the run. It set root to packages/react, css.postcss.plugins=[] to bypass host ancestor /Users/majedsiefalnasr/postcss.config.mjs, jsdom, globals:true and the packages/react/vitest.setup.ts setup file. PostCSS plugin processing was not exercised. Workspace dependencies were already built and were not rebuilt for this run. Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-media-containers/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. test:scripts is provenance-only; a separate CI Inventory tests step runs node --test scripts/inventory/*.test.mjs.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
