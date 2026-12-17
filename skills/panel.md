---
component: Panel
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Panel

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `header`: string | undefined
- `toggleable`: boolean (default: false)
- `collapsed`: boolean (default: false)
- `showHeader`: boolean (default: true)

### ng events

- `collapsedChange` (output): collapsedChange
- `onBeforeToggle` (output): beforeToggle
- `onAfterToggle` (output): afterToggle

### react props

- `header`: React.ReactNode
- `toggleable`: boolean | undefined (default: false)
- `collapsed`: boolean | undefined
- `showHeader`: boolean | undefined (default: true)
- `footer`: React.ReactNode
- `children`: React.ReactNode
- `className`: string | undefined

### react events

- `onToggle` (callback-prop): toggle

### vue props

- `header`: String (default: null)
- `toggleable`: Boolean (default: false)
- `collapsed`: Boolean (default: false)
- `showHeader`: Boolean (default: true)

### vue events

- `update:collapsed` (emit): collapsedChange
- `before-toggle` (emit): beforeToggle
- `after-toggle` (emit): afterToggle

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: region
ARIA attributes: aria-controls, aria-expanded, aria-labelledby, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
