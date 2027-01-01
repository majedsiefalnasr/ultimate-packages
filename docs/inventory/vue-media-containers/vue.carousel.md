# Vue UCarousel

ID: vue.carousel

Framework: vue; availability: public

## Authored interpretation

Paged media collection with item slots, navigators, indicators and optional autoplay.

## Framework surface

UCarousel and createBaseCarousel are public; source-only carouselStyleModule. Props value (readonly array or null, default []), page (0), numVisible (1), numScroll (1), circular (false), showIndicators and showNavigators (true), autoplayInterval (0), orientation (horizontal). Emits update:page(index) and page-change({page:index}); item slot receives {data,index}. Page prop is watched. navBackward()/navForward() stop autoplay; indicator navigation does not. Autoplay wraps at the last page regardless of circular. The translate3d item window uses region/group roles and aria-hidden; the content uses aria-live=polite when autoplayInterval > 0 and off otherwise. Navigators and indicators have native labelled buttons. Source observation: totalPages can be zero or negative for a nonempty collection shorter than numVisible because the calculation is not clamped. Source-only CarouselRootParams {vertical?:boolean} and CarouselIndicatorParams {active?:boolean} are style parameter interfaces. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. The inherited base declares pt, ptOptions, unstyled and dt. The template has no explicit ptm/ptmi bindings. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. This family has no @ultimate/uix-styles entry. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. Metadata: CAROUSEL_METADATA.

## Public exports

@ultimate/vue#UCarousel
@ultimate/vue#createBaseCarousel
@ultimate/vue/carousel#UCarousel
@ultimate/vue/carousel#createBaseCarousel

## Owned source and evidence

packages/vue/src/carousel/BaseCarousel.ts
packages/vue/src/carousel/Carousel.vue
packages/vue/src/carousel/carousel-style.ts
packages/vue/src/carousel/index.ts

```text
packages/vue/src/carousel/Carousel.vue: name: "UCarousel"
packages/vue/src/carousel/BaseCarousel.ts: createBaseCarousel
packages/vue/src/carousel/carousel-style.ts: export const carouselStyleModule
packages/vue/src/carousel/index.ts: export { createBaseCarousel } from "./BaseCarousel";
packages/vue/src/index.ts: export * from "./carousel";
packages/vue/package.json: "./carousel": {
packages/vue/tsup.config.ts: "carousel/index"
packages/themes/src/presets/aura/index.ts: carousel,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/carousel/Carousel.vue: navBackward() {
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
