import { style as radioButtonStyle } from "@ultimate/uix-styles/radiobutton";

/**
 * Ultimate-owned adaptation of PrimeNG's `RadioButtonStyle` (see
 * `.vendor-extracted/ng/radiobutton/style/radiobuttonstyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. The structural CSS
 * is the shared `@ultimate/uix-styles/radiobutton` module (ADR-082), so it reads
 * the Aura `radiobutton` tokens and matches Vue.
 *
 * The `.ng-invalid.ng-dirty` rule is PrimeNG's, for the form-control state classes.
 */
const css = /*css*/ `
    ${radioButtonStyle}

    .u-radio-button.ng-invalid.ng-dirty .u-radio-button-box {
        border-color: dt('radiobutton.invalid.border.color');
    }
`;

/** Params `URadioButton` passes into `cx('root', params)`. */
export interface RadioButtonClassesParams {
  checked?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined";
  size?: "small" | "large";
}

const classes = {
  root: (params: RadioButtonClassesParams = {}) => [
    "u-radio-button u-component",
    {
      "u-radio-button-checked": params.checked,
      "p-disabled": params.disabled,
      "p-invalid": params.invalid,
      "p-variant-filled": params.variant === "filled",
      "u-radio-button-sm u-inputfield-sm": params.size === "small",
      "u-radio-button-lg u-inputfield-lg": params.size === "large",
    },
  ],
  box: "u-radio-button-box",
  input: "u-radio-button-input",
  icon: "u-radio-button-icon",
};

/** `UBaseComponent`-shaped style module for `URadioButton`. */
export const radioButtonStyleModule = { css, classes };
