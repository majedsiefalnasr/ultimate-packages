/**
 * Ultimate-owned adaptation of `@primeuix/styles@2.0.3`'s `progressspinner`
 * structural rules (`src/progressspinner/index.ts`), shaped to match
 * `react-core`'s `useComponentBase`'s `styleModule: {css, classes}` contract.
 * The CSS is shared through `@ultimate/uix-styles/progressspinner` (ADR-082);
 * `classes` is per framework.
 */
import { style as css } from "@ultimate/uix-styles/progressspinner";

const classes = {
  root: "u-progress-spinner u-component",
  spin: "u-progress-spinner-spin",
  circle: "u-progress-spinner-circle",
};

/** `useComponentBase`-shaped style module for `UProgressSpinner`. */
export const progressSpinnerStyleModule = { css, classes };
