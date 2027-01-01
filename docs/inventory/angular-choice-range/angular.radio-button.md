# Angular URadioButton

ID: angular.radio-button

Framework: angular; availability: public

## Authored interpretation

Native radio control with value matching or binary mode, focus and click outputs, accessible names, pass-through and a ControlValueAccessor contract.

## Framework surface

Inherits dt, unstyled, pt and ptOptions from UBaseComponent; from UBaseEditableHolder it inherits the disabled signal input, $disabled (disabled() or the setDisabledState signal) and the ControlValueAccessor methods writeValue/registerOnChange/registerOnTouched/setDisabledState, and from UModelHolder the modelValue/$filled signals. The component extends UBaseEditableHolder, provides NG_VALUE_ACCESSOR via useExisting with multi, provides itself as U_PARENT_INSTANCE and overrides writeControlValue. The UBind host directive binds the host and root pass-through sections (ngAfterViewChecked calls setAttrs with ptms(['host', 'root'])), and the input, box and icon elements bind their own sections through ptm. Standalone, OnPush, ViewEncapsulation.None. Component selector u-radio-button; componentName radiobutton. Signal inputs: value (unknown), binary (booleanAttribute, default false), name, ariaLabel, ariaLabelledBy, inputId, required (booleanAttribute), tabindex (numberAttribute), inputClass, inputStyle, invalid, autofocus (applied through the UAutoFocus directive), variant (filled or outlined; there is no global input style fallback) and size (small or large). Outputs: onClick (URadioButtonClickEvent {originalEvent, value}), onFocus and onBlur (FocusEvent); focus() moves focus to the native input. Template: a native input type=radio (class from cx('input') merged with inputClass, inputStyle, id, name, checked, disabled, value, required, tabindex, aria-labelledby, aria-label, aria-invalid when invalid, uAutoFocus, and the focus, blur and change handlers) and a box div wrapping an icon div; there is no label element. writeControlValue sets checked to !!value in binary mode, otherwise to value === value(), then calls setModelValue(value); value matching stays a strict === comparison (ADR-107; PrimeNG uses equals). handleChange (ignored while $disabled()) sets checked, calls the private URadioSiblings helper, writes value() (or true in binary mode) to the model through writeModelValue and onModelChange, and emits onClick. URadioSiblings is an unexported root-provided service that holds the live radios; select() clears checked on the other radios with the same name and the same input form, because the browser unchecks the previous native radio but Angular forms do not write back to sibling accessors. There is no public registry or group component (ADR-107). Blur calls onModelTouched and emits onBlur, so the control is marked touched on blur. Host: class from cx('root') with checked, disabled, invalid, variant and size, plus data-p-checked, data-p-disabled and data-p. Root @ultimate/ng re-exports this component and the type URadioButtonClickEvent. Also exposed via @ultimate/ng/radio-button. Owned source-only declarations: RadioButtonClassesParams (checked, disabled, invalid, variant, size) and radioButtonStyleModule (classes root, box, input, icon). CSS is the shared @ultimate/uix-styles/radiobutton style interpolated by radioButtonStyleModule plus one Angular-only rule for the .u-radio-button.ng-invalid.ng-dirty box border. Root class u-radio-button u-component with the u-radio-button-checked, p-disabled, p-invalid, p-variant-filled, u-radio-button-sm u-inputfield-sm and u-radio-button-lg u-inputfield-lg modifiers. PrimeNG's deprecated styleClass and its RadioControlRegistry are not provided. Theme identity radiobutton matches componentName and the Aura components registry key radiobutton. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Metadata: RADIO_BUTTON_METADATA.

## Public exports

@ultimate/ng#URadioButton
@ultimate/ng/radio-button#URadioButton
@ultimate/ng#URadioButtonClickEvent
@ultimate/ng/radio-button#URadioButtonClickEvent

## Owned source and evidence

packages/ng/src/radio-button/index.ts
packages/ng/src/radio-button/radio-button.ts
packages/ng/src/radio-button/radio-button-style.ts

```text
packages/ng/src/radio-button/index.ts: export { URadioButton }
packages/ng/src/radio-button/radio-button.ts: export class URadioButton extends UBaseEditableHolder
packages/ng/src/radio-button/radio-button.ts: ariaLabel = input<string>();
packages/ng/src/radio-button/radio-button.ts: const isChecked = this.binary() ? !!value : value === this.value();
packages/ng/src/radio-button/radio-button-style.ts: export interface RadioButtonClassesParams
packages/ng/src/radio-button/radio-button-style.ts: export const radioButtonStyleModule
packages/ng/src/radio-button/index.ts: export type { URadioButtonClickEvent }
packages/ng/src/radio-button/radio-button.ts: class URadioSiblings {
packages/ng/src/radio-button/radio-button.ts: radio.checked.set(false);
packages/ng/src/radio-button/radio-button.ts: hostDirectives: [UBind],
packages/ng/src/radio-button/radio-button.ts: { provide: U_PARENT_INSTANCE, useExisting: URadioButton },
packages/ng/src/radio-button/radio-button.ts: [uAutoFocus]="autofocus()"
packages/ng/src/radio-button/radio-button.ts: this.onModelTouched();
packages/ng/src/radio-button/radio-button-style.ts: import { style as radioButtonStyle } from "@ultimate/uix-styles/radiobutton";
packages/ng/src/radio-button/radio-button-style.ts: "u-radio-button-sm u-inputfield-sm": params.size === "small",
packages/themes/src/presets/aura/index.ts:     radiobutton: radioButton,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.radio-button → [angular.radio-button](angular.radio-button.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.radiobutton (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng.autofocus (pending cross-batch)
package.ultimate.uix-utils.classnames (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, shared style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-choice-range/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
