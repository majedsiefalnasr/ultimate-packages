import { style as virtualscrollerStyle } from "@ultimate/uix-styles/virtualscroller";

/**
 * `UBaseComponent`-shaped style module for `UScroller`. Composes the shared
 * `@ultimate/uix-styles/virtualscroller` token styles (loader mask/icon) with
 * structural layout CSS matching Prime's spacer + translated content model.
 * React `scroller` keeps its ADR-067 exemption from upstream Aura styling.
 */
const css = /*css*/ `
    ${virtualscrollerStyle}

    .u-scroller {
        position: relative;
        overflow: auto;
        contain: strict;
        transform: translateZ(0);
        will-change: scroll-position;
        outline: 0 none;
    }
    .u-scroller-content {
        position: absolute;
        top: 0;
        left: 0;
        min-height: 100%;
        min-width: 100%;
        will-change: transform;
    }
    .u-scroller-spacer {
        position: absolute;
        top: 0;
        left: 0;
        height: 1px;
        width: 1px;
        transform-origin: 0 0;
        pointer-events: none;
    }
    .u-scroller-loader {
        position: sticky;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }
    .u-scroller-loader-mask {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .u-scroller-loading > .u-scroller-content,
    .u-scroller-content-loading {
        transform: none !important;
        min-height: 0;
        position: sticky;
    }
    .u-scroller-inline .u-scroller-content {
        position: static;
    }
    .u-scroller-horizontal > .u-scroller-content {
        display: flex;
    }
    .u-scroller-row {
        display: flex;
    }
`;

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
