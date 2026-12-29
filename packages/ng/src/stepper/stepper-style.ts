import { style } from "@ultimate/uix-styles/stepper";

/**
 * Ultimate-owned adaptation of PrimeNG's Stepper family styles (see
 * `.vendor-extracted/ng/stepper/style/*.ts` — `StepperStyle`,
 * `StepListStyle`, `StepItemStyle`, `StepStyle`, `StepPanelsStyle`,
 * `StepPanelStyle`), shaped to match `UBaseComponent`'s
 * `styleModule: {css, classes}` contract. `classes` are
 * authored locally. Shared across all Angular
 * Stepper-family directives, matching real PrimeNG's own per-family style
 * registration granularity.
 * Structural CSS comes from `@ultimate/uix-styles/stepper` (ADR-082).
 */
const classes = {
  stepperRoot: "u-stepper u-component",
  stepListRoot: "u-step-list",
  stepItemRoot: (params: { active?: boolean } = {}) => [
    "u-step-item",
    { "u-step-item-active": params.active },
  ],
  stepRoot: (params: { active?: boolean; disabled?: boolean } = {}) => [
    "u-step",
    { "u-step-active": params.active, "u-step-disabled": params.disabled },
  ],
  stepHeader: "u-step-header",
  stepNumber: "u-step-number",
  stepTitle: "u-step-title",
  stepperSeparator: "u-stepper-separator",
  stepPanelsRoot: "u-step-panels",
  stepPanelRoot: "u-step-panel",
  stepPanelContentWrapper: "u-step-panel-content-wrapper",
  stepPanelContent: "u-step-panel-content",
};

export const stepperStyleModule = { css: style, classes };
