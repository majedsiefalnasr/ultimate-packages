import { style as css } from "@ultimate/uix-styles/inplace";

/**
 * Ultimate-owned adaptation of PrimeVue's `InplaceStyle`, shaped to match
 * `createBaseComponent`'s `styleModule: {css, classes}` contract. The
 * structural CSS is shared with Angular and React via
 * `@ultimate/uix-styles/inplace` (ADR-082, ADR-112).
 */
const classes = {
  root: () => ["u-inplace u-component"],
  display: "u-inplace-display",
  content: "u-inplace-content",
};

/** `createBaseComponent`-shaped style module for `UInplace`. */
export const inplaceStyleModule = { css, classes };
