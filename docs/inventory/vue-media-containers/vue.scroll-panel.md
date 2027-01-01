# Vue UScrollPanel

ID: vue.scroll-panel

Framework: vue; availability: public

## Authored interpretation

Scrollable content container with custom scrollbar thumbs and keyboard controls.

## Framework surface

UScrollPanel and createBaseScrollPanel are public; source-only scrollPanelStyleModule. Prop step (5); default slot, no own emits. Native content scrolling drives horizontal and vertical custom scrollbar thumbs with aria-valuenow and aria-controls. contentId is generated for those controls and bound as the content div id. Root attributes and listeners are forwarded with ptmi('root'); pass-through parts are root, contentContainer, content, barx and bary; unstyled skips the state classes. lastScrollLeft/lastScrollTop drive reactive values; requestAnimationFrame positions thumbs with a minimum size of 10%. Mouse drag uses document listeners. Keyboard setTimer schedules one setTimeout at 40ms rather than a repeating interval; focus or the latest changed scroll axis sets orientation. Grabbed and hidden state is reflected in data-p-scrollpanel-grabbed/hidden attributes. scrollTop(value) clamps vertical position and refresh() calls moveBar. Unmount removes window/document listeners and cancels the latest tracked frame/timer. Source observations: unmount during a drag does not clear the grabbed marker/class on document.body; simultaneous scrollLeft and scrollTop changes update only lastScrollLeft because onScroll uses else-if. The shared style module defines structural CSS from PrimeNG, PrimeReact and PrimeVue references and uses scrollpanel design tokens; the local adapter exports shared css and framework-specific classes. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. The inherited base declares pt, ptOptions, unstyled and dt. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The framework-local style module imports shared CSS from @ultimate/uix-styles/scrollpanel and exports shared css plus framework-specific classes; it is not barrel-exported. @ultimate/uix-styles/scrollpanel provides shared structural CSS; @ultimate/component-metadata records the family. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. Metadata: SCROLL_PANEL_METADATA.

## Public exports

@ultimate/vue#UScrollPanel
@ultimate/vue#createBaseScrollPanel
@ultimate/vue/scroll-panel#UScrollPanel
@ultimate/vue/scroll-panel#createBaseScrollPanel

## Owned source and evidence

packages/vue/src/scroll-panel/BaseScrollPanel.ts
packages/vue/src/scroll-panel/ScrollPanel.vue
packages/vue/src/scroll-panel/index.ts
packages/vue/src/scroll-panel/scroll-panel-style.ts

```text
packages/vue/src/scroll-panel/ScrollPanel.vue: name: "UScrollPanel"
packages/vue/src/scroll-panel/BaseScrollPanel.ts: createBaseScrollPanel
packages/vue/src/scroll-panel/scroll-panel-style.ts: export const scrollPanelStyleModule
packages/vue/src/scroll-panel/index.ts: export { createBaseScrollPanel } from "./BaseScrollPanel";
packages/vue/src/index.ts: export * from "./scroll-panel";
packages/vue/package.json: "./scroll-panel": {
packages/vue/tsup.config.ts: "scroll-panel/index"
packages/themes/src/presets/aura/index.ts: scrollpanel: scrollPanel,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/scroll-panel/ScrollPanel.vue: this.timer = setTimeout(() => this.repeat(bar, step), 40);
packages/uix-styles/src/scrollpanel/index.ts: export const style
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.scrollpanel (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The SFC, base factory and framework style adapter exist in source; implementation evidence alone is not a passing behavior check."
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
