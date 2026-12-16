/**
 * Style module for `UChart`. Prime ships no Chart CSS and no Aura tokens
 * (Spec A1-b), so there is no `@ultimate/uix-styles/chart`: the root keeps
 * the class `p-chart` and the inline `position: relative` Prime applies.
 */
const css = /*css*/ ``;
const classes = {
  root: "p-chart",
};
/** Inline root style, as Prime Vue's `ChartStyle.inlineStyles.root`. */
export const chartRootStyle = { position: "relative" } as const;
/** `createBaseComponent`-shaped style module for `UChart`. */
export const chartStyleModule = { css, classes };
