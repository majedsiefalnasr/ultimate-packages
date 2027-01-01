# Vue UInputText

ID: vue.input-text

Framework: vue; availability: public

## Authored interpretation

Single native text input with v-model, value-derived filled state, invalid/variant/size/fluid classes, pass-through, unstyled, per-instance dt and focus/blur emits.

## Framework surface

UInputText (Options API SFC InputText.vue, name "UInputText", inheritAttrs false) and createBaseInputText (BaseInputText.ts) plus inputTextStyleModule and InputTextClassesParams (input-text-style.ts). Base factory chain: createBaseInputText extends createBaseInput({ componentName: 'inputtext', styleModule }) (vue-core base-input forwards the options to createBaseEditableHolder and createBaseComponent: size, fluid, variant props, resolvedVariant, resolvedFluid, modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue), so cx, style registration, unstyled, per-instance dt and pt come from the base chain and the factory shadows nothing. Declared props: disabled, invalid, name, placeholder (plus inherited size small|large, fluid, variant, modelValue, defaultValue, unstyled, dt, pt, ptOptions). Emits focus and blur (native event); update:modelValue and value-change come from writeValue on every native input event. Template: one input type="text" bound to dValue with aria-invalid, data-p and v-bind ptmi('root', { context: { filled, disabled } }); no slots. styleParams passes invalid, fluid (resolvedFluid), filled (the editable holder's value-derived filled), variantFilled (resolvedVariant === "filled") and size; the root resolver renders u-inputtext u-component with p-filled, p-invalid, p-variant-filled, u-inputtext-fluid, u-inputtext-sm and u-inputtext-lg. dataP is cn() over invalid, fluid, variant-derived filled and the size token. The CSS is the shared @ultimate/uix-styles/inputtext module (ADR-082), registered under the Aura key inputtext. Ancestor fluid detection resolves through pcFluid, which UFluid now provides (packages/vue/src/fluid/BaseFluid.ts); the explicit fluid prop overrides it. Source observation: writeValue updates dValue and emits update:modelValue only in controlled mode, so when only defaultValue is passed, the native input can change while the value-derived filled state remains stale. The forms integration (formField) is not implemented (separate Vue Forms spec). The decisions for this family are in ADR-086. Metadata: INPUT_TEXT_METADATA.

## Public exports

@ultimate/vue#UInputText
@ultimate/vue/input-text#UInputText
@ultimate/vue#createBaseInputText
@ultimate/vue/input-text#createBaseInputText

## Owned source and evidence

packages/vue/src/input-text/BaseInputText.ts
packages/vue/src/input-text/InputText.vue
packages/vue/src/input-text/index.ts
packages/vue/src/input-text/input-text-style.ts

```text
packages/vue/src/input-text/InputText.vue: name: "UInputText"
packages/vue/src/input-text/InputText.vue: filled: this.resolvedVariant === "filled"
packages/vue/src/input-text/input-text-style.ts: export const inputTextStyleModule
packages/vue/src/input-text/input-text-style.ts: "p-variant-filled"
packages/vue/src/input-text/BaseInputText.ts: export function createBaseInputText
packages/vue/src/index.ts: export * from "./input-text";
packages/vue/package.json: "./input-text": {
packages/vue/src/input-text/BaseInputText.ts: createBaseInput({ componentName: "inputtext", styleModule: inputTextStyleModule })
packages/vue/src/input-text/input-text-style.ts: "p-filled": Boolean(filled),
packages/vue/src/input-text/input-text-style.ts: import { style as inputTextStyle } from "@ultimate/uix-styles/inputtext";
packages/vue/src/fluid/BaseFluid.ts: return { pcFluid: this };
```

## Relationships

package.ultimate.vue.input-text → [vue.input-text](vue.input-text.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.inputtext (pending cross-batch)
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
