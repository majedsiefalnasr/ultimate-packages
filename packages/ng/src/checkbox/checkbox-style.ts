import { style as checkboxStyle } from "@ultimate/uix-styles/checkbox";

/**
 * Ultimate-owned adaptation of PrimeNG's `CheckboxStyle` (see
 * `.vendor-extracted/ng/checkbox/style/checkboxstyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. The structural
 * CSS is the shared `@ultimate/uix-styles/checkbox` module (ADR-082), so it
 * reads the Aura `checkbox` tokens and matches React and Vue.
 *
 * Two rules are Angular-only. The `.ng-invalid.ng-dirty` rule is PrimeNG's,
 * for the form-control state classes. The icon sizing rule exists because
 * `u-check-icon` and `u-minus-icon` are host elements around their `<svg>`,
 * where PrimeNG's icon is the `<svg>` itself.
 *
 * `p-highlight`, `p-disabled`, `p-invalid` and `p-variant-filled` stay
 * unrenamed: they are the shared modifier classes the stylesheets select.
 * PrimeNG's `p-inputfield-*` size classes become `u-inputfield-*`, which the
 * shared IconField stylesheet selects.
 */
const css = /*css*/ `
    ${checkboxStyle}

    .u-checkbox.ng-invalid.ng-dirty .u-checkbox-box {
        border-color: dt('checkbox.invalid.border.color');
    }

    .u-checkbox-icon > svg {
        display: block;
        width: 100%;
        height: 100%;
    }
`;

/** Params `UCheckbox` passes into `cx('root', params)`. */
export interface CheckboxClassesParams {
  checked?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined";
  size?: "small" | "large";
}

const classes = {
  root: (params: CheckboxClassesParams = {}) => [
    "u-checkbox u-component",
    {
      "u-checkbox-checked p-highlight": params.checked,
      "p-disabled": params.disabled,
      "p-invalid": params.invalid,
      "p-variant-filled": params.variant === "filled",
      "u-checkbox-sm u-inputfield-sm": params.size === "small",
      "u-checkbox-lg u-inputfield-lg": params.size === "large",
    },
  ],
  box: "u-checkbox-box",
  input: "u-checkbox-input",
  icon: "u-checkbox-icon",
};

/** `UBaseComponent`-shaped style module for `UCheckbox`. */
export const checkboxStyleModule = { css, classes };
