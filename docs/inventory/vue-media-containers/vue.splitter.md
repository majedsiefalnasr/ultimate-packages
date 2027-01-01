# Vue USplitter

ID: vue.splitter

Framework: vue; availability: public

## Authored interpretation

Config-driven resizable panels with mouse, touch and keyboard gutters.

## Framework surface

USplitter and createBaseSplitter are public; source-only splitterStyleModule. Props panels (default []), layout (horizontal), gutterSize (4), step (5), stateKey (null) and stateStorage (session), plus inherited pt, ptOptions, unstyled and dt. Emits resizestart, resize and resizeend with {originalEvent,sizes}. Default scoped slot receives {item,index}. Panels are configuration objects {size,minSize,attrs}; there is no SplitterPanel composition component. Sizes come from size with equal-share fallback, re-initialize when the configured sizes change, are restored from web storage and saved on resize end; resetState() re-initializes from persisted valid sizes when present, otherwise configured sizes; it does not clear storage. A panel whose slot content is a USplitter gets u-splitter-panel-nested. pt sections are root, panel, gutter and gutterHandle; other attributes fall through to the root. A resize keeps the adjacent pair's total and clamps each side to its minSize. Horizontal drag is inverted in right-to-left using isRTL from @ultimate/uix-utils; keyboard direction is unchanged. Gutters have separator role, tabindex=0, aria-orientation=layout and aria-valuenow for the preceding panel. Arrows move the gutter (ArrowDown grows the panel above a vertical one), repeating every 40ms until keyup. Unmount cleans listeners and timer. Source observations: keyup calls resizeEnd even for non-resize keys; there is no touchcancel handler. The local style module takes its css from @ultimate/uix-styles/splitter. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. Uses setInterval for repeated gutter arrow-key resizing. Metadata: SPLITTER_METADATA.

## Public exports

@ultimate/vue#USplitter
@ultimate/vue#createBaseSplitter
@ultimate/vue/splitter#USplitter
@ultimate/vue/splitter#createBaseSplitter

## Owned source and evidence

packages/vue/src/splitter/BaseSplitter.ts
packages/vue/src/splitter/Splitter.vue
packages/vue/src/splitter/index.ts
packages/vue/src/splitter/splitter-style.ts

```text
packages/vue/src/splitter/Splitter.vue: name: "USplitter"
packages/vue/src/splitter/BaseSplitter.ts: createBaseSplitter
packages/vue/src/splitter/splitter-style.ts: export const splitterStyleModule
packages/vue/src/splitter/index.ts: export { createBaseSplitter } from "./BaseSplitter";
packages/vue/src/index.ts: export * from "./splitter";
packages/vue/package.json: "./splitter": {
packages/vue/tsup.config.ts: "splitter/index"
packages/themes/src/presets/aura/index.ts: splitter,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/splitter/Splitter.vue: this.repeatTimer = setInterval(repeat, 40);
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.splitter (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The SFC, base factory and local style module exist in source; implementation evidence alone is not a passing behavior check."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped Vue product specifications passed: 12 files and 123 tests.",
    "run": "docs/inventory/vue-media-containers/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/card/ src/carousel/ src/divider/ src/fieldset/ src/galleria/ src/image-compare/ src/image/ src/panel/ src/scroll-panel/ src/splitter/ --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Test Files  12 passed (12)\nTests  123 passed (123)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config and Vitest 2.1.9; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured conditional non-docs CI Test step runs root pnpm run test, which invokes the Vue test script; this describes workflow configuration, not a successful run or branch protection. The scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); earlier steps can prevent execution. No remote CI run observed."
  }
]
```
