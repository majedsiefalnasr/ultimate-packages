import { style } from "@ultimate/uix-styles/stepper";
import type { StyleModule } from "@ultimate/vue-core";

/**
 * Ultimate-owned adaptation of PrimeVue's Stepper family styles (see
 * `.vendor-extracted/vue/{stepper,step,stepitem,steplist,steppanel,
 * steppanels}/style/*.js`), shaped to match `createBaseComponent`'s
 * `styleModule: {css, classes}` contract. `classes` are
 * authored locally. Shared across
 * all 6 Vue Stepper-family components, matching this same capability's
 * Angular `stepper-style.ts` sibling's own per-family granularity.
 * Structural CSS comes from `@ultimate/uix-styles/stepper` (ADR-082).
 */
const classes = {
  stepperRoot: "u-stepper u-component",
  stepListRoot: "u-step-list",
  stepItemRoot: (params: Record<string, unknown> = {}) => [
    "u-step-item",
    { "u-step-item-active": Boolean(params.active) },
  ],
  stepRoot: (params: Record<string, unknown> = {}) => [
    "u-step",
    { "u-step-active": Boolean(params.active), "u-step-disabled": Boolean(params.disabled) },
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

export const stepperStyleModule: StyleModule = { css: style, classes };
