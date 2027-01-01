# Vue USteps

ID: vue.steps

Framework: vue; availability: public

## Authored interpretation

Model-driven step navigation.

## Framework surface

USteps extends createBaseSteps with model ([]), activeStep (0), readonly (true) and inherited dt, unstyled, pt and ptOptions. Root attributes pass through to nav. Items support function-valued visible, disabled and label fields, class and style. The item slot receives item, index, active, label and props. The active li carries aria-current="step". ArrowRight, ArrowLeft, Home and End move the roving tab stop. Enter and Space activate the focused link. Enabled writable selections emit select and call item.command with originalEvent, item and the original model index. Internal selection follows activeStep and emits update:activeStep when interaction changes the index. The stepsStyleModule adapter imports the shared Steps CSS. Its style module imports @ultimate/uix-styles/steps. Metadata: STEPS_METADATA. Custom item slots can use props.action, props.step and props.label. The focused action falls back to the first eligible step when the active step is disabled or absent.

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
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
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
