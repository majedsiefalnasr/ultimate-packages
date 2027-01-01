# Angular USelectButton

ID: angular.select-button

Framework: angular; availability: public

## Authored interpretation

Group of toggle buttons, one per option, supporting single or multiple selection, option accessors and a ControlValueAccessor contract.

## Framework surface

Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Its template binds no pt sections. From UBaseEditableHolder it inherits the disabled signal input, $disabled (disabled() or the setDisabledState signal), the ControlValueAccessor methods writeValue/registerOnChange/registerOnTouched/setDisabledState, and from UModelHolder the modelValue/$filled signals. The component extends UBaseEditableHolder, provides NG_VALUE_ACCESSOR via useExisting with multi, and overrides writeControlValue. Standalone, OnPush, ViewEncapsulation.None. Component selector u-select-button; componentName selectbutton. Composition: imports UToggleButton (from @ultimate/ng/toggle-button) and ReactiveFormsModule and renders one u-toggle-button per option in an @for loop, each bound with [formControl] to an entry of the optionControls computed array of FormControl<boolean>; each control's valueChanges subscription calls onOptionSelect, and the source has no explicit unsubscribe. A constructor effect syncs every control's value and disabled state with emitEvent false. Signal inputs: options (unknown[], default []), optionLabel, optionValue and optionDisabled (each a property name string or function), multiple (booleanAttribute, default false), allowEmpty (booleanAttribute, default true) and ariaLabelledBy (string). Output onChange: output<USelectButtonChangeEvent>() emitted from onOptionSelect with a synthetic new Event('change') as originalEvent and the new value. Exported type USelectButtonChangeEvent is { originalEvent: Event; value: unknown }. Host bindings: role group and aria-labelledby from ariaLabelledBy(). Selection compares by ===: single mode writes the option value or null (blocked when allowEmpty is false); multiple mode writes an array. classesParams returns the constant { invalid: false, fluid: false } because no invalid or fluid input exists. writeControlValue passes the value to setModelValue. No dedicated manifest subpath: @ultimate/ng/select-button is not in packages/ng/package.json exports, and the root barrel re-exports it from './select-button'. Public API: USelectButton (class), USelectButtonChangeEvent (type). Owned source-only declarations: SelectButtonClassesParams (invalid, fluid), selectButtonStyleModule (classes root only). CSS is hand-ported locally with no uix-styles import; root class u-select-button with p-invalid and u-select-button-fluid modifiers. Theme identity selectbutton matches componentName and the Aura components registry key selectbutton. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Metadata: SELECT_BUTTON_METADATA.

## Public exports

@ultimate/ng#USelectButton
@ultimate/ng#USelectButtonChangeEvent

## Owned source and evidence

packages/ng/src/select-button/index.ts
packages/ng/src/select-button/select-button.ts
packages/ng/src/select-button/select-button-style.ts

```text
packages/ng/src/select-button/index.ts: export { USelectButton }
packages/ng/src/select-button/select-button.ts: export class USelectButton extends UBaseEditableHolder
packages/ng/src/select-button/index.ts: export type { USelectButtonChangeEvent }
packages/ng/src/select-button/select-button.ts: import { UToggleButton } from "@ultimate/ng/toggle-button";
packages/ng/src/select-button/select-button.ts: return { invalid: false, fluid: false };
packages/ng/src/select-button/select-button.ts: this.onChange.emit({ originalEvent: new Event("change"), value: newValue });
packages/ng/src/select-button/select-button-style.ts: export interface SelectButtonClassesParams
packages/ng/src/select-button/select-button-style.ts: export const selectButtonStyleModule
packages/ng/src/index.ts: export * from "./select-button";
packages/themes/src/presets/aura/index.ts:     selectbutton: selectButton,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.select-button → [angular.select-button](angular.select-button.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng.toggle-button → [angular.toggle-button](angular.toggle-button.md) (reconciled family alias)
package.ultimate.component-metadata.records (pending cross-batch)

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
