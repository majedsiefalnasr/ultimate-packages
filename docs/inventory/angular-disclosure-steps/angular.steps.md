# Angular USteps

ID: angular.steps

Framework: angular; availability: public

## Authored interpretation

Flat workflow progress indicator with optional command and router selection.

## Framework surface

USteps (u-steps) extends UBaseComponent. Inputs include model (UStepsItem[] = []), activeIndex (0), readonly (true), styleClass, style and inherited dt and unstyled. UStepsItem extends UMenuItem with styleClass and style for each rendered li. Native attributes stay on the host. The internal link template renders the original one-based model number and label. The longest matching visible routerLink determines aria-current. With a router and no match, activeIndex applies only to a plain step. Enabled links use roving focus with ArrowLeft, ArrowRight, Home and End. Enter and Space activate the link. A writable selection emits onSelect and invokes item.command with originalEvent, item and index. The stepsStyleModule adapter imports the shared Steps CSS. Its style module imports @ultimate/uix-styles/steps. Metadata: STEPS_METADATA.

## Public exports

@ultimate/ng#USteps
@ultimate/ng/steps#USteps
@ultimate/ng#UStepsItem
@ultimate/ng/steps#UStepsItem

## Owned source and evidence

packages/ng/src/steps/index.ts
packages/ng/src/steps/steps-style.ts
packages/ng/src/steps/steps.ts

```text
packages/ng/src/steps/index.ts: export { USteps, type UStepsItem } from "./steps";
packages/ng/src/index.ts: export * from "@ultimate/ng/steps";
packages/ng/package.json: "./steps"
packages/ng/src/steps/steps-style.ts: export const stepsStyleModule = { css, classes };
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     steps,
packages/ng/src/steps/steps.ts: export class USteps extends UBaseComponent
packages/ng/src/steps/steps.ts: import { UBaseComponent, type UMenuItem } from "@ultimate/ng-core";
packages/ng/src/steps/steps.ts: router.isActive(tree, false)
packages/ng/src/steps/steps.ts: protected readonly tabStop = computed(
packages/ng/src/steps/steps-style.ts: import { style as css } from "@ultimate/uix-styles/steps";
packages/component-metadata/src/records/steps.ts: export const STEPS_METADATA: ComponentMetadata = {
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng-core.api (pending cross-batch)
package.ultimate.uix-styles.steps (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, public composition/types and local style adapters exist; source evidence alone is not execution."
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
