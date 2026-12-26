import type { StyleModule } from "@ultimate/react-core";

export const organizationChartStyleModule: StyleModule = {
  css: /*css*/ `
.u-organization-chart-node-content{display: inline-block;position: relative;border: 1px solid dt('organizationchart.node.border.color');background: dt('organizationchart.node.background');color: dt('organizationchart.node.color');padding: dt('organizationchart.node.padding');border-radius: dt('organizationchart.node.border.radius');transition: background dt('organizationchart.transition.duration'), border-color dt('organizationchart.transition.duration'), color dt('organizationchart.transition.duration'), box-shadow dt('organizationchart.transition.duration');}
.u-organization-chart-node-content:has(> button){padding: dt('organizationchart.node.toggleable.padding');}
.u-organization-chart-node[aria-selected="false"] > .u-organization-chart-node-content:hover{background: dt('organizationchart.node.hover.background');color: dt('organizationchart.node.hover.color');}
.u-organization-chart-node[aria-selected="true"] > .u-organization-chart-node-content{background: dt('organizationchart.node.selected.background');color: dt('organizationchart.node.selected.color');}
.u-organization-chart-node-content > button{position: absolute;inset-block-end: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));margin-inline-start: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));z-index: 2;inset-inline-start: 50%;user-select: none;cursor: pointer;width: dt('organizationchart.node.toggle.button.size');height: dt('organizationchart.node.toggle.button.size');text-decoration: none;background: dt('organizationchart.node.toggle.button.background');color: dt('organizationchart.node.toggle.button.color');border-radius: dt('organizationchart.node.toggle.button.border.radius');border: 1px solid dt('organizationchart.node.toggle.button.border.color');display: inline-flex;justify-content: center;align-items: center;outline-color: transparent;transition: background dt('organizationchart.transition.duration'), color dt('organizationchart.transition.duration'), border-color dt('organizationchart.transition.duration'), outline-color dt('organizationchart.transition.duration'), box-shadow dt('organizationchart.transition.duration');}
.u-organization-chart-node-content > button:hover{background: dt('organizationchart.node.toggle.button.hover.background');color: dt('organizationchart.node.toggle.button.hover.color');}
.u-organization-chart-node-content > button:focus-visible{box-shadow: dt('organizationchart.node.toggle.button.focus.ring.shadow');outline: dt('organizationchart.node.toggle.button.focus.ring.width') dt('organizationchart.node.toggle.button.focus.ring.style') dt('organizationchart.node.toggle.button.focus.ring.color');outline-offset: dt('organizationchart.node.toggle.button.focus.ring.offset');}
.u-organization-chart-node-content > button > span, .u-organization-chart-node-content > button > svg{position: relative;inset-block-start: 1px;}
.u-organization-chart-node[aria-selected] > .u-organization-chart-node-content{cursor: pointer;}
.u-organization-chart{display: flex;justify-content: center;overflow: auto;}
.u-organization-chart-node{position: relative;display: flex;flex-direction: column;align-items: center;min-width: max-content;padding: 0 dt('organizationchart.gutter');}
.u-organization-chart-children-rows{display: flex;flex-direction: column;align-items: center;}
.u-organization-chart-children{position: relative;display: flex;justify-content: center;margin-block-start: dt('organizationchart.connector.height');padding-block-start: dt('organizationchart.connector.height');}
.u-organization-chart-children::before{content: "";position: absolute;inset-block-start: calc(-1 * dt('organizationchart.connector.height'));inset-inline-start: 50%;margin-inline-start: -0.5px;width: 1px;height: dt('organizationchart.connector.height');background: dt('organizationchart.connector.color');}
.u-organization-chart-children > .u-organization-chart-node::before{content: "";box-sizing: border-box;position: absolute;inset-block-start: calc(-1 * dt('organizationchart.connector.height'));inset-inline-start: 0;width: 50%;height: dt('organizationchart.connector.height');border-inline-end: 1px solid dt('organizationchart.connector.color');border-block-start: 1px solid dt('organizationchart.connector.color');}
.u-organization-chart-children > .u-organization-chart-node::after{content: "";box-sizing: border-box;position: absolute;inset-block-start: calc(-1 * dt('organizationchart.connector.height'));inset-inline-end: 0;width: 50%;height: dt('organizationchart.connector.height');border-block-start: 1px solid dt('organizationchart.connector.color');}
.u-organization-chart-children > .u-organization-chart-node:first-child::before{border-block-start: 0 none;border-inline-end: 0 none;}
.u-organization-chart-children > .u-organization-chart-node:first-child::after{border-inline-start: 1px solid dt('organizationchart.connector.color');border-start-start-radius: dt('organizationchart.connector.border.radius');}
.u-organization-chart-children > .u-organization-chart-node:last-child::after{border-block-start: 0 none;}
.u-organization-chart-children > .u-organization-chart-node:last-child::before{border-start-end-radius: dt('organizationchart.connector.border.radius');}
.u-organization-chart-children > .u-organization-chart-node:only-child::before{border-inline-end: 1px solid dt('organizationchart.connector.color');border-start-end-radius: 0;}
.u-organization-chart-children > .u-organization-chart-node:only-child::after{border-inline-start: 0 none;border-start-start-radius: 0;}
`,
  classes: {
    root: () => "u-organization-chart",
    node: () => "u-organization-chart-node",
    nodeContent: () => "u-organization-chart-node-content",
    childrenRows: () => "u-organization-chart-children-rows",
    children: () => "u-organization-chart-children",
  },
};
