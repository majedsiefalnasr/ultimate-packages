# Vue UFloatLabel

ID: vue.float-label

Framework: vue; availability: public

## Authored interpretation

Label wrapper that floats a slotted label by CSS :has selectors.

## Framework surface

UFloatLabel (FloatLabel.vue, name "UFloatLabel") and createBaseFloatLabel (BaseFloatLabel.ts) plus floatLabelStyleModule (float-label-style.ts). Base chain: createBaseComponent directly, componentName floatlabel, no v-model. Declared prop: variant (String, default "over"; in, over and on are styled but the value is not validated). No emits. Template: a root span rendering the default slot, class cx('root', { variant }) and v-bind ptmi('root') with inheritAttrs false, so pt, ptOptions and the fall-through attributes reach the root; unstyled and dt come from the base chain, and every instance already provides itself as $parentInstance through the vue-core pass-through mixin ($pcFloatLabel has no consumer and is not provided, ADR-090). The float behavior is pure CSS :has() with no JavaScript focus or value tracking. The CSS is the shared @ultimate/uix-styles/floatlabel module (ADR-082); it keys the float state on native focus and autofill selectors and on p-filled, p-inputwrapper-filled and p-inputwrapper-focus; p-invalid controls the invalid label colour, so the filled and invalid label states apply to UInputText and UTextarea. Style module registered as floatlabel. Metadata: FLOAT_LABEL_METADATA.

## Public exports

@ultimate/vue#UFloatLabel
@ultimate/vue/float-label#UFloatLabel
@ultimate/vue#createBaseFloatLabel
@ultimate/vue/float-label#createBaseFloatLabel

## Owned source and evidence

packages/vue/src/float-label/BaseFloatLabel.ts
packages/vue/src/float-label/FloatLabel.vue
packages/vue/src/float-label/float-label-style.ts
packages/vue/src/float-label/index.ts

```text
packages/vue/src/float-label/FloatLabel.vue: name: "UFloatLabel"
packages/vue/src/float-label/BaseFloatLabel.ts: variant: { type: String, default: "over" }
packages/vue/src/float-label/float-label-style.ts: export const floatLabelStyleModule
packages/uix-styles/src/floatlabel/index.ts: .u-float-label:has(input.p-filled) label
packages/vue/src/float-label/BaseFloatLabel.ts: export function createBaseFloatLabel
packages/vue/src/index.ts: export * from "./float-label";
packages/vue/package.json: "./float-label": {
```

## Relationships

package.ultimate.vue.float-label → [vue.float-label](vue.float-label.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.floatlabel (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The bounded Vue product specs for the text-entry families passed in one local run.",
    "run": "docs/inventory/vue-text-entry/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/input-text/ src/textarea/ src/input-mask/ src/input-otp/ src/password/ src/input-chips/ src/float-label/ src/ifta-label/ src/icon-field/ src/input-group/ --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Test Files  10 passed (10)\nTests  137 passed (137)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
