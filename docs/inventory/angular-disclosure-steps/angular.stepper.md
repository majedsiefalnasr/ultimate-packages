# Angular UStepper

ID: angular.stepper

Framework: angular; availability: public

## Authored interpretation

Value-linked wizard headers and content panels with consumer-controlled navigation.

## Framework surface

UStepper (u-stepper, role=tablist) owns value = model<number | undefined>(undefined), valueChange and linear=false. updateValue(value: number) sets the model directly and isStepActive(value: number) compares values. UStepList tracks the order of its direct steps. UStep inserts a separator after each horizontal header except the last, including custom headers. UStepPanels projects its children. UStepItem groups a header and panel vertically. UStep and UStepPanel use the internal injectStepContext helper to read the enclosing UStepItem value in vertical mode or their own value in horizontal mode. A missing value disables the header and hides the panel. UStep marks the active host with aria-current=step. Its default button (role=tab) shows the number and projected title. The disabled input defaults to false. With a value, the button uses !active && (linear || disabled). The button references UStepPanel (role=tabpanel, exportAs uStepPanel) through aria-controls. The panel references the button through aria-labelledby. Inactive panels stay mounted with [hidden]. In a styled vertical group, u-collapsible motion delays hiding until leave completes. The optional motionOptions input overrides stepper pt.motion, which overrides panel pt.motion. Both #content templates expose active, value and activateCallback. UStepContentTemplateContext activates the header's own value and UStepPanelContentTemplateContext accepts a target value, like activate(value: number). These callbacks update the model directly. UStepperSeparator has aria-hidden=true. All seven public components extend UBaseComponent and expose pt, ptOptions, unstyled and per-instance dt. UBind applies host and section attributes. The source-only stepperStyleModule uses @ultimate/uix-styles/stepper with the Aura stepper key. The root and @ultimate/ng/stepper barrels export the components and both template context types. Metadata: STEPPER_METADATA.

## Public exports

@ultimate/ng#UStepper
@ultimate/ng/stepper#UStepper
@ultimate/ng#UStepList
@ultimate/ng/stepper#UStepList
@ultimate/ng#UStepItem
@ultimate/ng/stepper#UStepItem
@ultimate/ng#UStep
@ultimate/ng/stepper#UStep
@ultimate/ng#UStepPanels
@ultimate/ng/stepper#UStepPanels
@ultimate/ng#UStepPanel
@ultimate/ng/stepper#UStepPanel
@ultimate/ng#UStepperSeparator
@ultimate/ng/stepper#UStepperSeparator
@ultimate/ng#UStepContentTemplateContext
@ultimate/ng/stepper#UStepContentTemplateContext
@ultimate/ng#UStepPanelContentTemplateContext
@ultimate/ng/stepper#UStepPanelContentTemplateContext

## Owned source and evidence

packages/ng/src/stepper/index.ts
packages/ng/src/stepper/step-item.ts
packages/ng/src/stepper/step-list.ts
packages/ng/src/stepper/step-panel.ts
packages/ng/src/stepper/step-panels.ts
packages/ng/src/stepper/step.ts
packages/ng/src/stepper/stepper-separator.ts
packages/ng/src/stepper/stepper-style.ts
packages/ng/src/stepper/stepper.ts

```text
packages/ng/src/stepper/index.ts: export { UStepper } from "./stepper";
packages/ng/src/index.ts: export * from "@ultimate/ng/stepper";
packages/ng/package.json: "./stepper"
packages/ng/src/stepper/stepper-style.ts: export const stepperStyleModule = { css: style, classes };
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     stepper,
packages/ng/src/stepper/step-item.ts: export class UStepItem extends UBaseComponent
packages/ng/src/stepper/step-list.ts: export class UStepList extends UBaseComponent
packages/ng/src/stepper/step-panel.ts: export class UStepPanel extends UBaseComponent
packages/ng/src/stepper/step-panels.ts: export class UStepPanels extends UBaseComponent
packages/ng/src/stepper/step.ts: export class UStep extends UBaseComponent
packages/ng/src/stepper/stepper-separator.ts: export class UStepperSeparator extends UBaseComponent
packages/ng/src/stepper/stepper.ts: export class UStepper extends UBaseComponent
packages/ng/src/stepper/step.ts: export interface UStepContentTemplateContext {
packages/ng/src/stepper/step-panel.ts: export interface UStepPanelContentTemplateContext {
packages/ng/src/stepper/step-panel.ts: options.name ??= "u-collapsible";
packages/ng/src/stepper/stepper.ts: motionOptions = input<MotionOptions | undefined>(undefined);
packages/ng/src/stepper/step.ts: @if (showSeparator())
packages/ng/src/stepper/stepper-style.ts: import { style } from "@ultimate/uix-styles/stepper";
packages/component-metadata/src/records/stepper.ts: export const STEPPER_METADATA: ComponentMetadata = {
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.stepper (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source inspection for #271 confirms the Stepper API, shared style import and metadata record. The recorded product runs apply to their historical revision."
  },
  {
    "state": "verified",
    "behavior": "Existing bounded four-family Angular specs passed once (48 tests).",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/{accordion,tabs,stepper,steps}/*.spec.ts'",
    "outcome": "passed",
    "revision": "fcd2e02d28e0b9a678262d4731bb7ae31732d574",
    "output": "Exit 0. Vitest 4.0.8: Test Files 4 passed (4); Tests 48 passed (48). accordion 8, tabs 13, stepper 6, steps 21. Angular build completed; warnings NG8113 (UStepList and UStepPanels unused in VerticalStepperHost in src/g3c1-aura-styles.spec.ts), NG8102 (src/input-number/input-number.ts:90:19 step() ?? 1).",
    "run": "docs/inventory/angular-disclosure-steps/product-run.json",
    "limitations": "Local Angular unit-test environment only; not browser/visual, Storybook, package build, publication or remote CI verification. Coverage includes imported foundations, not full family/platform coverage; warnings were not repaired."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs Test step runs root pnpm run test, recursively including @ultimate/ng ng test --project=ng. Configuration only, not an observed successful remote run. Inventory tests are not in provenance-only test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional !cancelled() and classification scope != docs; branch protection and remote executions not observed."
  }
]
```
