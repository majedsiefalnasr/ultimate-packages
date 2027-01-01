import type { StyleModule } from "@ultimate/react-core";
import { style } from "@ultimate/uix-styles/stepper";
import type { UStepperProps } from "./stepper";

/**
 * Ultimate-owned adaptation of PrimeReact's `StepperBase`/
 * `StepperPanelBase` styles (see `.vendor-extracted/react/stepper/
 * StepperBase.js`, `.vendor-extracted/react/stepperpanel/
 * StepperPanelBase.js`), shaped to match `useComponentBase`'s
 * `styleModule: {css, classes}` contract. Structural CSS comes from
 * `@ultimate/uix-styles/stepper` (ADR-082); only React's `headerPosition`
 * rules, which the other frameworks do not offer, are local.
 */
const css = `${style}
.u-stepper-header-bottom { align-items: flex-start; }
.u-stepper-header-top { align-items: flex-end; }
.u-stepper-header-bottom .u-step-header { flex-direction: column; }
.u-stepper-header-top .u-step-header { flex-direction: column-reverse; }
.u-stepper-header-left .u-step-header { flex-direction: row-reverse; }
`;

const classes = {
  root: (params: { orientation?: UStepperProps["orientation"]; linear?: boolean } = {}) => [
    "u-stepper u-component",
    params.orientation === "vertical" ? "u-stepper-vertical" : "u-stepper-horizontal",
    { "u-readonly": params.linear },
  ],
  nav: "u-stepper-nav u-step-list",
  header: (
    params: {
      active?: boolean;
      disabled?: boolean;
      position?: UStepperProps["headerPosition"];
    } = {}
  ) => [
    "u-stepper-header u-step",
    params.position ? `u-stepper-header-${params.position}` : "",
    {
      "u-stepper-header-active u-step-active": params.active,
      "u-stepper-header-disabled u-step-disabled": params.disabled,
    },
  ],
  headerAction: "u-stepper-header-action u-step-header",
  headerNumber: "u-stepper-header-number u-step-number",
  headerTitle: "u-stepper-header-title u-step-title",
  separator: "u-stepper-separator",
  stepItem: (params: { active?: boolean } = {}) => [
    "u-step-item",
    { "u-step-item-active": params.active },
  ],
  panels: "u-stepper-panels u-step-panels",
  panel: "u-stepper-panel u-step-panel",
  contentWrapper: "u-step-panel-content-wrapper",
  content: "u-step-panel-content",
};

export const stepperStyleModule: StyleModule = { css, classes };
