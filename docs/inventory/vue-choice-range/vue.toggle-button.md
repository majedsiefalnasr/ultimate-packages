# Vue UToggleButton

ID: vue.toggle-button

Framework: vue; availability: public

## Authored interpretation

Native button that toggles a boolean value and shows an on or off label and optional icon.

## Framework surface

UToggleButton (Options API SFC ToggleButton.vue, name "UToggleButton") and createBaseToggleButton (BaseToggleButton.ts) plus toggleButtonStyleModule and ToggleButtonClassesParams (toggle-button-style.ts; not re-exported from index.ts). Base factory chain: createBaseX extends createBaseEditableHolder directly (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue), not createBaseInput, so there is no pcFluid injection or inherited variant prop; because the holder is created with its empty default style module, the factory overrides cx() over its own style module, so unstyled does not suppress its classes, and adds a mounted hook that registers that style module in addition to the base chain's hook. Declared props: onIcon, offIcon, onLabel ("Yes"), offLabel ("No"), readonly, tabindex, ariaLabelledby, ariaLabel, disabled, invalid, fluid (a plain own boolean prop) plus modelValue and defaultValue. Emits change (native click event) and blur (native event); no focus listener or emit. Template: one native button type="button" with the ripple directive (rippleDirective from ../ripple), tabindex, disabled, aria-pressed set from active, aria-label, aria-labelledby, aria-invalid set from invalid, @click bound to onChange and @blur; inside, a content span holding an icon span (rendered when onIcon or offIcon is set, class onIcon when active else offIcon) and a label span; no slots. active is dValue === true, so a truthy non-boolean model value renders as inactive. label is onLabel when active else offLabel, but a single space when isNotEmpty (from @ultimate/uix-utils/object) is false for either label. onChange returns before writing when disabled or readonly, otherwise writeValue(!active, event) then emits change. No readonly attribute is rendered. styleParams passes checked (active), disabled, invalid and fluid; the root renders u-toggle-button with u-toggle-button-checked, p-disabled, p-invalid and u-toggle-button-fluid. writeValue sets dValue and emits update:modelValue only when the component is controlled (modelValue passed, or neither modelValue nor defaultValue passed); value-change is always emitted. The css is hand-ported rather than imported from uix-styles. A toggle-button group context is not ported (source comment). Style module registered as togglebutton. Metadata: TOGGLE_BUTTON_METADATA.

## Public exports

@ultimate/vue#UToggleButton
@ultimate/vue/toggle-button#UToggleButton
@ultimate/vue#createBaseToggleButton
@ultimate/vue/toggle-button#createBaseToggleButton

## Owned source and evidence

packages/vue/src/toggle-button/BaseToggleButton.ts
packages/vue/src/toggle-button/ToggleButton.vue
packages/vue/src/toggle-button/index.ts
packages/vue/src/toggle-button/toggle-button-style.ts

```text
packages/vue/src/toggle-button/ToggleButton.vue: name: "UToggleButton"
packages/vue/src/toggle-button/ToggleButton.vue: emits: ["change", "blur"]
packages/vue/src/toggle-button/ToggleButton.vue: return this.dValue === true;
packages/vue/src/toggle-button/ToggleButton.vue: import { isNotEmpty } from "@ultimate/uix-utils/object";
packages/vue/src/toggle-button/ToggleButton.vue: this.writeValue(!this.active, event);
packages/vue/src/toggle-button/ToggleButton.vue: directives: { ripple: rippleDirective },
packages/vue/src/toggle-button/BaseToggleButton.ts: extends: createBaseEditableHolder(),
packages/vue/src/toggle-button/toggle-button-style.ts: export const toggleButtonStyleModule
packages/vue/src/toggle-button/index.ts: createBaseToggleButton
packages/vue/src/index.ts: export * from "./toggle-button";
packages/vue/package.json: "./toggle-button": {
```

## Relationships

package.ultimate.vue.toggle-button → [vue.toggle-button](vue.toggle-button.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue.ripple (pending cross-batch)
package.ultimate.uix-utils.object (pending cross-batch)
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
    "behavior": "The nine scoped Vue choice and range families pass their own spec files.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/checkbox/ src/checkbox-group/ src/radio-button/ src/toggle-button/ src/toggle-switch/ src/select-button/ src/rating/ src/slider/ src/knob/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: Test Files 9 passed (9); Tests 173 passed (173); exit 0",
    "limitations": "Vitest component tests only; no browser rendering, build, publication or accessibility audit. The run covers the nine families together, not this record alone.",
    "run": "docs/inventory/vue-choice-range/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. The inventory Node tests are run by the separate CI step \"Inventory tests\" (node --test scripts/inventory/*.test.mjs), not by test:scripts, whose glob is provenance-only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
