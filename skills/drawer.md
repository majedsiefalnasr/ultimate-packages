---
component: Drawer
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Drawer

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `visible`: boolean (default: false)
- `header`: string | undefined
- `position`: "left" | "right" | "top" | "bottom" | "full" (default: "left")
- `modal`: boolean (default: true)
- `dismissible`: boolean (default: true)
- `closable`: boolean (default: true)
- `closeOnEscape`: boolean (default: true)

### ng events

- `visibleChange` (output): visibleChange
- `onShow` (output): show
- `onHide` (output): hide

### react props

- `visible`: boolean
- `header`: React.ReactNode
- `position`: "left" | "right" | "top" | "bottom" | "full" | undefined (default: "left")
- `modal`: boolean | undefined (default: true)
- `dismissible`: boolean | undefined (default: true)
- `closable`: boolean | undefined (default: true)
- `closeOnEscape`: boolean | undefined (default: true)
- `baseZIndex`: number | undefined
- `children`: React.ReactNode

### react events

- `onHide` (callback-prop): hide

### vue props

- `visible`: Boolean (default: false)
- `header`: String (default: null)
- `position`: String (default: "left")
- `modal`: Boolean (default: true)
- `dismissible`: Boolean (default: true)
- `closable`: Boolean (default: true)
- `closeOnEscape`: Boolean (default: true)
- `appendTo`: String | Object (default: "body")
- `ariaCloseLabel`: String (default: "Close")

### vue events

- `update:visible` (emit): visibleChange
- `show` (emit): show
- `hide` (emit): hide

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: complementary
ARIA attributes: aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
