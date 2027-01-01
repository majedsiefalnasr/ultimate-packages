import { style as virtualscrollerStyle } from "@ultimate/uix-styles/virtualscroller";

/**
 * `UBaseComponent`-shaped style module for `UScroller`. Consumes the shared
 * `@ultimate/uix-styles/virtualscroller` stylesheet (ADR-082).
 * React `scroller` keeps its ADR-067 exemption from upstream Aura styling.
 */
const css = virtualscrollerStyle;

const classes = {
  root: (params?: Record<string, unknown>) => [
    "u-scroller u-component",
    {
      "u-scroller-inline": Boolean(params?.inline),
      "u-scroller-both": params?.orientation === "both",
      "u-scroller-horizontal": params?.orientation === "horizontal",
    },
  ],
  content: (params?: Record<string, unknown>) => [
    "u-scroller-content",
    {
      "u-scroller-content-loading": Boolean(params?.loading),
    },
  ],
  spacer: () => "u-scroller-spacer",
  item: () => "u-scroller-item",
  row: () => "u-scroller-row",
  loader: (params?: Record<string, unknown>) => [
    "u-scroller-loader",
    {
      "u-scroller-loader-mask": !params?.hasLoaderTemplate,
    },
  ],
  loadingIcon: () => "u-scroller-loading-icon",
};

/** `UBaseComponent`-shaped style module for `UScroller`. */
export const scrollerStyleModule = { css, classes };
