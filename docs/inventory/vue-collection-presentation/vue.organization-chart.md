# Vue UOrganizationChart

ID: vue.organization-chart

Framework: vue; availability: public

## Authored interpretation

Render a hierarchy of labelled nodes as an expandable tree with optional single or multiple node selection.

## Framework surface

UOrganizationChart (public component) and source-only createBaseOrganizationChart (componentName organizationchart); source-only organizationChartStyleModule. Props: value, selectionKeys (object), selectionMode (SelectionMode type imported from @ultimate/uix-data in the base factory), collapsible and collapsedKeys. Emits update:selectionKeys, update:collapsedKeys, node-select, node-unselect, node-expand and node-collapse. Slots: a slot named after node.type, else the default slot, both with {node} (the fallback is node.label), and toggleicon or togglericon with {expanded, node}. The SFC uses a render function with h(): root role tree with aria-label Organization chart, nodes with role treeitem, aria-expanded and aria-selected, a toggle button with aria-label "Toggle <label>" and aria-expanded showing a chevron-down icon when expanded and a chevron-up icon when collapsed, Enter and Space selection, and local collapsedKeys state. The toggle renders only when collapsible is set, the node is not a leaf and node.collapsible is not false; selection requires selectionMode, a node key and node.selectable not false. The base factory carries GAP-082 eslint-disable comments. The SFC extends its base factory from the family Base file, which is source-only and not exported from the family barrel; the factory extends createBaseComponent from @ultimate/vue-core. The barrel exposes only the component at the root and at the family subpath, and declared dist paths do not establish publication. The style module is source-only: exported from its style file, not from the family barrel. The Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. Its style module imports @ultimate/uix-styles/organizationchart. Metadata: ORGANIZATION_CHART_METADATA.

## Public exports

@ultimate/vue#UOrganizationChart
@ultimate/vue/organization-chart#UOrganizationChart

## Owned source and evidence

packages/vue/src/organization-chart/OrganizationChart.vue
packages/vue/src/organization-chart/BaseOrganizationChart.ts
packages/vue/src/organization-chart/organization-chart-style.ts
packages/vue/src/organization-chart/index.ts

```text
packages/vue/src/organization-chart/OrganizationChart.vue: name: "UOrganizationChart"
packages/vue/src/organization-chart/BaseOrganizationChart.ts: createBaseOrganizationChart
packages/vue/src/organization-chart/organization-chart-style.ts: export const organizationChartStyleModule
packages/vue/src/organization-chart/index.ts: export { default as UOrganizationChart } from "./OrganizationChart.vue";
packages/vue/src/index.ts: export * from "./organization-chart";
packages/vue/package.json: "./organization-chart": {
packages/vue/tsup.config.ts: "organization-chart/index"
packages/themes/src/presets/aura/index.ts: organizationchart: organizationChart,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/organization-chart/BaseOrganizationChart.ts: import type { SelectionMode } from "@ultimate/uix-data";
packages/vue/src/organization-chart/OrganizationChart.vue: import { h, mergeProps } from "vue";
packages/vue/src/organization-chart/OrganizationChart.vue: update:selectionKeys
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-data.root (pending cross-batch)
package.ultimate.uix-styles.organizationchart (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The SFC, base factory and local style module exist in source; implementation evidence alone is not a passing behavior check."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped Vue product specifications passed: 5 test files and 64 tests (organization-chart 12).",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 5 passed (5); Tests 64 passed (64): pick-list 22, order-list 14, organization-chart 12, timeline 10, data-view 6.",
    "limitations": "Local jsdom unit tests with the default Vue package config and already built workspace dependencies; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/vue-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured conditional non-docs CI Test step runs root pnpm run test, which invokes the Vue test script; this describes workflow configuration, not a successful run or branch protection. The inventory Node tests are run by the separate CI step \"Inventory tests\" (node --test scripts/inventory/*.test.mjs), not by test:scripts, whose glob is provenance-only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); earlier steps can prevent execution. No remote CI run observed."
  }
]
```
