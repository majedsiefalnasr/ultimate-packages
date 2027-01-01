import { style as sharedCss } from "@ultimate/uix-styles/splitter";

/**
 * Ultimate-owned adaptation of PrimeVue's `Splitter` style, shaped to match
 * `createBaseComponent`'s `styleModule: {css, classes}` contract. Uses the shared
 * `@ultimate/uix-styles/splitter` structural CSS (Aura `splitter` tokens,
 * ADR-082).
 */
const css = sharedCss;

const classes = {
  root: (params?: Record<string, unknown>) =>
    ["u-splitter u-component", `u-splitter-${(params?.["layout"] as string) ?? "horizontal"}`].join(
      " "
    ),
  panel: (params?: Record<string, unknown>) => ({
    "u-splitter-panel": true,
    "u-splitter-panel-nested": Boolean(params?.["nested"]),
  }),
  gutter: "u-splitter-gutter",
  gutterHandle: "u-splitter-gutter-handle",
};

/** `createBaseComponent`-shaped style module for `USplitter`. */
export const splitterStyleModule = { css, classes };
