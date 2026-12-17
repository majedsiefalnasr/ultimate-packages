---
component: OrganizationChart
metadataVersion: 1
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

- `value`: OrganizationChartNodeData[]
- `selectionMode`: SelectionMode | undefined
- `selection`: OrganizationChartNodeData | OrganizationChartNodeData[] | null | undefined
- `className`: string | undefined

### react events

- `onSelectionChange` (callback-prop): selectionChange

### vue props

- `value`: null (default: null)
- `selectionKeys`: Object (default: null)
- `selectionMode`: String (default: null)
- `collapsible`: Boolean (default: false)
- `collapsedKeys`: Object (default: null)

### vue events

- `update:selectionKeys` (emit): selectionKeysChange
- `update:collapsedKeys` (emit): collapsedKeysChange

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
