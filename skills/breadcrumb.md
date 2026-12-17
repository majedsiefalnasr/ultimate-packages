---
component: Breadcrumb
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Breadcrumb

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UMenuItem[] (default: [])
- `home`: UMenuItem | undefined
- `homeAriaLabel`: string | undefined

### ng events

- `onItemClick` (output): itemSelect

### react props

- `model`: UMenuItem[] | undefined (default: [])
- `home`: UMenuItem | undefined
- `homeAriaLabel`: string | undefined
- `className`: string | undefined
- `separatorIcon`: React.ReactNode | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onItemClick` (callback-prop): itemSelect

### vue props

- `model`: Array (default: [])
- `home`: Object (default: null)
- `homeAriaLabel`: String (default: null)

### vue events

- `item-select` (emit): itemSelect

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: separator
ARIA attributes: aria-label, aria-disabled, aria-current

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
