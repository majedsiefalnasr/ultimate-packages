# Vue UStepper

ID: vue.stepper

Framework: vue; availability: public

## Authored interpretation

Compound horizontal and vertical step navigation.

## Framework surface

UStepper (role=tablist) provides $pcStepper, syncs d_value and emits update:value on change. createBaseStepper declares value (String or Number, initially undefined) and linear=false. UStepList registers headers and updates separators. UStep and UStepPanel take optional values; inside UStepItem the item's value is used. UStep accepts disabled=false. Its presentation wrapper marks the active step with aria-current=step. The native button (role=tab) is disabled without a value or when !active && (linear || disabled). UStepPanel (role=tabpanel) associates itself with the header by aria-labelledby; the tab's aria-controls references this panel by ID. UStepPanels wraps the default slot. UStepPanel stays mounted with v-show and exposes active and activateCallback in its scoped slot. The callback updates the value directly, bypassing linear gating. UStepItem groups vertical steps. Styled vertical panels use u-collapsible enter and leave hooks. UStepItem requires value and forwards it to its UStep and UStepPanel. The internal UStepperSeparator reads pt.separator from UStepper. The Options API components inherit instance `pt`, `ptOptions`, `unstyled` and per-instance `dt` through createBaseComponent. ptmi merges root attributes and ptm supplies section attributes. The source-only stepperStyleModule imports @ultimate/uix-styles/stepper and uses the Aura stepper key. The component-metadata record defines the root UStepper props and events (value, linear, update:value); child components, slots, projected templates and inherited base-component inputs (pt, ptOptions, unstyled, dt) are deliberately not recorded there. Metadata: STEPPER_METADATA.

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
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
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
    "behavior": "The scoped existing Vue product suite passed locally.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/ --config ../../scripts/inventory/vue-disclosure-vitest.config.mjs --maxWorkers=1 --minWorkers=1",
    "revision": "3864a1d23b5ef0c5601ff740c104fdec4584d14d",
    "outcome": "passed",
    "limitations": "Local jsdom unit tests only with built workspace prerequisites and the committed inventory PostCSS override; not browser, accessibility, visual, published-package or remote CI verification.",
    "output": "Vitest 2.1.9: 4 files passed, 63 tests passed (accordion 9, tabs 17, stepper 21, steps 16).",
    "run": "docs/inventory/vue-disclosure-steps/product-run.json"
  },
  {
    "state": "failed",
    "behavior": "The first scoped Vue product-suite attempt was blocked before assertions by the host PostCSS configuration.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/ --maxWorkers=1 --minWorkers=1",
    "outcome": "failed",
    "revision": "3864a1d23b5ef0c5601ff740c104fdec4584d14d",
    "limitations": "Environment/configuration failure; no product assertion ran.",
    "output": "Vitest stopped before assertions because the ancestor /Users/majedsiefalnasr/postcss.config.mjs imports unavailable postcss-import.",
    "run": "docs/inventory/vue-disclosure-steps/product-attempts.json"
  },
  {
    "state": "failed",
    "behavior": "A retry with the committed PostCSS override failed before assertions because workspace build prerequisites were missing.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/ --config ../../scripts/inventory/vue-disclosure-vitest.config.mjs --maxWorkers=1 --minWorkers=1",
    "outcome": "failed",
    "revision": "3864a1d23b5ef0c5601ff740c104fdec4584d14d",
    "limitations": "Workspace build prerequisites had not yet been built; no product assertion ran. The subsequent run passed after building prerequisites.",
    "output": "Vitest collection failed for all four suites because the built @ultimate/vue-core entry was unavailable.",
    "run": "docs/inventory/vue-disclosure-steps/product-attempts.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Existing CI conditionally runs the root product-test script for non-docs changes; inventory tests are not included. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on non-docs scope and !cancelled(); no remote run or branch protection observed."
  }
]
```
