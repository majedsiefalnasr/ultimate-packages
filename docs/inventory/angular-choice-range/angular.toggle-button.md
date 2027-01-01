# Angular UToggleButton

ID: angular.toggle-button

Framework: angular; availability: public

## Authored interpretation

Two-state button whose host element is the interactive role=button element, with on and off labels and a ControlValueAccessor contract.

## Framework surface

Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Its template binds no pt sections. From UBaseEditableHolder it inherits the disabled signal input, $disabled (disabled() or the setDisabledState signal), the ControlValueAccessor methods writeValue/registerOnChange/registerOnTouched/setDisabledState, and from UModelHolder the modelValue/$filled signals. The component extends UBaseEditableHolder, provides NG_VALUE_ACCESSOR via useExisting with multi, and overrides writeControlValue. Standalone, OnPush, ViewEncapsulation.None. Component selector u-toggle-button; componentName togglebutton. Signal inputs: onLabel (string, default 'Yes'), offLabel (string, default 'No') and fluid (booleanAttribute). No outputs. Host bindings: role button, aria-pressed 'true'/'false' from checked(), tabindex -1 when $disabled() else 0, (click)=handleToggle, (keydown.enter) and (keydown.space)=handleKeydown (preventDefault then toggle); a HostListener on blur calls onModelTouched. Template: a content span wrapping a label span showing onLabel or offLabel. writeControlValue sets checked to !!value and calls setModelValue(value); handleToggle writes the negated boolean to modelValue, onModelChange and onModelTouched. Disabled is exposed through tabindex and the skipped handler; the host sets no aria-disabled. USelectButton composes this component. Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/toggle-button. Public API: UToggleButton (class). Owned source-only declarations: ToggleButtonClassesParams (checked, disabled, fluid), toggleButtonStyleModule (classes root, content, icon, label; the icon key has no template element in this source). CSS is hand-ported locally with no uix-styles import; it contains a p-invalid selector that classesParams never emits. Root class u-toggle-button with u-toggle-button-checked, p-disabled and u-toggle-button-fluid. Theme identity togglebutton matches componentName and the Aura components registry key togglebutton. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Metadata: TOGGLE_BUTTON_METADATA. Observation: the component JSDoc lists fluid among the deliberately excluded inputs although a fluid input exists.

## Public exports

@ultimate/ng#UToggleButton
@ultimate/ng/toggle-button#UToggleButton

## Owned source and evidence

packages/ng/src/toggle-button/index.ts
packages/ng/src/toggle-button/toggle-button.ts
packages/ng/src/toggle-button/toggle-button-style.ts

```text
packages/ng/src/toggle-button/index.ts: export { UToggleButton }
packages/ng/src/toggle-button/toggle-button.ts: export class UToggleButton extends UBaseEditableHolder
packages/ng/src/toggle-button/toggle-button.ts: "[attr.role]": "'button'",
packages/ng/src/toggle-button/toggle-button.ts: @HostListener("blur")
packages/ng/src/toggle-button/toggle-button.ts: onLabel = input<string>("Yes");
packages/ng/src/toggle-button/toggle-button-style.ts: export interface ToggleButtonClassesParams
packages/ng/src/toggle-button/toggle-button-style.ts: export const toggleButtonStyleModule
packages/ng/src/toggle-button/toggle-button-style.ts: .u-toggle-button.p-invalid {
packages/themes/src/presets/aura/index.ts:     togglebutton: toggleButton,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.toggle-button → [angular.toggle-button](angular.toggle-button.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
