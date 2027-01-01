# Vue URadioButton

ID: vue.radio-button

Framework: vue; availability: public

## Authored interpretation

Native radio input with a decorative circle, holding either its own value or, in binary mode, a boolean, with focus and blur events and pass-through.

## Framework surface

URadioButton (Options API SFC RadioButton.vue, name URadioButton, inheritAttrs false, emits change, focus and blur) and createBaseRadioButton (BaseRadioButton.ts) plus radioButtonStyleModule and RadioButtonClassesParams (radio-button-style.ts; not re-exported from index.ts). createBaseRadioButton extends createBaseInput({componentName: 'radiobutton', styleModule: radioButtonStyleModule}) from vue-core, so cx, style registration under the Aura radiobutton key, unstyled, per-instance dt, pt, size and variant (resolvedVariant) come from the base chain. Props: value (any, default null), binary, readonly, tabindex (Number), inputId, inputClass, inputStyle, ariaLabelledby, ariaLabel, disabled, required, invalid and name, plus size and variant from the base. checked is dValue != null && (binary ? !!dValue : dValue === value), a strict === comparison (ADR-107). onChange does nothing while disabled or readonly; otherwise it writes value (or !checked in binary mode) through writeValue, calls clearSiblings and emits change. clearSiblings uses a module-level Set of mounted radios (added in mounted, removed in beforeUnmount) and sets dValue to null on the other radios with the same name and the same input form; it emits no update:modelValue, so radios bound to different models in one name group look unchecked while their models keep their last value. There is no public registry and no RadioButtonGroup (ADR-107). focus() calls the native input's focus; it is an Ultimate addition, as PrimeVue has no such method. Template: a root div with cx('root', styleParams), data-p-checked, data-p-disabled, data-p and getPTOptions('root') (ptmi); a native input type=radio with id, class cx('input') plus inputClass, inputStyle, value, name, checked, tabindex, disabled, readonly, required, aria-labelledby, aria-label, aria-invalid, getPTOptions('input') (ptm) and the change, focus and blur handlers; then a box div and an icon div bound to the box and icon sections. pt sections receive a {checked, disabled} context. CSS is the shared @ultimate/uix-styles/radiobutton style imported by radio-button-style.ts; classes root u-radio-button u-component with u-radio-button-checked, p-disabled, p-invalid, p-variant-filled and size modifiers, and box, input and icon classes. Root @ultimate/vue re-exports both exports, also exposed via @ultimate/vue/radio-button. Metadata: RADIO_BUTTON_METADATA.

## Public exports

@ultimate/vue#URadioButton
@ultimate/vue/radio-button#URadioButton
@ultimate/vue#createBaseRadioButton
@ultimate/vue/radio-button#createBaseRadioButton

## Owned source and evidence

packages/vue/src/radio-button/BaseRadioButton.ts
packages/vue/src/radio-button/RadioButton.vue
packages/vue/src/radio-button/index.ts
packages/vue/src/radio-button/radio-button-style.ts

```text
packages/vue/src/radio-button/RadioButton.vue: name: "URadioButton"
packages/vue/src/radio-button/RadioButton.vue: emits: ["change", "focus", "blur"]
packages/vue/src/radio-button/RadioButton.vue: this.dValue != null && (this.binary ? !!this.dValue : this.dValue === this.value)
packages/vue/src/radio-button/RadioButton.vue: const newValue = this.binary ? !this.checked : this.value;
packages/vue/src/radio-button/radio-button-style.ts: export const radioButtonStyleModule
packages/vue/src/radio-button/radio-button-style.ts: "u-radio-button-checked"
packages/vue/src/radio-button/index.ts: createBaseRadioButton
packages/vue/src/index.ts: export * from "./radio-button";
packages/vue/package.json: "./radio-button": {
packages/vue/src/radio-button/RadioButton.vue: inheritAttrs: false,
packages/vue/src/radio-button/RadioButton.vue: const radios = new Set();
packages/vue/src/radio-button/RadioButton.vue: radio.dValue = null;
packages/vue/src/radio-button/RadioButton.vue: v-bind="getPTOptions('root')"
packages/vue/src/radio-button/BaseRadioButton.ts: extends: createBaseInput({ componentName: "radiobutton", styleModule: radioButtonStyleModule }),
packages/vue/src/radio-button/radio-button-style.ts: import { style as radioButtonCss } from "@ultimate/uix-styles/radiobutton";
```

## Relationships

package.ultimate.vue.radio-button → [vue.radio-button](vue.radio-button.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.radiobutton (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and shared style module exist in source with a colocated spec; source inspection is not a passing test."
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
