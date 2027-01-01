# Vue UToggleSwitch

ID: vue.toggle-switch

Framework: vue; availability: public

## Authored interpretation

Checkbox-based switch with a slider and handle, a handle slot and pass-through, toggling between configurable true and false values.

## Framework surface

UToggleSwitch (Options API SFC ToggleSwitch.vue, name "UToggleSwitch", inheritAttrs off) and createBaseToggleSwitch (BaseToggleSwitch.ts) plus toggleSwitchStyleModule and ToggleSwitchClassesParams (toggle-switch-style.ts; not re-exported from index.ts). Base factory chain: createBaseX extends createBaseEditableHolder({componentName: "toggleswitch", styleModule}) directly (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue), not createBaseInput, so there is no pcFluid injection or inherited variant prop; cx, style registration, unstyled, per-instance dt and pt come from the base chain. Declared props: trueValue (true), falseValue (false), readonly, tabindex, inputId, inputClass, inputStyle, ariaLabelledby, ariaLabel, disabled, invalid plus modelValue and defaultValue; it declares no name, value or fluid prop. Emits change (native event), focus and blur (native events). Template: root div with data-p-checked, data-p-disabled and data-p, placed through ptmi('root'), around one native input type="checkbox" role="switch" (id, checked, tabindex, disabled, readonly, aria-checked, aria-labelledby, aria-label, aria-invalid set from invalid, ptm('input')) with @focus, @blur and @change bound, and a slider div (ptm('slider')) containing a handle div (ptm('handle')) that renders the handle slot scoped with checked. checked is dValue === trueValue. onChange returns before writing when disabled or readonly; it writes falseValue when checked and trueValue otherwise, then emits change. styleParams passes checked, disabled and invalid; the root renders u-toggle-switch with u-toggle-switch-checked, p-disabled and p-invalid. writeValue sets dValue and emits update:modelValue only when the component is controlled (modelValue passed, or neither modelValue nor defaultValue passed); value-change is always emitted. The css is the shared @ultimate/uix-styles/toggleswitch module. Style module registered as toggleswitch. Metadata: TOGGLE_SWITCH_METADATA.

## Public exports

@ultimate/vue#UToggleSwitch
@ultimate/vue/toggle-switch#UToggleSwitch
@ultimate/vue#createBaseToggleSwitch
@ultimate/vue/toggle-switch#createBaseToggleSwitch

## Owned source and evidence

packages/vue/src/toggle-switch/BaseToggleSwitch.ts
packages/vue/src/toggle-switch/ToggleSwitch.vue
packages/vue/src/toggle-switch/index.ts
packages/vue/src/toggle-switch/toggle-switch-style.ts

```text
packages/vue/src/toggle-switch/ToggleSwitch.vue: name: "UToggleSwitch"
packages/vue/src/toggle-switch/ToggleSwitch.vue: emits: ["change", "focus", "blur"]
packages/vue/src/toggle-switch/ToggleSwitch.vue: role="switch"
packages/vue/src/toggle-switch/ToggleSwitch.vue: return this.dValue === this.trueValue;
packages/vue/src/toggle-switch/BaseToggleSwitch.ts: extends: createBaseEditableHolder({
packages/vue/src/toggle-switch/ToggleSwitch.vue: <slot name="handle" :checked="checked" />
packages/vue/src/toggle-switch/ToggleSwitch.vue: v-bind="ptmi('root')"
packages/vue/src/toggle-switch/toggle-switch-style.ts: @ultimate/uix-styles/toggleswitch
packages/vue/src/toggle-switch/toggle-switch-style.ts: export const toggleSwitchStyleModule
packages/vue/src/toggle-switch/index.ts: createBaseToggleSwitch
packages/vue/src/index.ts: export * from "./toggle-switch";
packages/vue/package.json: "./toggle-switch": {
```

## Relationships

package.ultimate.vue.toggle-switch → [vue.toggle-switch](vue.toggle-switch.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.toggleswitch (pending cross-batch)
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
