# Angular UToggleSwitch

ID: angular.toggle-switch

Framework: angular; availability: public

## Authored interpretation

On/off switch backed by a native checkbox input with role=switch, configurable true and false values, readonly, invalid, a handle template and a ControlValueAccessor contract.

## Framework surface

UToggleSwitch (selector u-toggle-switch, componentName toggleswitch) is a standalone OnPush component with ViewEncapsulation.None that extends UBaseEditableHolder, provides NG_VALUE_ACCESSOR and U_PARENT_INSTANCE through useExisting, declares the UBind host directive and overrides writeControlValue. It inherits dt, unstyled, pt and ptOptions from UBaseComponent, and the disabled signal input, $disabled and the ControlValueAccessor methods from UBaseEditableHolder. Signal inputs: trueValue (unknown, default true), falseValue (unknown, default false), tabindex (numberAttribute), inputId, name, required, readonly, invalid and autofocus (booleanAttribute, default false), ariaLabel and ariaLabelledBy. Output: onChange emitting UToggleSwitchChangeEvent {originalEvent, checked}. A contentChild #handle template (context UToggleSwitchHandleContext {checked}) replaces the handle content. checked is a plain arrow function returning modelValue() === trueValue(). Template: a native input type=checkbox role=switch bound through uBind to the input pass-through section, with id, checked, disabled, required, name, tabindex, aria-checked, aria-labelledby, aria-label, aria-invalid (set from invalid) and uAutoFocus, then a slider div and a handle div, each bound to its own pass-through section. The host carries data-p-checked, data-p-disabled and data-p, and ngAfterViewChecked binds the host and root sections. handleChange restores the native state and returns when disabled or readonly; otherwise it writes falseValue() when checked and trueValue() when not to modelValue and onModelChange and emits onChange. handleBlur calls onModelTouched, so the control is touched on blur, not on change. The style module imports the shared @ultimate/uix-styles/toggleswitch module and adds only the Angular .ng-invalid.ng-dirty rule; classes root (checked, disabled, invalid), input, slider and handle. Root class u-toggle-switch u-component with u-toggle-switch-checked, p-disabled and p-invalid. Theme identity toggleswitch matches componentName and the Aura components registry key toggleswitch. Root @ultimate/ng re-exports this component and the UToggleSwitchChangeEvent and UToggleSwitchHandleContext types; also exposed via @ultimate/ng/toggle-switch. Style module exports and class-parameter interfaces are source-only internals, not barrel exports. The style module exports ToggleSwitchClassesParams and toggleSwitchStyleModule. Metadata: TOGGLE_SWITCH_METADATA.

## Public exports

@ultimate/ng#UToggleSwitch
@ultimate/ng/toggle-switch#UToggleSwitch
@ultimate/ng#UToggleSwitchChangeEvent
@ultimate/ng/toggle-switch#UToggleSwitchChangeEvent
@ultimate/ng#UToggleSwitchHandleContext
@ultimate/ng/toggle-switch#UToggleSwitchHandleContext

## Owned source and evidence

packages/ng/src/toggle-switch/index.ts
packages/ng/src/toggle-switch/toggle-switch.ts
packages/ng/src/toggle-switch/toggle-switch-style.ts

```text
packages/ng/src/toggle-switch/index.ts: type UToggleSwitchChangeEvent,
packages/ng/src/toggle-switch/toggle-switch.ts: export class UToggleSwitch extends UBaseEditableHolder
packages/ng/src/toggle-switch/toggle-switch.ts: role="switch"
packages/ng/src/toggle-switch/toggle-switch.ts: readonly checked = () => this.modelValue() === this.trueValue();
packages/ng/src/toggle-switch/toggle-switch.ts: hostDirectives: [UBind],
packages/ng/src/toggle-switch/toggle-switch.ts: (blur)="handleBlur()"
packages/ng/src/toggle-switch/toggle-switch.ts: contentChild<TemplateRef<UToggleSwitchHandleContext>>
packages/ng/src/toggle-switch/toggle-switch-style.ts: @ultimate/uix-styles/toggleswitch
packages/ng/src/toggle-switch/toggle-switch.ts: trueValue = input<unknown>(true);
packages/ng/src/toggle-switch/toggle-switch-style.ts: export interface ToggleSwitchClassesParams
packages/ng/src/toggle-switch/toggle-switch-style.ts: export const toggleSwitchStyleModule
packages/themes/src/presets/aura/index.ts:     toggleswitch: toggleSwitch,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.toggle-switch → [angular.toggle-switch](angular.toggle-switch.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.toggleswitch (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng.autofocus (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, local style module and behavioral spec exist; source inspection is not a passing test."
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
