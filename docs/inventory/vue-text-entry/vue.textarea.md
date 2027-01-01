# Vue UTextarea

ID: vue.textarea

Framework: vue; availability: public

## Authored interpretation

Native textarea with v-model, invalid/variant/fluid/size state classes and optional auto-resize.

## Framework surface

UTextarea (Textarea.vue, name "UTextarea") and createBaseTextarea (BaseTextarea.ts) plus textareaStyleModule and TextareaClassesParams (textarea-style.ts). Base factory chain: createBaseTextarea extends createBaseInput({ componentName: "textarea", styleModule }) (vue-core base-input: size, fluid, variant props, resolvedVariant, resolvedFluid) over createBaseEditableHolder (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue); because the base receives the component name and style module, unstyled, per-instance dt, pt and style registration come from the base chain and the factory no longer shadows cx() or mounted(). Declared props: autoResize, disabled, invalid, name, placeholder. Emits focus and blur; v-model through writeValue on input; no slots. inheritAttrs is false and the root binds ptmi('root') so other attributes, such as rows, reach the textarea. Template: one textarea with a template ref, a data-p token and aria-invalid from invalid. autoResize: a ResizeObserver is created in mounted only when autoResize is true at mount time and ResizeObserver exists; the observer callback uses requestAnimationFrame, and updated() and onInput call resize() when autoResize is true, which returns when the element has no offsetParent, then shrinks or grows style.height from scrollHeight; beforeUnmount disconnects the observer. styleParams passes invalid, fluid, filled (value-derived), variantFilled, autoResize and size. The style module is the shared @ultimate/uix-styles/textarea CSS (ADR-082); root class u-textarea u-component plus p-filled, p-invalid, p-variant-filled, u-textarea-fluid, u-textarea-resizable and u-textarea-sm or u-textarea-lg. Style module registered as textarea. The defaultValue-only mode has the same source observation as UInputText: writeValue does not update the value-derived filled state in that mode. Metadata: TEXTAREA_METADATA.

## Public exports

@ultimate/vue#UTextarea
@ultimate/vue/textarea#UTextarea
@ultimate/vue#createBaseTextarea
@ultimate/vue/textarea#createBaseTextarea

## Owned source and evidence

packages/vue/src/textarea/BaseTextarea.ts
packages/vue/src/textarea/Textarea.vue
packages/vue/src/textarea/index.ts
packages/vue/src/textarea/textarea-style.ts

```text
packages/vue/src/textarea/Textarea.vue: name: "UTextarea"
packages/vue/src/textarea/Textarea.vue: new ResizeObserver
packages/vue/src/textarea/Textarea.vue: !el.offsetParent
packages/vue/src/textarea/textarea-style.ts: export const textareaStyleModule
packages/vue/src/textarea/textarea-style.ts: "p-filled": Boolean(filled)
packages/vue/src/textarea/BaseTextarea.ts: export function createBaseTextarea
packages/vue/src/index.ts: export * from "./textarea";
packages/vue/package.json: "./textarea": {
```

## Relationships

package.ultimate.vue.textarea → [vue.textarea](vue.textarea.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.textarea (pending cross-batch)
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
