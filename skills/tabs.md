---
component: Tabs
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Tabs

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: string | number | undefined
- `selectOnFocus`: boolean (default: false)
- `tabindex`: number (default: 0)
- `showNavigators`: boolean (default: true)

### react props

- `activeIndex`: number | undefined
- `tabIndex`: number | undefined (default: 0)
- `scrollable`: boolean | undefined (default: false)
- `children`: React.ReactNode
- `className`: string | undefined

### react events

- `onTabClose` (callback-prop): tabClose
- `onTabChange` (callback-prop): tabChange
- `onBeforeTabClose` (callback-prop): beforeTabClose

### vue props

- `value`: String | Number (default: undefined)
- `lazy`: Boolean (default: false)
- `scrollable`: Boolean (default: false)
- `showNavigators`: Boolean (default: true)
- `tabindex`: Number (default: 0)
- `selectOnFocus`: Boolean (default: false)

### vue events

- `update:value` (emit): valueChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: tablist, tab, tabpanel, presentation
ARIA attributes: aria-selected, aria-disabled, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
