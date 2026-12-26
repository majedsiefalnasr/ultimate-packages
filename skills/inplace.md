---
component: Inplace
metadataVersion: 2
frameworks: [ng, react, vue]
---

# Inplace

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `active`: boolean (default: false)
- `disabled`: boolean (default: false)
- `preventClick`: boolean (default: false)

### ng events

- `onActivate` (output): open
- `onDeactivate` (output): close

### react props

- `active`: boolean | undefined (default: false)
- `disabled`: boolean | undefined (default: false)
- `preventClick`: boolean | undefined (default: false)
- `closable`: boolean | undefined (default: false)
- `closeIcon`: UIconSource | undefined
- `closeAriaLabel`: string | undefined (default: "Close")
- `tabIndex`: number | undefined (default: 0)
- `ariaLabel`: string | undefined
- `display`: React.ReactNode
- `children`: (closeCallback: (event?: React.SyntheticEvent) => void) => React.ReactNode
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onToggle` (callback-prop): toggle
- `onOpen` (callback-prop): open
- `onClose` (callback-prop): close

### vue props

- `active`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `preventClick`: Boolean (default: false)
- `displayProps`: Record<string, unknown>

### vue events

- `open` (emit): open
- `close` (emit): close
- `update:active` (emit): activeChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: button
ARIA attributes: aria-live

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
