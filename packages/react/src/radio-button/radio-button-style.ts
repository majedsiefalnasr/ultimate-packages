import type { StyleModule } from "@ultimate/react-core";
import { style as radioButtonStyle } from "@ultimate/uix-styles/radiobutton";

/**
 * Ultimate-owned adaptation of PrimeReact's `RadioButtonBase` classes (see
 * `.vendor-extracted/react/radiobutton/RadioButtonBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. The structural
 * CSS is the shared `@ultimate/uix-styles/radiobutton` module (ADR-082), so it
 * reads the Aura `radiobutton` tokens and matches Angular and Vue.
 *
 * `p-disabled`, `p-invalid` and `p-variant-filled` stay unrenamed: they are the
 * shared modifier classes the stylesheets select.
 */
const css = /*css*/ `
    ${radioButtonStyle}
`;

const classes = {
  root: (
    params: { checked?: boolean; disabled?: boolean; invalid?: boolean; filled?: boolean } = {}
  ) => [
    "u-radio-button u-component",
    {
      "u-radio-button-checked": params.checked,
      "p-disabled": params.disabled,
      "p-invalid": params.invalid,
      "p-variant-filled": params.filled,
    },
  ],
  box: "u-radio-button-box",
  input: "u-radio-button-input",
  icon: "u-radio-button-icon",
};

/** `useComponentBase`-shaped style module for `URadioButton`. */
export const radioButtonStyleModule: StyleModule = { css, classes };
