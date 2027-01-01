# Vue UImage

ID: vue.image

Framework: vue; availability: public

## Authored interpretation

Image thumbnail with optional preview overlay, rotation and zoom controls.

## Framework surface

UImage and createBaseImage are public; source-only imageStyleModule. Props src, alt, width and height (nullable strings), preview (false). Emits show, hide and imageError; declares no slots. Preview uses a portal dialog with focusTrapDirective, TimesIcon, createGlobalEscapeKeyMixin and createDisplayOrderMixin from @ultimate/vue-core plus ESCAPE_PRIORITIES from @ultimate/uix-utils/escape. Mask click and Escape close it; opening focuses the close button. Rotate controls change by 90 degrees; zoom changes by 0.1 with guards preventing the next step from reaching or crossing 0.5 or 1.5. Closing resets rotation and scale. Source observation: the thumbnail binds alt; the preview image does not. Mask keydown and the shared Escape mixin both close the dialog. The local mask style uses z-index 1100. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. The inherited base declares pt, ptOptions, unstyled and dt. The template has no explicit ptm/ptmi bindings. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. This family has no @ultimate/uix-styles entry. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. Metadata: IMAGE_METADATA.

## Public exports

@ultimate/vue#UImage
@ultimate/vue#createBaseImage
@ultimate/vue/image#UImage
@ultimate/vue/image#createBaseImage

## Owned source and evidence

packages/vue/src/image/BaseImage.ts
packages/vue/src/image/Image.vue
packages/vue/src/image/image-style.ts
packages/vue/src/image/index.ts

```text
packages/vue/src/image/Image.vue: name: "UImage"
packages/vue/src/image/BaseImage.ts: createBaseImage
packages/vue/src/image/image-style.ts: export const imageStyleModule
packages/vue/src/image/index.ts: export { createBaseImage } from "./BaseImage";
packages/vue/src/index.ts: export * from "./image";
packages/vue/package.json: "./image": {
packages/vue/tsup.config.ts: "image/index"
packages/themes/src/presets/aura/index.ts: image,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/image/Image.vue: createDisplayOrderMixin,
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue-core.icons (pending cross-batch)
package.ultimate.vue-core.overlay (pending cross-batch)
package.ultimate.vue-core.focus-trap (pending cross-batch)
package.ultimate.vue-core.escape (pending cross-batch)
package.ultimate.uix-utils.escape (pending cross-batch)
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
