import { style } from "@ultimate/uix-styles/organizationchart";
import type { StyleModule } from "@ultimate/vue-core";

/** GAP-064 G3-E (record E-4). The CSS is shared through `@ultimate/uix-styles/organizationchart`. */
export const organizationChartStyleModule: StyleModule = {
  css: style,
  classes: {
    root: () => "u-organization-chart",
    node: () => "u-organization-chart-node",
    nodeContent: () => "u-organization-chart-node-content",
    children: () => "u-organization-chart-children",
  },
};
