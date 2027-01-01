# Angular USteps

ID: angular.steps

Framework: angular; availability: public

## Authored interpretation

Flat workflow progress indicator with optional command and router selection.

## Framework surface

USteps (u-steps) extends UBaseComponent. Inputs include model (UStepsItem[] = []), activeIndex (0), readonly (true), styleClass, style and inherited dt, unstyled, pt and ptOptions. Instance or global unstyled skips theme and component CSS registration and cx() classes; dt writes scoped variables. Its template binds no pt sections. UStepsItem extends UMenuItem with styleClass and style for each rendered li. Native attributes stay on the host. The internal link template renders the original one-based model number and label. The longest matching visible routerLink determines aria-current. With a router and no match, activeIndex applies only to a plain step. Enabled links use roving focus with ArrowLeft, ArrowRight, Home and End. Enter and Space activate the link. A writable selection emits onSelect and invokes item.command with originalEvent, item and index. The stepsStyleModule adapter imports the shared structural CSS from @ultimate/uix-styles/steps. Metadata: STEPS_METADATA.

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
package.ultimate.uix-utils.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, public composition/types and local style adapters exist; source evidence alone is not execution."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-disclosure-steps/product-run.json",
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
