# Angular UCheckbox

ID: angular.checkbox

Framework: angular; availability: public

## Authored interpretation

Native checkbox control with binary and array value modes, an indeterminate state, accessible names, an icon template, pass-through and a ControlValueAccessor contract.

## Framework surface

Inherits dt, unstyled, pt and ptOptions from UBaseComponent; from UBaseEditableHolder it inherits the disabled signal input, $disabled (disabled() or the setDisabledState signal) and the ControlValueAccessor methods writeValue/registerOnChange/registerOnTouched/setDisabledState, and from UModelHolder the modelValue/$filled signals. The component extends UBaseEditableHolder, provides NG_VALUE_ACCESSOR via useExisting with multi and provides itself as U_PARENT_INSTANCE. The UBind host directive binds the host and root pass-through sections (ngAfterViewChecked calls setAttrs with ptms(['host', 'root'])), and the input, box and icon elements bind their own sections through ptm. Standalone, OnPush, ViewEncapsulation.None. Component selector u-checkbox; componentName checkbox. Signal inputs: value (the array item), binary (booleanAttribute, default false), trueValue (default true), falseValue (default false), indeterminate (booleanAttribute), inputId, name, required, tabindex (numberAttribute), ariaLabel, ariaLabelledBy, inputClass, inputStyle, readonly, invalid, autofocus (applied through the UAutoFocus directive), variant (filled or outlined; there is no global input style fallback), size (small or large) and checkboxIcon (a class rendered on a span in place of the default check icon). There is no label input: an external <label for> on inputId, ariaLabel or ariaLabelledBy names the control. Outputs: onChange (UCheckboxChangeEvent {originalEvent, checked}), onFocus and onBlur (FocusEvent); focus() moves focus to the native input. Value modes: with binary, checked() compares modelValue with trueValue and a change writes trueValue or falseValue; without binary the value is an array, checked() uses contains(value, modelValue) from @ultimate/uix-utils/object, and a change removes value with equals or appends it, reading the current array from the host's own NgControl when one is injected so controls that share one array do not overwrite each other. indeterminate is mirrored into a linkedSignal (isIndeterminate): while it is set, checked() is false, the native input gets the indeterminate property (unlike PrimeNG, which only switches the icon; PrimeVue sets the native mixed state too), the minus icon renders, and the first user change clears it after writing trueValue (binary) or toggling the item. handleChange skips the write when $disabled() or readonly() is set, always restores the native checked and indeterminate properties from the model, and emits onChange only for an accepted change; there is no custom Space key handler. Blur emits onBlur and calls onModelTouched, so the control is marked touched on blur. writeControlValue calls setModelValue(value) and markForCheck, so an array changed in place re-renders. Template: a native input type=checkbox (class from cx('input') merged with inputClass, inputStyle, id, value, name, checked, indeterminate, disabled, required, readonly, tabindex, aria-labelledby, aria-label, aria-invalid when invalid, uAutoFocus, and the focus, blur and change handlers) and a box div. Inside the box an #icon template (UCheckboxIconContext {checked, class, dataP}) replaces the icons; otherwise, when checked, checkboxIcon renders a span or UCheckIcon from @ultimate/ng-core renders, and UMinusIcon renders while indeterminate, each aria-hidden. Host: class from cx('root') with checked, disabled, invalid, variant and size, plus data-p-highlight, data-p-checked, data-p-disabled and data-p (the invalid, checked, disabled, filled and size flags), as in PrimeNG. Root @ultimate/ng re-exports this component and the types UCheckboxChangeEvent and UCheckboxIconContext. Also exposed via @ultimate/ng/checkbox. Owned source-only declarations: CheckboxClassesParams (checked, disabled, invalid, variant, size) and checkboxStyleModule (classes root, box, input, icon). CSS is the shared @ultimate/uix-styles/checkbox style interpolated by checkboxStyleModule plus two Angular-only rules: PrimeNG's .u-checkbox.ng-invalid.ng-dirty box border, and an svg sizing rule for the u-check-icon and u-minus-icon host elements. Root class u-checkbox u-component with the u-checkbox-checked p-highlight, p-disabled, p-invalid, p-variant-filled, u-checkbox-sm u-inputfield-sm and u-checkbox-lg u-inputfield-lg modifiers. PrimeNG's deprecated styleClass, the formControl input, the p-checkBox and p-check-box selector aliases, pTemplate and the $pcCheckbox token are not provided (ADR-106). Theme identity checkbox matches componentName and the Aura components registry. CHECKBOX_METADATA in packages/component-metadata/src/records/checkbox.ts associates sourcePath packages/ng/src/checkbox/checkbox.ts with this source; the generated checkbox.api.mdx is an excluded documentation fixture. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components.

## Public exports

@ultimate/ng#UCheckbox
@ultimate/ng/checkbox#UCheckbox
@ultimate/ng#UCheckboxChangeEvent
@ultimate/ng/checkbox#UCheckboxChangeEvent
@ultimate/ng#UCheckboxIconContext
@ultimate/ng/checkbox#UCheckboxIconContext

## Owned source and evidence

packages/ng/src/checkbox/index.ts
packages/ng/src/checkbox/checkbox.ts
packages/ng/src/checkbox/checkbox-style.ts

```text
packages/ng/src/checkbox/index.ts: export { UCheckbox }
packages/ng/src/checkbox/index.ts: export type { UCheckboxChangeEvent, UCheckboxIconContext }
packages/ng/src/checkbox/checkbox.ts: export class UCheckbox extends UBaseEditableHolder
packages/ng/src/checkbox/checkbox.ts: binary = input(false, { transform: booleanAttribute });
packages/ng/src/checkbox/checkbox.ts: protected readonly isIndeterminate = linkedSignal(() => this.indeterminate());
packages/ng/src/checkbox/checkbox.ts: [indeterminate]="isIndeterminate()"
packages/ng/src/checkbox/checkbox.ts: : contains(this.value(), this.modelValue() as unknown[]);
packages/ng/src/checkbox/checkbox.ts: const control = this.injector.get(NgControl, null, { optional: true, self: true });
packages/ng/src/checkbox/checkbox.ts: hostDirectives: [UBind],
packages/ng/src/checkbox/checkbox.ts: { provide: U_PARENT_INSTANCE, useExisting: UCheckbox },
packages/ng/src/checkbox/checkbox.ts: this.onModelTouched();
packages/ng/src/checkbox/checkbox-style.ts: import { style as checkboxStyle } from "@ultimate/uix-styles/checkbox";
packages/ng/src/checkbox/checkbox-style.ts: export const checkboxStyleModule
packages/ng/src/checkbox/checkbox-style.ts: export interface CheckboxClassesParams
packages/ng/src/checkbox/checkbox-style.ts: "u-checkbox-sm u-inputfield-sm": params.size === "small",
packages/component-metadata/src/records/checkbox.ts: export const CHECKBOX_METADATA
packages/ng/src/checkbox/checkbox.ts: [attr.aria-label]="ariaLabel()"
packages/themes/src/presets/aura/index.ts:     checkbox,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.checkbox → [angular.checkbox](angular.checkbox.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.checkbox (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.icons (pending cross-batch)
package.ultimate.uix-utils.object (pending cross-batch)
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
