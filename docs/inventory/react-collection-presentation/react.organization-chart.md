# React UOrganizationChart

ID: react.organization-chart

Framework: react; availability: public

## Authored interpretation

Render a hierarchy of labelled nodes as an expandable tree with optional single or multiple node selection.

## Framework surface

UOrganizationChart renders UOrganizationChartProps: value (OrganizationChartNodeData[]), selectionMode (SelectionMode type imported from @ultimate/uix-data), selection (a node, an array of nodes or null), onSelectionChange and className, inside a div with role tree, aria-label Organization chart and aria-multiselectable for multiple. OrganizationChartNodeData has optional label, className, expanded, selectable and children. UOrganizationChart is a forwardRef component exposing UOrganizationChartRef { getElement, props } and also accepts onNodeSelect, onNodeUnselect, nodeTemplate, togglerIcon, unstyled, pt (root, node, nodeContent, nodeToggler, nodeTogglerIcon, nodes, children) and ptOptions; OrganizationChartNodeData also declares key, type, data, style and leaf. Expanded state is held at the root in a toggled map keyed by JSON.stringify(path) and falls back to node.expanded ?? false. The internal non-exported OrganizationChartNode renders role treeitem with aria-expanded (non-leaf only) and aria-selected (when selectionMode is set), and a toggle button with aria-label "Toggle <label>" (default "Toggle node") rendering togglerIcon or a default chevron SVG. Children are chunked into rows of up to 10 (MAX_CHILDREN_PER_ROW) inside role group containers, kept mounted and hidden with visibility: hidden when collapsed. Selection is by node identity: single mode toggles one node or null, multiple mode adds or removes the node in an array; Enter and Space select, nodes with selectable false are skipped. Nodes are keyed by node.key ?? index (root) or child.key ?? rowIndex * 10 + index (children). organizationChartStyleModule is the local StyleModule using useComponentBase with componentName organization-chart. The root barrel and the family subpath expose the same named surface; declared dist paths do not establish publication. The style module is a source-only local StyleModule exported from its style file and not from the family barrel. The Aura organization-chart preset is registered through packages/themes/src/presets/aura/organization-chart.ts. The Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. Exports UOrganizationChartNodeEvent, UOrganizationChartTogglerIconOptions, and UOrganizationChartRef. Its style module imports @ultimate/uix-styles/organizationchart. Metadata: ORGANIZATION_CHART_METADATA.

## Public exports

@ultimate/react#UOrganizationChart
@ultimate/react/organization-chart#UOrganizationChart
@ultimate/react#UOrganizationChartProps
@ultimate/react/organization-chart#UOrganizationChartProps
@ultimate/react#OrganizationChartNodeData
@ultimate/react/organization-chart#OrganizationChartNodeData
@ultimate/react#UOrganizationChartNodeEvent
@ultimate/react#UOrganizationChartTogglerIconOptions
@ultimate/react#UOrganizationChartRef
@ultimate/react/organization-chart#UOrganizationChartNodeEvent
@ultimate/react/organization-chart#UOrganizationChartTogglerIconOptions
@ultimate/react/organization-chart#UOrganizationChartRef

## Owned source and evidence

packages/react/src/organization-chart/organization-chart-style.ts
packages/react/src/organization-chart/organization-chart.tsx
packages/react/src/organization-chart/index.ts

```text
packages/react/src/organization-chart/index.ts: export * from "./organization-chart";
packages/react/src/organization-chart/organization-chart.tsx: componentName: "organization-chart"
packages/react/src/index.ts: export * from "./organization-chart";
packages/react/package.json: "./organization-chart": {
packages/react/src/organization-chart/organization-chart-style.ts: export const organizationChartStyleModule
packages/react/src/organization-chart/organization-chart.tsx: export const UOrganizationChart = React.forwardRef<UOrganizationChartRef, UOrganizationChartProps>(
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/themes/src/presets/aura/index.ts: organizationchart: organizationChart,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/organization-chart/organization-chart.tsx: import type { SelectionMode } from "@ultimate/uix-data";
packages/react/src/organization-chart/organization-chart.tsx: const MAX_CHILDREN_PER_ROW = 10;
packages/react/src/organization-chart/organization-chart.tsx: const [toggled, setToggled] = React.useState
packages/react/src/organization-chart/organization-chart.tsx: const key = node.key ?? index;
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-data.root (pending cross-batch)
package.ultimate.uix-styles.organizationchart (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "The scoped React collection-presentation run passed (5 files, 78 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 5 passed (5)\nTests 78 passed (78)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs); test:scripts covers provenance only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
