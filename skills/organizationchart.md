---
component: OrganizationChart
metadataVersion: 2
frameworks: [react, vue]
---

# OrganizationChart

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### react props

- `value`: OrganizationChartNodeData[] | null | undefined
- `selectionMode`: SelectionMode | undefined
- `selection`: OrganizationChartNodeData | OrganizationChartNodeData[] | null | undefined
- `nodeTemplate`: ((node: OrganizationChartNodeData) => React.ReactNode) | undefined
- `togglerIcon`: React.ReactNode | ((options: UOrganizationChartTogglerIconOptions) => React.ReactNode) | undefined
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onSelectionChange` (callback-prop): selectionChange
- `onNodeSelect` (callback-prop): nodeSelect
- `onNodeUnselect` (callback-prop): nodeUnselect

### vue props

- `value`: null (default: null)
- `selectionKeys`: Object (default: null)
- `selectionMode`: String (default: null)
- `collapsible`: Boolean (default: false)
- `collapsedKeys`: Object (default: null)

### vue events

- `update:selectionKeys` (emit): selectionKeysChange
- `update:collapsedKeys` (emit): collapsedKeysChange
- `node-select` (emit): nodeSelect
- `node-unselect` (emit): nodeUnselect
- `node-expand` (emit): nodeExpand
- `node-collapse` (emit): nodeCollapse

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: tree, treeitem, group
ARIA attributes: aria-label, aria-multiselectable, aria-expanded, aria-selected

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
