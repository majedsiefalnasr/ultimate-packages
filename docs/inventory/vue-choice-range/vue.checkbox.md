# Vue UCheckbox

ID: vue.checkbox

Framework: vue; availability: public

## Authored interpretation

Native checkbox input with a decorative check or minus box, supporting binary mode, array-membership mode, an indeterminate state, an icon slot, pass-through and a UCheckboxGroup context.

## Framework surface

UCheckbox (Options API SFC Checkbox.vue, name "UCheckbox", inheritAttrs false) and createBaseCheckbox (BaseCheckbox.ts) plus checkboxStyleModule and CheckboxClassesParams (checkbox-style.ts; not re-exported from index.ts). Base factory chain: createBaseCheckbox extends createBaseInput({componentName: "checkbox", styleModule: checkboxStyleModule}) (vue-core base-input: size, fluid, variant props, resolvedVariant, resolvedFluid) over createBaseEditableHolder (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue), so cx, style registration under the Aura checkbox key, unstyled, per-instance dt and pt come from the shared base chain with no local cx or mounted shadow. Declared props: value, binary, indeterminate, trueValue, falseValue, disabled, readonly, required, tabindex, inputId, inputClass, inputStyle, ariaLabelledby, ariaLabel, invalid, name (plus inherited size, fluid, variant, modelValue, defaultValue). Emits: change, focus, blur, update:indeterminate; the input binds @focus, @blur and @change, so focus and blur are emitted with the native event. Template: a root div (cx root, data-p-checked, data-p-indeterminate, data-p-disabled, data-p, and getPTOptions('root'), which resolves through ptmi('root')) holding a native input type="checkbox" (id, cx input plus inputClass, inputStyle, value, name (the group's name inside a group), checked, tabindex, disabled, readonly, required, aria-labelledby, aria-label, aria-invalid when invalid, pt input) and a decorative box div (pt box) whose icon slot (scoped checked, indeterminate, class and dataP) defaults to UCheckIcon when checked or UMinusIcon when dIndeterminate, each aria-hidden with the pt icon section. Pass-through sections get the context {checked, indeterminate, disabled}. Group context: the component injects $pcCheckboxGroup (default undefined); inside a UCheckboxGroup it reads the group's dValue, uses its groupName and shows its invalid state on the root class only (the input's aria-invalid and the data-p invalid flag still read the checkbox's own invalid prop), and a change is written through the group's writeValue. checked is false whenever dIndeterminate is true; otherwise binary mode compares the value with trueValue and array mode uses contains(value, current value) from @ultimate/uix-utils/object. onChange restores the native checked and indeterminate state and returns when disabled or readonly; binary mode writes trueValue when indeterminate or unchecked and falseValue when checked; array mode filters value out with equals when checked or indeterminate and appends it otherwise; when dIndeterminate it then clears it and emits update:indeterminate false; then it calls writeValue(newValue, event) on the group or on itself and emits change with the native event. updateIndeterminate copies dIndeterminate to the native input.indeterminate in mounted, updated and the indeterminate watcher. styleParams passes checked, disabled, invalid (the group's inside a group), variant (resolvedVariant) and size: the root renders u-checkbox u-component with u-checkbox-checked, p-disabled, p-invalid, p-variant-filled (variant filled), u-checkbox-sm u-inputfield-sm (size small) and u-checkbox-lg u-inputfield-lg (size large); data-p lists the component's own invalid flag and the checked, disabled, filled and size flags. The css includes the style string imported from @ultimate/uix-styles/checkbox. The @primevue/forms integration is not ported (left to the separate Vue Forms spec). writeValue sets dValue and emits update:modelValue only when the component is controlled (modelValue passed, or neither modelValue nor defaultValue passed); value-change is always emitted. Style module registered as checkbox. checkbox.api.mdx is generated documentation and is excluded. Metadata: CHECKBOX_METADATA.

## Public exports

@ultimate/vue#UCheckbox
@ultimate/vue/checkbox#UCheckbox
@ultimate/vue#createBaseCheckbox
@ultimate/vue/checkbox#createBaseCheckbox

## Owned source and evidence

packages/vue/src/checkbox/BaseCheckbox.ts
packages/vue/src/checkbox/Checkbox.vue
packages/vue/src/checkbox/index.ts
packages/vue/src/checkbox/checkbox-style.ts

```text
packages/vue/src/checkbox/Checkbox.vue: name: "UCheckbox"
packages/vue/src/checkbox/Checkbox.vue: emits: ["change", "focus", "blur", "update:indeterminate"]
packages/vue/src/checkbox/Checkbox.vue: @focus="onFocus"
packages/vue/src/checkbox/Checkbox.vue: @change="onChange"
packages/vue/src/checkbox/Checkbox.vue: inheritAttrs: false,
packages/vue/src/checkbox/Checkbox.vue: $pcCheckboxGroup: { default: undefined },
packages/vue/src/checkbox/Checkbox.vue: const resolve = key === "root" ? this.ptmi : this.ptm;
packages/vue/src/checkbox/Checkbox.vue: name="icon"
packages/vue/src/checkbox/Checkbox.vue: this.$emit("update:indeterminate", false);
packages/vue/src/checkbox/BaseCheckbox.ts: extends: createBaseInput({ componentName: "checkbox", styleModule: checkboxStyleModule }),
packages/vue/src/checkbox/checkbox-style.ts: import { style as checkboxCss } from "@ultimate/uix-styles/checkbox";
packages/vue/src/checkbox/checkbox-style.ts: export const checkboxStyleModule
packages/vue/src/checkbox/checkbox-style.ts: "u-checkbox-sm u-inputfield-sm": size === "small",
packages/vue/src/checkbox/index.ts: createBaseCheckbox
packages/vue/src/index.ts: export * from "./checkbox";
packages/vue/package.json: "./checkbox": {
```

## Relationships

package.ultimate.vue.checkbox → [vue.checkbox](vue.checkbox.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.vue-core.icons (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.checkbox (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-utils.object (pending cross-batch)
package.ultimate.vue.checkbox-group → [vue.checkbox-group](vue.checkbox-group.md) (reconciled family alias)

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
