import { style as imageCompareStyle } from "@ultimate/uix-styles/imagecompare";

/** Shared structural CSS (ADR-082), including the G3-E D5 span positioning. */
const css = imageCompareStyle;

const classes = {
  root: () => ["u-image-compare u-component"],
  slider: "u-image-compare-slider",
};

/** `createBaseComponent`-shaped style module for `UImageCompare`. */
export const imageCompareStyleModule = { css, classes };
