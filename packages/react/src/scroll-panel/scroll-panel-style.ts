/**
 * Ultimate-owned adaptation of PrimeReact's `ScrollPanelBase` css, shaped
 * to match `react-core`'s `useComponentBase` `styleModule: {css, classes}`
 * contract. Structural CSS is shared through
 * `@ultimate/uix-styles/scrollpanel` (ADR-082); classes remain local.
 */
import { style as css } from "@ultimate/uix-styles/scrollpanel";

const classes = {
  root: "u-scroll-panel u-component",
  contentContainer: "u-scroll-panel-content-container",
  content: "u-scroll-panel-content",
  barX: "u-scroll-panel-bar u-scroll-panel-bar-x",
  barY: "u-scroll-panel-bar u-scroll-panel-bar-y",
};

/** `useComponentBase`-shaped style module for `UScrollPanel`. */
export const scrollPanelStyleModule = { css, classes };
