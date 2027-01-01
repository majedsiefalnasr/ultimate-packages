/**
 * Style module for `UChart`. Prime ships no Chart tokens (ADR-109), so there is
 * no `@ultimate/uix-styles/chart`: the root keeps the class `u-chart`. PrimeReact's
 * only rule, `.u-chart { position: relative }`, is applied inline on the root
 * (see `chart.tsx`) so it also holds when `unstyled` drops the class.
 */
const css = /*css*/ ``;

const classes = {
  root: "u-chart u-component",
};

/** `useComponentBase`-shaped style module for `UChart`. */
export const chartStyleModule = { css, classes };
