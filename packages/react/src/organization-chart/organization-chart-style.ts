import type { StyleModule } from "@ultimate/react-core";
import { style } from "@ultimate/uix-styles/organizationchart";

export const organizationChartStyleModule: StyleModule = {
  // Only React chunks children into rows, so that one rule stays local (ADR-082).
  css: `${style}
.u-organization-chart-children-rows{display: flex;flex-direction: column;align-items: center;}
`,
  classes: {
    root: () => "u-organization-chart",
    node: () => "u-organization-chart-node",
    nodeContent: () => "u-organization-chart-node-content",
    childrenRows: () => "u-organization-chart-children-rows",
    children: () => "u-organization-chart-children",
  },
};
