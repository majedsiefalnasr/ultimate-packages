/**
 * Ultimate-owned adaptation of PrimeVue's `ProgressSpinnerStyle` (see
 * `.vendor-extracted/vue/progressspinner/style/ProgressSpinnerStyle.js`),
 * shaped to match `vue-core`'s `createBaseComponent`'s
 * `styleModule: {css, classes}` contract. The CSS is shared through
 * `@ultimate/uix-styles/progressspinner` (ADR-082); `classes` is per framework.
 */
import { style as css } from "@ultimate/uix-styles/progressspinner";

const classes = {
  root: "u-progress-spinner u-component",
  spin: "u-progress-spinner-spin",
  circle: "u-progress-spinner-circle",
};

/** `createBaseComponent`-shaped style module for `UProgressSpinner`. */
export const progressSpinnerStyleModule = { css, classes };
