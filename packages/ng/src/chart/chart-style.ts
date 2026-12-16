/**
 * Prime ships no Chart CSS or design tokens, so the style module is only the
 * root class. The root's inline layout style lives on the host binding in
 * `chart.ts` (Spec A1-b).
 */
const classes = {
  root: "p-chart",
};

/** `UBaseComponent`-shaped style module for `UChart`. */
export const chartStyleModule = { css: "", classes };
