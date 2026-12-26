import { style as css } from "@ultimate/uix-styles/inplace";

/**
 * Ultimate-owned adaptation of PrimeNG's `InplaceStyle`, shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. The structural
 * CSS is shared with React and Vue via `@ultimate/uix-styles/inplace` (ADR-082,
 * ADR-112).
 */
const classes = {
  root: () => ["u-inplace u-component"],
  display: "u-inplace-display",
  content: "u-inplace-content",
};

/** `UBaseComponent`-shaped style module for `UInplace`. */
export const inplaceStyleModule = { css, classes };
