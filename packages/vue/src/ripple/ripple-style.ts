/**
 * Ripple style module for Vue `rippleDirective` (`v-ripple`).
 * Structural CSS is shared through `@ultimate/uix-styles/ripple` (ADR-074, ADR-082).
 */
import { style as css } from "@ultimate/uix-styles/ripple";

export const rippleStyleModule = {
  css,
  classes: {
    root: "u-ink",
  },
};
