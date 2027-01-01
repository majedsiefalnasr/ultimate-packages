/**
 * Ultimate-owned adaptation of PrimeNG's `ScrollPanelStyle` (see
 * `.vendor-extracted/ng/scrollpanel/style/scrollpanelstyle.ts`), shaped to
 * match `UBaseComponent`'s `{css, classes}` contract. Structural CSS is shared
 * through `@ultimate/uix-styles/scrollpanel` (ADR-082); classes remain local.
 */
import { style as css } from "@ultimate/uix-styles/scrollpanel";

const classes = {
  root: "u-scroll-panel u-component",
  contentContainer: "u-scroll-panel-content-container",
  content: "u-scroll-panel-content",
  barX: "u-scroll-panel-bar u-scroll-panel-bar-x",
  barY: "u-scroll-panel-bar u-scroll-panel-bar-y",
};

/** `UBaseComponent`-shaped style module for `UScrollPanel`. */
export const scrollPanelStyleModule = { css, classes };
