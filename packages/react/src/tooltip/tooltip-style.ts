import type { StyleModule } from "@ultimate/react-core";
import { style as tooltipStyle } from "@ultimate/uix-styles/tooltip";

// The structural CSS is the shared `@ultimate/uix-styles/tooltip` module
// (ADR-067), so it reads the Aura `tooltip` tokens in all three frameworks.
const css = /*css*/ `
    ${tooltipStyle}
`;

const classes = {
  root: (params: { position?: string } = {}) => [
    "u-tooltip u-component",
    `u-tooltip-${params.position ?? "right"}`,
  ],
  arrow: "u-tooltip-arrow",
  text: "u-tooltip-text",
};

export const tooltipStyleModule: StyleModule = { css, classes };
