/**
 * Ultimate-owned adaptation of PrimeVue's `ScrollPanelStyle` (see
 * `.vendor-extracted/vue/scrollpanel/style/ScrollPanelStyle.js`), shaped to
 * match `vue-core`'s `{css, classes}` contract. Structural CSS is shared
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

/** `createBaseComponent`-shaped style module for `UScrollPanel`. */
export const scrollPanelStyleModule = { css, classes };
