# OrganizationChart styles

ID: uixstyles.organizationchart

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for OrganizationChart.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/organizationchart only; exports the named string constant style with no imports or runtime logic. Covers .u-organization-chart, .u-organization-chart-node, .u-organization-chart-node-content, and .u-organization-chart-children (plus toggleable, selected, toggle button, and connector rules) using organizationchart.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/organizationchart#style

## Owned source and evidence

packages/uix-styles/src/organizationchart/index.ts

```text
packages/uix-styles/src/organizationchart/index.ts: export const style = /*css*/ `
packages/uix-styles/src/organizationchart/index.ts: .u-organization-chart-node-content
packages/uix-styles/src/organizationchart/index.ts: dt('organizationchart.node.border.color')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The style constant is implemented in source; product behavior was not tested."
  }
]
```
