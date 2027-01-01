/**
 * Prime ships no Chart CSS or design tokens, so the style module is only the
 * root class. The root's inline layout style lives on the host binding in
 * `chart.ts` (ADR-109).
 */
const classes = {
  root: "u-chart u-component",
};

/** `UBaseComponent`-shaped style module for `UChart`. */
export const chartStyleModule = { css: "", classes };
