# Vue UDivider

ID: vue.divider

Framework: vue; availability: public

## Authored interpretation

Horizontal or vertical separator with optional aligned slot content.

## Framework surface

UDivider and createBaseDivider are public; source-only dividerStyleModule. Props layout (horizontal), type (solid; supports solid|dashed|dotted) and align (null; left|center|right horizontally, top|center|bottom vertically). Root and content expose data-p from align/layout/type; dividerRootStyle computes inline justifyContent or alignItems. Root uses ptmi('root') and content uses ptm('content'). Optional default slot; no own emits. Separator role and aria-orientation follow layout. The shared @ultimate/uix-styles/divider CSS draws the rule in the selected type and positions slot content. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. The inherited base declares pt, ptOptions, unstyled and dt. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. The style module also exports the source-only dividerRootStyle helper. Metadata: DIVIDER_METADATA.

## Public exports

@ultimate/vue#UDivider
@ultimate/vue#createBaseDivider
@ultimate/vue/divider#UDivider
@ultimate/vue/divider#createBaseDivider

## Owned source and evidence

packages/vue/src/divider/BaseDivider.ts
packages/vue/src/divider/Divider.vue
packages/vue/src/divider/divider-style.ts
packages/vue/src/divider/index.ts

```text
packages/vue/src/divider/Divider.vue: name: "UDivider"
packages/vue/src/divider/BaseDivider.ts: createBaseDivider
packages/vue/src/divider/divider-style.ts: export const dividerStyleModule
packages/vue/src/divider/index.ts: export { createBaseDivider } from "./BaseDivider";
packages/vue/src/index.ts: export * from "./divider";
packages/vue/package.json: "./divider": {
packages/vue/tsup.config.ts: "divider/index"
packages/themes/src/presets/aura/index.ts: divider,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/divider/Divider.vue: :aria-orientation="layout"
packages/vue/src/divider/Divider.vue: v-bind="ptmi('root')"
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.divider (pending cross-batch)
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
