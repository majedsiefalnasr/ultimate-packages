# Vue UPanel

ID: vue.panel

Framework: vue; availability: public

## Authored interpretation

Header and content container with optional collapse controls and footer.

## Framework surface

UPanel and createBasePanel are public; source-only panelStyleModule. Props header (null), toggleable (false), collapsed (false), showHeader (true). Slots header, default and footer. Emits before-toggle with {originalEvent,collapsed:old}, update:collapsed with the new boolean, and after-toggle with {originalEvent,collapsed:new}. The collapsed prop is watched; content renders when !toggleable || !d_collapsed. Composes UButton from ../button with pi pi-plus/minus icon strings (owned by #109). Generated headerId/contentId connect content aria-labelledby to the string header span. Source observation: with a header slot only, or showHeader=false, the region references an absent id; the icon-only toggle UButton has no explicit aria-label. Instance ids use a module-scope counter. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. The inherited base declares pt, ptOptions, unstyled and dt. The template has no explicit ptm/ptmi bindings. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. This family has no @ultimate/uix-styles entry. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. Metadata: PANEL_METADATA.

## Public exports

@ultimate/vue#UPanel
@ultimate/vue#createBasePanel
@ultimate/vue/panel#UPanel
@ultimate/vue/panel#createBasePanel

## Owned source and evidence

packages/vue/src/panel/BasePanel.ts
packages/vue/src/panel/Panel.vue
packages/vue/src/panel/index.ts
packages/vue/src/panel/panel-style.ts

```text
packages/vue/src/panel/Panel.vue: name: "UPanel"
packages/vue/src/panel/BasePanel.ts: createBasePanel
packages/vue/src/panel/panel-style.ts: export const panelStyleModule
packages/vue/src/panel/index.ts: export { createBasePanel } from "./BasePanel";
packages/vue/src/index.ts: export * from "./panel";
packages/vue/package.json: "./panel": {
packages/vue/tsup.config.ts: "panel/index"
packages/themes/src/presets/aura/index.ts: panel,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/panel/Panel.vue: emits: ["update:collapsed", "before-toggle", "after-toggle"],
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue.button (pending cross-batch)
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
