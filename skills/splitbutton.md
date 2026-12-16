---
component: SplitButton
metadataVersion: 1
frameworks: [ng, react, vue]
---

# SplitButton

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UMenuItem[] (default: [])
- `label`: string | undefined
- `icon`: string | undefined
- `iconPos`: "left" | "right" | "top" | "bottom" (default: "left")
- `severity`: string | undefined
- `text`: boolean (default: false)
- `outlined`: boolean (default: false)
- `size`: "small" | "large" | undefined
- `disabled`: boolean (default: false)

### ng events

- `onShow` (output): show
- `onHide` (output): hide

### react props

- `model`: UMenuItem[] | undefined (default: [])
- `label`: string | undefined
- `icon`: React.ReactNode
- `iconPos`: "left" | "right" | "top" | "bottom" | undefined
- `severity`: "secondary" | "success" | "info" | "warning" | "danger" | "help" | "contrast" | undefined
- `text`: boolean | undefined
- `outlined`: boolean | undefined
- `size`: "small" | "large" | undefined
- `disabled`: boolean | undefined
- `className`: string | undefined

### react events

- `onClick` (callback-prop): click
- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide

### vue props

- `model`: Array (default: [])
- `label`: String (default: null)
- `icon`: String (default: null)
- `iconPos`: String (default: "left")
- `severity`: String (default: null)
- `text`: Boolean (default: false)
- `outlined`: Boolean (default: false)
- `size`: String (default: null)
- `disabled`: Boolean (default: false)

### vue events

- `show` (emit): show
- `hide` (emit): hide

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-haspopup

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
