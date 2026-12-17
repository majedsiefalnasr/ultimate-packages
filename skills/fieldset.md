---
component: Fieldset
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Fieldset

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `legend`: string | undefined
- `toggleable`: boolean (default: false)
- `collapsed`: boolean (default: false)

### ng events

- `collapsedChange` (output): collapsedChange

### react props

- `legend`: React.ReactNode
- `toggleable`: boolean | undefined (default: false)
- `collapsed`: boolean | undefined (default: false)
- `children`: React.ReactNode
- `className`: string | undefined

### react events

- `onToggle` (callback-prop): toggle

### vue props

- `legend`: String (default: null)
- `toggleable`: Boolean (default: false)
- `collapsed`: Boolean (default: false)

### vue events

- `update:collapsed` (emit): collapsedChange
- `toggle` (emit): toggle

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: region
ARIA attributes: aria-controls, aria-expanded, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
