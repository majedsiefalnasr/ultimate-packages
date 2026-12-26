/**
 * Ultimate-owned adaptation of PrimeNG's `ProgressSpinnerStyle` (see
 * `.vendor-extracted/ng/progressspinner/style/progressspinnerstyle.ts`),
 * shaped to match `UBaseComponent`'s `styleModule: {css, classes}`
 * contract. The CSS is shared through `@ultimate/uix-styles/progressspinner`
 * (ADR-082); `classes` is per framework.
 */
import { style as css } from "@ultimate/uix-styles/progressspinner";

const classes = {
  root: "u-progress-spinner u-component",
  spin: "u-progress-spinner-spin",
  circle: "u-progress-spinner-circle",
};

/** `UBaseComponent`-shaped style module for `UProgressSpinner`. */
export const progressSpinnerStyleModule = { css, classes };
