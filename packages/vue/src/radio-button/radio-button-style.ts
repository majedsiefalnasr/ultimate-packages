import { style as radioButtonCss } from "@ultimate/uix-styles/radiobutton";
import type { StyleModule } from "@ultimate/vue-core";

/**
 * Ultimate-owned adaptation of PrimeVue's `RadioButtonStyle`. The structural CSS
 * is the shared `@ultimate/uix-styles/radiobutton` module (ADR-082), so it reads
 * the Aura `radiobutton` tokens and matches Angular. The class names and the
 * `checked`/`disabled`/`invalid`/`variant`/`size` params follow upstream, with
 * the `p-radiobutton*` prefix translated to `u-radio-button*`.
 */
const css = /*css*/ `
    ${radioButtonCss}
`;

/** Params `URadioButton` passes into `cx('root', params)`. */
export interface RadioButtonClassesParams {
  checked?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  variant?: string | null;
  size?: string | null;
}

const classes = {
  root: (params: RadioButtonClassesParams = {}) => {
    const { checked, disabled, invalid, variant, size } = params;

    return [
      "u-radio-button u-component",
      {
        "u-radio-button-checked": Boolean(checked),
        "p-disabled": Boolean(disabled),
        "p-invalid": Boolean(invalid),
        "p-variant-filled": variant === "filled",
        "u-radio-button-sm u-inputfield-sm": size === "small",
        "u-radio-button-lg u-inputfield-lg": size === "large",
      },
    ];
  },
  box: "u-radio-button-box",
  input: "u-radio-button-input",
  icon: "u-radio-button-icon",
};

export const radioButtonStyleModule: StyleModule = { css, classes };
