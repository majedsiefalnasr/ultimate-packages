# Vue UIftaLabel

ID: vue.ifta-label

Framework: vue; availability: public

## Authored interpretation

Label wrapper positioning a slotted label above the input by CSS.

## Framework surface

UIftaLabel (IftaLabel.vue, name "UIftaLabel") and createBaseIftaLabel (BaseIftaLabel.ts) plus iftaLabelStyleModule (ifta-label-style.ts). Base chain: createBaseComponent directly, componentName iftalabel; no props beyond the inherited unstyled, dt, pt and ptOptions, no emits, no v-model. Template: a root span rendering the default slot, with inheritAttrs: false and ptmi('root') bound on the root. Every instance provides itself as $parentInstance through the vue-core pass-through mixin. Behavior is pure CSS :has() from the shared @ultimate/uix-styles/iftalabel module (ADR-082, ADR-092): the invalid selector .u-ifta-label:has(.p-invalid) label matches UInputText and UTextarea, and the padding rules target u-inputtext, u-textarea and the select classes. No Vue component style resolver emits p-inputwrapper-focus yet, so the focus-colour rule matches focus on a native input or textarea in the wrapper, not a wrapper-level focus class. Style module registered as iftalabel. Metadata: IFTA_LABEL_METADATA.

## Public exports

@ultimate/vue#UIftaLabel
@ultimate/vue/ifta-label#UIftaLabel
@ultimate/vue#createBaseIftaLabel
@ultimate/vue/ifta-label#createBaseIftaLabel

## Owned source and evidence

packages/vue/src/ifta-label/BaseIftaLabel.ts
packages/vue/src/ifta-label/IftaLabel.vue
packages/vue/src/ifta-label/ifta-label-style.ts
packages/vue/src/ifta-label/index.ts

```text
packages/vue/src/ifta-label/IftaLabel.vue: name: "UIftaLabel"
packages/vue/src/ifta-label/ifta-label-style.ts: export const iftaLabelStyleModule
packages/uix-styles/src/iftalabel/index.ts: .u-ifta-label:has(.p-invalid) label
packages/vue/src/ifta-label/BaseIftaLabel.ts: export function createBaseIftaLabel
packages/vue/src/index.ts: export * from "./ifta-label";
packages/vue/package.json: "./ifta-label": {
```

## Relationships

package.ultimate.vue.ifta-label → [vue.ifta-label](vue.ifta-label.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.iftalabel (pending cross-batch)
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
