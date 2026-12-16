/**
 * Style module for `UChart`. Prime ships no Chart tokens (Spec A1-b), so there is
 * no `@ultimate/uix-styles/chart`: the root keeps the class `p-chart`. PrimeReact's
 * only rule, `.p-chart { position: relative }`, is applied inline on the root
 * (see `chart.tsx`) so it also holds when `unstyled` drops the class.
 */
const css = /*css*/ ``;

const classes = {
  root: "p-chart",
};

/** `useComponentBase`-shaped style module for `UChart`. */
export const chartStyleModule = { css, classes };
