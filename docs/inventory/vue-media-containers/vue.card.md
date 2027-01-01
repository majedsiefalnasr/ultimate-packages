# Vue UCard

ID: vue.card

Framework: vue; availability: public

## Authored interpretation

Card structure with named header, title, subtitle, content and footer slots.

## Framework surface

UCard and createBaseCard are public; source-only cardStyleModule. No own props or emits. Named slots header, title, subtitle, content and footer; no default slot. Caption is conditional on title/subtitle; body and content wrappers are always rendered. The SFC has inheritAttrs:false and extends its family base factory, which extends createBaseComponent from @ultimate/vue-core. Both the component and base factory are public at the package root and family subpath; declared dist paths do not establish publication. The local style module exports css/classes from its source file but is not barrel-exported. This family has no @ultimate/uix-styles entry. Aura preset registration is a source relationship, not rendered appearance evidence. Prime references are neutral provenance context. A0 (#170, ADR-077): UCard is the Vue passthrough pilot. Through createBaseComponent it takes pt, ptOptions, unstyled and dt props and pt:section:attribute attributes; the root binds ptmi('root') and each region binds ptm(section). Metadata: CARD_METADATA.

## Public exports

@ultimate/vue#UCard
@ultimate/vue#createBaseCard
@ultimate/vue/card#UCard
@ultimate/vue/card#createBaseCard

## Owned source and evidence

packages/vue/src/card/BaseCard.ts
packages/vue/src/card/Card.vue
packages/vue/src/card/card-style.ts
packages/vue/src/card/index.ts

```text
packages/vue/src/card/Card.vue: name: "UCard"
packages/vue/src/card/BaseCard.ts: createBaseCard
packages/vue/src/card/card-style.ts: export const cardStyleModule
packages/vue/src/card/index.ts: export { createBaseCard } from "./BaseCard";
packages/vue/src/index.ts: export * from "./card";
packages/vue/package.json: "./card": {
packages/vue/tsup.config.ts: "card/index"
packages/themes/src/presets/aura/index.ts: card,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/card/Card.vue: <slot name="subtitle" />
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
