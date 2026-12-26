import { style as imageCompareStyle } from "@ultimate/uix-styles/imagecompare";

/**
 * Shared structural CSS (ADR-082), with the Angular-only E1-V2 C1 span
 * positioning adjustment retained after the common D5 rule.
 */
const css = /*css*/ `
${imageCompareStyle}
.u-image-compare > span{top: auto;bottom: auto;height: 100%;}
`;

const classes = {
  root: () => ["u-image-compare u-component"],
  slider: "u-image-compare-slider",
};

/** `UBaseComponent`-shaped style module for `UImageCompare`. */
export const imageCompareStyleModule = { css, classes };
