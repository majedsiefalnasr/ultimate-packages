---
component: Message
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Message

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `severity`: "success" | "info" | "warn" | "error" | "secondary" | "contrast" (default: "info")
- `text`: string | undefined
- `escape`: boolean (default: true)
- `closable`: boolean (default: false)
- `icon`: string | undefined
- `closeIcon`: string | undefined
- `life`: number | undefined
- `closeAriaLabel`: string (default: "Close")

### ng events

- `onClose` (output): close

### react props

- `severity`: "success" | "info" | "warn" | "error" | "secondary" | "contrast" | undefined (default: "info")
- `closable`: boolean | undefined (default: false)
- `icon`: React.ReactNode
- `closeIcon`: React.ReactNode
- `life`: number | undefined
- `closeAriaLabel`: string | undefined (default: "Close")
- `text`: React.ReactNode
- `content`: React.ReactNode | ((props: UMessageProps) => React.ReactNode)
- `children`: React.ReactNode
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onClose` (callback-prop): close

### vue props

- `severity`: String (default: "info")
- `closable`: Boolean (default: false)
- `life`: Number (default: null)
- `icon`: String (default: undefined)
- `closeIcon`: String (default: undefined)
- `closeAriaLabel`: String (default: "Close")

### vue events

- `close` (emit): close

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: alert
ARIA attributes: aria-live, aria-atomic, aria-label, aria-hidden

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
