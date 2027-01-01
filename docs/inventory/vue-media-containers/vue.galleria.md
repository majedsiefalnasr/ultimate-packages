# Vue UGalleria

ID: vue.galleria

Framework: vue; availability: public

## Authored interpretation

Media gallery with thumbnails, item navigation, autoplay and optional fullscreen overlay.

## Framework surface

UGalleria and createBaseGalleria are public; source-only galleriaStyleModule. Props value ([]), activeIndex (0), showItemNavigators and showThumbnails (true), circular (false), autoplayInterval (0), fullScreen and fullScreenActive (false). Emits update:activeIndex and update:fullScreenActive. Internal UGalleriaContent (GalleriaContent.vue, not barrel-exported) owns required props value, activeIndex, showItemNavigators, showThumbnails, isForwardDisabled, isBackwardDisabled and cx, plus activeItem (undefined by default); emits navForward, navBackward, goTo and escape. Forwarded item and thumbnail slots receive {item}; thumbnails fall back to rendering the item slot with the same item. The internal component handles Left/Right/Home/End/Escape on the item viewport except editable descendants, with Enter/Space on thumbnails. Escape is forwarded only from the viewport, not the sibling close button or thumbnail list. openFullScreen() and closeFullScreen() control the portal dialog; focusTrapDirective and TimesIcon come from @ultimate/vue-core. fullScreenActive is watched; activeIndex is copied initially without a prop watcher. Autoplay starts on mount and stops on previous/next navigation and unmount; thumbnail and Home/End goTo navigation leave it running. Autoplay wraps regardless of circular and has no interval prop watcher. The local mask style uses z-index 1100. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. The inherited base declares pt, ptOptions, unstyled and dt. The template has no explicit ptm/ptmi bindings. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. This family has no @ultimate/uix-styles entry. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. Metadata: GALLERIA_METADATA.

## Public exports

@ultimate/vue#UGalleria
@ultimate/vue#createBaseGalleria
@ultimate/vue/galleria#UGalleria
@ultimate/vue/galleria#createBaseGalleria

## Owned source and evidence

packages/vue/src/galleria/BaseGalleria.ts
packages/vue/src/galleria/Galleria.vue
packages/vue/src/galleria/GalleriaContent.vue
packages/vue/src/galleria/galleria-style.ts
packages/vue/src/galleria/index.ts

```text
packages/vue/src/galleria/Galleria.vue: name: "UGalleria"
packages/vue/src/galleria/BaseGalleria.ts: createBaseGalleria
packages/vue/src/galleria/galleria-style.ts: export const galleriaStyleModule
packages/vue/src/galleria/index.ts: export { createBaseGalleria } from "./BaseGalleria";
packages/vue/src/index.ts: export * from "./galleria";
packages/vue/package.json: "./galleria": {
packages/vue/tsup.config.ts: "galleria/index"
packages/themes/src/presets/aura/index.ts: galleria,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/galleria/GalleriaContent.vue: <slot name="thumbnail" :item="item">
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue-core.icons (pending cross-batch)
package.ultimate.vue-core.overlay (pending cross-batch)
package.ultimate.vue-core.focus-trap (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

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
