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
    "behavior": "Inspected component, types, owned composition, shared style import and metadata record exist in source. Source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The scoped React disclosure-steps run passed (5 files, 102 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 5 passed (5)\nTests 102 passed (102)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-disclosure-steps/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs); test:scripts covers provenance only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
