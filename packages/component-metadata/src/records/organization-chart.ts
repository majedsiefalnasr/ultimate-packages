import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/organization-chart/organization-chart.tsx
 * - Vue: packages/vue/src/organization-chart/BaseOrganizationChart.ts, packages/vue/src/organization-chart/OrganizationChart.vue
 *
 * OrganizationChart exists in React and Vue only. Both declare `value` and `selectionMode`. React also declares
 * `selection` and `className` and calls `onSelectionChange`; Vue also declares `selectionKeys`, `collapsible` and
 * `collapsedKeys` and emits `update:selectionKeys` and `update:collapsedKeys`.
 * Accessibility: the root sets `role="tree"`, `aria-label` and `aria-multiselectable`; nodes set
 * `role="treeitem"`, `aria-expanded` and `aria-selected`, child lists `role="group"`, and the toggle sets
 * `aria-label` and `aria-expanded`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ORGANIZATION_CHART_METADATA: ComponentMetadata = {
  name: "OrganizationChart",
  category: "Data",
  description: "A tree diagram of nodes with optional selection and collapsible branches.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/organization-chart/organization-chart.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/organization-chart/BaseOrganizationChart.ts",
    },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "OrganizationChartNodeData[]", required: false },
        { name: "selectionMode", type: "SelectionMode | undefined", required: false },
        {
          name: "selection",
          type: "OrganizationChartNodeData | OrganizationChartNodeData[] | null | undefined",
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "selectionChange",
          frameworkName: "onSelectionChange",
          mechanism: "callback-prop",
          payloadDescription: "The new selection.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "null", default: "null", required: false },
        { name: "selectionKeys", type: "Object", default: "null", required: false },
        { name: "selectionMode", type: "String", default: "null", required: false },
        { name: "collapsible", type: "Boolean", default: "false", required: false },
        { name: "collapsedKeys", type: "Object", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "selectionKeysChange",
          frameworkName: "update:selectionKeys",
          mechanism: "emit",
          payloadDescription: "The new selection keys.",
        },
        {
          semanticId: "collapsedKeysChange",
          frameworkName: "update:collapsedKeys",
          mechanism: "emit",
          payloadDescription: "The new collapsed keys.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["tree", "treeitem", "group"],
    verifiedAriaAttributes: [
      "aria-label",
      "aria-multiselectable",
      "aria-expanded",
      "aria-selected",
    ],
  },
  style: { componentName: "organizationchart" },
};
