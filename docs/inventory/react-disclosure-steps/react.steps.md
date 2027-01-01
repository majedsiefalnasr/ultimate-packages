# React USteps

ID: react.steps

Framework: react; availability: public

## Authored interpretation

Model-driven step indicator navigation with optional readonly mode.

## Framework surface

USteps forwards a ref and native attributes to nav. UStepsProps includes model, consumer-owned activeIndex (0), readonly (true), className, style, unstyled, pt and ptOptions. UStepsItem extends UMenuItem with target, className, style and template. The default link renders string icons as classes and other icons as React nodes. A template receives the item and UStepsTemplateOptions including the default element, click handler, classes, tabIndex, index and active and disabled flags. Hidden items retain their model positions. The active li carries aria-current="step". ArrowLeft, ArrowRight, Home and End move the roving tab stop. Enter and Space activate the focused link. A readonly or disabled item does not fire onSelect. Otherwise onSelect and item.command receive originalEvent, item and index. The stepsStyleModule adapter imports the shared Steps CSS. Its style module imports @ultimate/uix-styles/steps. Metadata: STEPS_METADATA.

## Public exports

@ultimate/react#USteps
@ultimate/react/steps#USteps
@ultimate/react#UStepsProps
@ultimate/react/steps#UStepsProps
@ultimate/react#UStepsItem
@ultimate/react/steps#UStepsItem
@ultimate/react#UStepsTemplateOptions
@ultimate/react/steps#UStepsTemplateOptions

## Owned source and evidence

packages/react/src/steps/index.ts
packages/react/src/steps/steps-style.ts
packages/react/src/steps/steps.tsx

```text
packages/react/src/steps/index.ts: export { USteps } from "./steps";
packages/react/src/steps/steps.tsx: componentName: "steps"
packages/react/src/steps/steps-style.ts: export const stepsStyleModule: StyleModule = { css, classes };
packages/react/src/steps/steps.tsx: export interface UStepsProps extends Omit<
packages/react/src/steps/steps.tsx: export const USteps = React.forwardRef<HTMLElement, UStepsProps>(function USteps(
packages/react/src/steps/steps.tsx: "aria-current": active ? ("step" as const) : undefined
packages/react/src/steps/steps.tsx: if (readonly || item.disabled) {
packages/react/src/steps/steps.tsx: import type { UMenuItem } from "../menu";
packages/react/src/index.ts: export * from "./steps";
packages/react/package.json: "./steps": {
packages/themes/src/presets/aura/index.ts:     steps,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/steps/index.ts: export type { UStepsProps, UStepsItem, UStepsTemplateOptions } from "./steps";
packages/react/src/steps/steps.tsx: item.command?.(selection)
packages/react/src/steps/steps-style.ts: import { style as css } from "@ultimate/uix-styles/steps";
packages/component-metadata/src/records/steps.ts: export const STEPS_METADATA: ComponentMetadata = {
```

## Relationships

package.ultimate.react.steps → [react.steps](react.steps.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.steps (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "Existing React product specifications passed: 4 test files and 65 tests.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/ --config /tmp/vitest-react129.config.mjs --maxWorkers=1 --no-file-parallelism",
    "outcome": "passed",
    "revision": "ac4fc25447d81612681a7a7a075ce569e0490498",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 4 passed (4); Tests 65 passed (65). React act(...) warnings appeared during accordion tests; all assertions passed.",
    "limitations": "Node v24.15.0 and pnpm; temporary Vitest config supplied css.postcss.plugins=[] to bypass discovery of the unrelated host /Users/majedsiefalnasr/postcss.config.mjs, which requires unavailable postcss-import. CSS PostCSS processing was therefore not exercised. React emitted act(...) warnings during accordion tests; all assertions passed.",
    "run": "docs/inventory/react-disclosure-steps/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. test:scripts is provenance-only and does not include inventory tests.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
