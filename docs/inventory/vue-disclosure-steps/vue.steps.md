# Vue USteps

ID: vue.steps

Framework: vue; availability: public

## Authored interpretation

Model-driven step navigation.

## Framework surface

USteps extends createBaseSteps with model ([]), activeStep (0), readonly (true) and inherited dt, unstyled, pt and ptOptions. Root attributes pass through to nav. Items support function-valued visible, disabled and label fields, class and style. The item slot receives item, index, active, label and props. The active li carries aria-current="step". ArrowRight, ArrowLeft, Home and End move the roving tab stop. Enter and Space activate the focused link. Enabled writable selections emit select and call item.command with originalEvent, item and the original model index. Internal selection follows activeStep and emits update:activeStep when interaction changes the index. The stepsStyleModule adapter imports the shared Steps CSS. Its style module imports @ultimate/uix-styles/steps. Metadata: STEPS_METADATA.

## Public exports

@ultimate/vue#USteps
@ultimate/vue/steps#USteps
@ultimate/vue#createBaseSteps
@ultimate/vue/steps#createBaseSteps

## Owned source and evidence

packages/vue/src/steps/BaseSteps.ts
packages/vue/src/steps/Steps.vue
packages/vue/src/steps/index.ts
packages/vue/src/steps/steps-style.ts

```text
packages/vue/src/steps/index.ts: USteps
packages/vue/src/steps/Steps.vue: if (item.command) item.command
packages/vue/src/steps/Steps.vue: case "ArrowRight"
packages/vue/src/index.ts: export * from "./steps";
.github/workflows/ci.yml: run: pnpm run test
packages/themes/src/presets/aura/index.ts:     steps,
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule);
package.json: "test": "pnpm --filter @ultimate/themes run test && pnpm -r --filter '!@ultimate/themes' --if-present run test"
packages/vue/package.json: "test": "vitest run"
packages/vue/src/steps/Steps.vue: this.$emit("update:activeStep", index)
packages/vue/src/steps/Steps.vue: name="item"
packages/vue/src/steps/steps-style.ts: import { style as css } from "@ultimate/uix-styles/steps";
packages/component-metadata/src/records/steps.ts: export const STEPS_METADATA: ComponentMetadata = {
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.steps (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The documented public entries and family implementation are source-present."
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
