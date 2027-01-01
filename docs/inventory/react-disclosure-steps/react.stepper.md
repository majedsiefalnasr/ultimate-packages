# React UStepper

ID: react.stepper

Framework: react; availability: public

## Authored interpretation

Horizontal or vertical step navigation with customizable headers and panel content.

## Framework surface

UStepper forwards an HTMLDivElement ref. UStepperProps includes activeStep=0, linear=false, orientation="horizontal", headerPosition="right", onChangeStep, children, className, unstyled, pt and ptOptions. Horizontal headers support top, right, bottom and left title positions. Vertical layout pairs each header with its panel and uses u-collapsible motion in styled mode. The activeStep prop syncs internal state and bypasses linear gating. In non-linear mode, clicking an enabled, inactive header updates state and calls onChangeStep({originalEvent, index}). Linear mode blocks header activation. UStepperPanel is a marker, never rendered directly. UStepperPanelProps accepts header, headerTemplate, disabled, children, pt and ptOptions. The default button (role=tab) targets a tabpanel via aria-controls, and aria-labelledby points back to the button. The root is a tablist and the active header carries aria-current=step. A custom header receives UStepperPanelHeaderTemplateProps with index, active, disabled, id, ariaControls and clickCallback. Panels stay mounted, including inactive content. Render-function children receive UStepperPanelRenderProps with index, active, prevCallback and nextCallback. Navigation callbacks respect the first and last bounds and bypass header gating. The source-only stepperStyleModule combines @ultimate/uix-styles/stepper with local position rules. useComponentBase uses the Aura stepper key. Panel sections merge pt.stepperpanel with the panel's own pt. Both the root and @ultimate/react/stepper export the two components and four public types. Metadata: STEPPER_METADATA.

## Public exports

@ultimate/react#UStepper
@ultimate/react/stepper#UStepper
@ultimate/react#UStepperProps
@ultimate/react/stepper#UStepperProps
@ultimate/react#UStepperPanel
@ultimate/react/stepper#UStepperPanel
@ultimate/react#UStepperPanelProps
@ultimate/react/stepper#UStepperPanelProps
@ultimate/react#UStepperPanelRenderProps
@ultimate/react/stepper#UStepperPanelRenderProps
@ultimate/react#UStepperPanelHeaderTemplateProps
@ultimate/react/stepper#UStepperPanelHeaderTemplateProps

## Owned source and evidence

packages/react/src/stepper/index.ts
packages/react/src/stepper/stepper-panel.tsx
packages/react/src/stepper/stepper-style.ts
packages/react/src/stepper/stepper.tsx

```text
packages/react/src/stepper/index.ts: export { UStepper } from "./stepper";
packages/react/src/stepper/stepper.tsx: componentName: "stepper"
packages/react/src/stepper/stepper-style.ts: export const stepperStyleModule: StyleModule = { css, classes };
packages/react/src/stepper/stepper-panel.tsx: export const UStepperPanel: React.FC<UStepperPanelProps> = () => null;
packages/react/src/stepper/stepper.tsx: export interface UStepperProps {
packages/react/src/stepper/stepper-panel.tsx: export interface UStepperPanelRenderProps {
packages/react/src/stepper/stepper.tsx: "aria-current": active ? ("step" as const) : undefined,
packages/react/src/stepper/stepper.tsx: { role: "tablist" },
packages/react/src/index.ts: export * from "./stepper";
packages/react/package.json: "./stepper": {
packages/themes/src/presets/aura/index.ts:     stepper,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/stepper/stepper-panel.tsx: export interface UStepperPanelHeaderTemplateProps {
packages/react/src/stepper/stepper.tsx: "aria-labelledby": headerIdFor(index)
packages/react/src/stepper/stepper.tsx: animate={vertical && !isUnstyled}
packages/react/src/stepper/stepper-style.ts: import { style } from "@ultimate/uix-styles/stepper";
packages/component-metadata/src/records/stepper.ts: export const STEPPER_METADATA: ComponentMetadata = {
```

## Relationships

package.ultimate.react.stepper → [react.stepper](react.stepper.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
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
