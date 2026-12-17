---
component: BlockUI
metadataVersion: 1
frameworks: [ng, react, vue]
---

# BlockUI

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `blocked`: boolean (default: false)
- `autoZIndex`: boolean (default: true)
- `baseZIndex`: number (default: 0)
- `fullScreen`: boolean (default: false)
- `target`: UBlockableUI | null | undefined

### ng events

- `onBlocked` (output): blocked
- `onUnblocked` (output): unblocked

### react props

- `blocked`: boolean | undefined (default: false)
- `autoZIndex`: boolean | undefined (default: true)
- `baseZIndex`: number | undefined (default: 0)
- `fullScreen`: boolean | undefined (default: false)
- `children`: React.ReactNode
- `template`: React.ReactNode | ((props: UBlockUIProps) => React.ReactNode) | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onBlocked` (callback-prop): blocked
- `onUnblocked` (callback-prop): unblocked

### vue props

- `blocked`: Boolean (default: false)
- `fullScreen`: Boolean (default: false)
- `baseZIndex`: Number (default: 0)
- `autoZIndex`: Boolean (default: true)

### vue events

- `blocked` (emit): blocked
- `unblocked` (emit): unblocked

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-busy

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
