# Angular USlider

ID: angular.slider

Framework: angular; availability: public

## Authored interpretation

Single or two-handle range slider with horizontal and vertical orientation, mouse and touch drag, keyboard stepping, an invalid state, change and slide-end outputs, pass-through and a ControlValueAccessor contract.

## Framework surface

Inherits dt, unstyled, pt and ptOptions from UBaseComponent; from UBaseEditableHolder it inherits the disabled signal input, $disabled (disabled() or the setDisabledState signal) and the ControlValueAccessor methods writeValue/registerOnChange/registerOnTouched/setDisabledState, and from UModelHolder the modelValue/$filled signals. The component extends UBaseEditableHolder, provides NG_VALUE_ACCESSOR and U_PARENT_INSTANCE through useExisting, declares the UBind host directive (ngAfterViewChecked sets the host and root attributes from ptms) and overrides writeControlValue. Standalone, OnPush, ViewEncapsulation.None. Component selector u-slider; componentName slider. Signal inputs: min (numberAttribute, default 0), max (numberAttribute, default 100), orientation ('horizontal' | 'vertical', default horizontal), step (number | undefined), range (booleanAttribute, default false), invalid (booleanAttribute, default false), tabindex (numberAttribute, default 0), and ariaLabel and ariaLabelledBy (string | undefined). Outputs: onChange: output<USliderChangeEvent>() emitted from updateValue, and onSlideEnd: output<USliderChangeEvent>() emitted from emitSlideEnd at the end of a mouse or touch drag and on a bar click. Exported type USliderChangeEvent is { originalEvent: Event; value: number | number[] }. Template: a range span plus one handle span (range false) or two handle spans (range true), bound to the range, handle, startHandler and endHandler pass-through sections; each handle has role=slider, tabindex bound to the tabindex input and removed when disabled, aria-valuemin, aria-valuenow, aria-valuemax, aria-orientation, and aria-label and aria-labelledby when supplied. The handles and the range are placed with inset-inline-start (horizontal) or bottom (vertical). Pointer input is mouse and touch: beginDrag adds document mousemove and mouseup, or touchmove, touchend and touchcancel, listeners that are removed when the drag ends and by a DestroyRef callback on destroy; touch follows the identifier that started the drag. The pointer is converted with Prime's relative step rule and mirrored when getComputedStyle(element).direction is rtl; a zero-size track is ignored. Host (click) calls onBarClick, which ignores the click that follows a drag and picks the nearest handle in range mode. Keyboard handling covers ArrowDown/ArrowLeft and ArrowUp/ArrowRight by step (default 1), PageDown/PageUp by (step || 1) * 10, Home and End. Range mode models [start, end] without sorting and falls back to [min, max] when modelValue is not an array. writeControlValue writes value ?? (range ? [min, min] : min) to setModelValue. Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/slider. Public API: USlider (class), USliderChangeEvent (type). Owned source-only declarations: sliderStyleModule (classes root, range, handle) and the SliderClassesParams interface. The CSS is the shared @ultimate/uix-styles/slider module (ADR-082, ADR-101); root classes are u-slider u-component, u-slider-horizontal or u-slider-vertical, p-disabled and p-invalid. unstyled (input or global) drops those classes and, in the base chain, skips theme-variable and component CSS registration. Theme identity slider matches componentName and the Aura components registry key slider. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Metadata: SLIDER_METADATA.

## Public exports

@ultimate/ng#USlider
@ultimate/ng#USliderChangeEvent
@ultimate/ng/slider#USlider
@ultimate/ng/slider#USliderChangeEvent

## Owned source and evidence

packages/ng/src/slider/index.ts
packages/ng/src/slider/slider.ts
packages/ng/src/slider/slider-style.ts

```text
packages/ng/src/slider/index.ts: export { USlider }
packages/ng/src/slider/slider.ts: export class USlider extends UBaseEditableHolder
packages/ng/src/slider/index.ts: export type { USliderChangeEvent }
packages/ng/src/slider/slider.ts: onSlideEnd = output<USliderChangeEvent>();
packages/ng/src/slider/slider.ts: document.addEventListener("mousemove", move);
packages/ng/src/slider/slider.ts: range = input(false, { transform: booleanAttribute });
packages/ng/src/slider/slider-style.ts: export const sliderStyleModule
packages/themes/src/presets/aura/index.ts:     slider,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/slider/slider.ts: hostDirectives: [UBind],
packages/ng/src/slider/slider.ts: invalid = input(false, { transform: booleanAttribute });
packages/ng/src/slider/slider.ts: document.addEventListener("touchmove", move, { passive: false });
packages/ng/src/slider/slider-style.ts: @ultimate/uix-styles/slider
```

## Relationships

package.ultimate.ng.slider → [angular.slider](angular.slider.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.slider (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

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
