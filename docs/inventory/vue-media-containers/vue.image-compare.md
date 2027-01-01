# Vue UImageCompare

ID: vue.image-compare

Framework: vue; availability: public

## Authored interpretation

Two slotted images compared with a range-controlled clipping boundary.

## Framework surface

UImageCompare and createBaseImageCompare are public; source-only imageCompareStyleModule. Props tabindex (0), ariaLabelledby and ariaLabel (null). Slots left and right; no own emits or model binding. A range input from 0 to 100 starts at 50 and binds v-bind="ptm('slider')". onSlide writes the prefix-aware imagecompare.scope.x custom property ($dt; --u-imagecompare-scope-x by default) on the right-region span so the shared stylesheet's LTR and :dir(rtl) rules compute the clip-path, including after mounted direction and theme prefix changes. ThemeService theme:change subscribes on mount and unsubscribes before unmount; writeReveal removes a previously named property when the prefix changes; unstyled mode relies on consumer CSS. The SFC has inheritAttrs:false, binds v-bind="ptmi('root')" on the root element (forwarding consumer attributes and pt.root), and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core (inheriting pt, ptOptions, unstyled and dt per ADR-077 and ADR-085). Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. A component-metadata record exists at packages/component-metadata/src/records/image-compare.ts; the style adapter imports @ultimate/uix-styles/imagecompare. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. Metadata: IMAGE_COMPARE_METADATA.

## Public exports

@ultimate/vue#UImageCompare
@ultimate/vue#createBaseImageCompare
@ultimate/vue/image-compare#UImageCompare
@ultimate/vue/image-compare#createBaseImageCompare

## Owned source and evidence

packages/vue/src/image-compare/BaseImageCompare.ts
packages/vue/src/image-compare/ImageCompare.vue
packages/vue/src/image-compare/image-compare-style.ts
packages/vue/src/image-compare/index.ts

```text
packages/vue/src/image-compare/ImageCompare.vue: name: "UImageCompare"
packages/vue/src/image-compare/BaseImageCompare.ts: createBaseImageCompare
packages/vue/src/image-compare/image-compare-style.ts: export const imageCompareStyleModule
packages/vue/src/image-compare/index.ts: export { createBaseImageCompare } from "./BaseImageCompare";
packages/vue/src/index.ts: export * from "./image-compare";
packages/vue/package.json: "./image-compare": {
packages/vue/tsup.config.ts: "image-compare/index"
packages/themes/src/presets/aura/index.ts: imagecompare: imageCompare,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/image-compare/ImageCompare.vue: const property = $dt("imagecompare.scope.x").name;
packages/vue/src/image-compare/ImageCompare.vue: v-bind="ptmi('root')"
packages/vue/src/image-compare/ImageCompare.vue: v-bind="ptm('slider')"
packages/vue/src/image-compare/ImageCompare.vue: ThemeService.on("theme:change", this.writeReveal);
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.imagecompare (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-styled.helpers (pending cross-batch)
package.ultimate.uix-styled.service (pending cross-batch)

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
