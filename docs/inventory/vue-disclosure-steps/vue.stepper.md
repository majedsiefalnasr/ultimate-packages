# Vue UStepper

ID: vue.stepper

Framework: vue; availability: public

## Authored interpretation

Compound horizontal and vertical step navigation.

## Framework surface

UStepper (role=tablist) provides $pcStepper, syncs d_value and emits update:value on change. createBaseStepper declares value (String or Number, initially undefined) and linear=false. UStepList registers headers and updates separators. UStep and UStepPanel take optional values; inside UStepItem the item's value is used. UStep accepts disabled=false. Its presentation wrapper marks the active step with aria-current=step. The native button (role=tab) is disabled without a value or when !active && (linear || disabled). UStepPanel (role=tabpanel) associates itself with the header by aria-labelledby; the tab's aria-controls references this panel by ID. UStepPanels wraps the default slot. UStepPanel stays mounted with v-show and exposes active and activateCallback in its scoped slot. The callback updates the value directly, bypassing linear gating. UStepItem groups vertical steps. Styled vertical panels use u-collapsible enter and leave hooks. UStepItem requires value and forwards it to its UStep and UStepPanel. The internal UStepperSeparator reads pt.separator from UStepper. The Options API components inherit instance `pt`, `ptOptions`, `unstyled` and per-instance `dt` through createBaseComponent. ptmi merges root attributes and ptm supplies section attributes. The source-only stepperStyleModule imports @ultimate/uix-styles/stepper and uses the Aura stepper key. The component-metadata record defines the root UStepper props and events (value, linear, update:value); child components, slots, projected templates and inherited base-component inputs (pt, ptOptions, unstyled, dt) are deliberately not recorded there. Metadata: STEPPER_METADATA. IDs are scoped to a per-instance useId prefix. The tab does not set aria-selected. The vertical panel uses createMotionTransitionHooks; unstyled and horizontal panels complete transition hooks immediately.

## Public exports

@ultimate/vue#UStepper
@ultimate/vue/stepper#UStepper
@ultimate/vue#UStepList
@ultimate/vue/stepper#UStepList
@ultimate/vue#UStep
@ultimate/vue/stepper#UStep
@ultimate/vue#UStepItem
@ultimate/vue/stepper#UStepItem
@ultimate/vue#UStepPanels
@ultimate/vue/stepper#UStepPanels
@ultimate/vue#UStepPanel
@ultimate/vue/stepper#UStepPanel
@ultimate/vue#createBaseStepper
@ultimate/vue/stepper#createBaseStepper

## Owned source and evidence

packages/vue/src/stepper/BaseStepper.ts
packages/vue/src/stepper/Step.vue
packages/vue/src/stepper/StepItem.vue
packages/vue/src/stepper/StepList.vue
packages/vue/src/stepper/StepPanel.vue
packages/vue/src/stepper/StepPanels.vue
packages/vue/src/stepper/Stepper.vue
packages/vue/src/stepper/StepperSeparator.vue
packages/vue/src/stepper/index.ts
packages/vue/src/stepper/stepper-style.ts

```text
packages/vue/src/stepper/index.ts: UStepper
packages/vue/src/stepper/Step.vue: !this.active && (this.$pcStepper.isStepDisabled() || this.disabled)
packages/vue/src/stepper/StepPanel.vue: :activateCallback="activate"
packages/vue/src/index.ts: export * from "./stepper";
.github/workflows/ci.yml: run: pnpm run test
packages/themes/src/presets/aura/index.ts:     stepper,
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule);
package.json: "test": "pnpm --filter @ultimate/themes run test && pnpm -r --filter '!@ultimate/themes' --if-present run test"
packages/vue/package.json: "test": "vitest run"
packages/vue/src/stepper/Step.vue: :aria-controls="panelId"
packages/vue/src/stepper/StepPanel.vue: :id="panelId"
packages/vue/src/stepper/StepPanel.vue: name: "u-collapsible"
packages/vue/src/stepper/stepper-style.ts: import { style } from "@ultimate/uix-styles/stepper";
packages/component-metadata/src/records/stepper.ts: export const STEPPER_METADATA: ComponentMetadata = {
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.stepper (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.vue-core.motion (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source inspection for #271 confirms the Stepper API, shared style import and metadata record. The recorded product runs apply to their historical revision."
  },
  {
    "state": "ci-enforced",
    "behavior": "Existing CI conditionally runs the root product-test script for non-docs changes; the separate Inventory tests step runs node --test scripts/inventory/*.test.mjs even for docs-only changes. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Product test conditional on non-docs scope; both steps require !cancelled(). No remote run or branch protection observed."
  },
  {
    "state": "verified",
    "behavior": "The scoped existing Vue product suite passed locally; accordion parts are exercised by the accordion suite.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: 5 files passed, 98 tests passed (accordion 9, tabs 17, stepper 34, steps 16, steps-gaps 22).",
    "limitations": "Local jsdom unit tests only; no browser, accessibility, visual, published-package or remote CI verification.",
    "run": "docs/inventory/vue-disclosure-steps/product-run.json"
  }
]
```
