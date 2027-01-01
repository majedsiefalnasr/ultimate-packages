import { style as css } from "@ultimate/uix-styles/progressbar";

/**
 * Ultimate-owned adaptation of PrimeVue's `ProgressBarStyle` (see
 * `.vendor-extracted/vue/progressbar/style/ProgressBarStyle.js`), shaped to
 * match `vue-core`'s `createBaseComponent`'s `styleModule: {css, classes}`
 * contract. The css is the shared
 * `@ultimate/uix-styles/progressbar` module (ADR-082).
 */

const classes = {
  root: (params?: Record<string, unknown>) => [
    "u-progress-bar u-component",
    { "u-progress-bar-indeterminate": params?.["mode"] === "indeterminate" },
  ],
  value: "u-progress-bar-value",
  label: "u-progress-bar-label",
};

/** `createBaseComponent`-shaped style module for `UProgressBar`. */
export const progressBarStyleModule = { css, classes };
