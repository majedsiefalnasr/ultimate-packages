import type { StyleModule } from "@ultimate/react-core";
import { style as checkboxStyle } from "@ultimate/uix-styles/checkbox";

/**
 * Ultimate-owned adaptation of PrimeReact's `CheckboxBase` classes (see
 * `.vendor-extracted/react/checkbox/CheckboxBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. The structural
 * CSS is the shared `@ultimate/uix-styles/checkbox` module (ADR-082), so it
 * reads the Aura `checkbox` tokens and matches Angular and Vue.
 *
 * `p-highlight`, `p-disabled`, `p-invalid` and `p-variant-filled` stay
 * unrenamed: they are the shared modifier classes the stylesheets select.
 */
const css = /*css*/ `
    ${checkboxStyle}
`;

const classes = {
  root: (
    params: { checked?: boolean; disabled?: boolean; invalid?: boolean; filled?: boolean } = {}
  ) => [
    "u-checkbox u-component",
    {
      "u-checkbox-checked p-highlight": params.checked,
      "p-disabled": params.disabled,
      "p-invalid": params.invalid,
      "p-variant-filled": params.filled,
    },
  ],
  box: "u-checkbox-box",
  input: "u-checkbox-input",
  icon: "u-checkbox-icon",
};

/** `useComponentBase`-shaped style module for `UCheckbox`. */
export const checkboxStyleModule: StyleModule = { css, classes };
