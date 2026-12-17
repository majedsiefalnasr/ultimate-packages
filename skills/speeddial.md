---
component: SpeedDial
metadataVersion: 1
frameworks: [ng, react, vue]
---

# SpeedDial

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UMenuItem[] (default: [])
- `icon`: string | undefined
- `direction`: SpeedDialDirection (default: "up")
- `type`: SpeedDialType (default: "linear")
- `radius`: number (default: 0)
- `transitionDelay`: number (default: 30)
- `mask`: boolean (default: false)
- `disabled`: boolean (default: false)
- `closeOnEscape`: boolean (default: true)
- `ariaLabel`: string | undefined

### ng events

- `onVisibleChange` (output): visibleChange
- `onShow` (output): show
- `onHide` (output): hide

### react props

- `model`: UMenuItem[] | undefined (default: [])
- `icon`: string | undefined
- `direction`: USpeedDialDirection | undefined (default: "up")
- `type`: USpeedDialType | undefined (default: "linear")
- `radius`: number | undefined (default: 0)
- `transitionDelay`: number | undefined (default: 30)
- `mask`: boolean | undefined (default: false)
- `disabled`: boolean | undefined (default: false)
- `closeOnEscape`: boolean | undefined (default: true)
- `ariaLabel`: string | undefined
- `className`: string | undefined

### react events

- `onVisibleChange` (callback-prop): visibleChange
- `onClick` (callback-prop): click
- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide

### vue props

- `model`: Array (default: [])
- `visible`: Boolean (default: false)
- `icon`: String
- `direction`: String (default: "up")
- `type`: String (default: "linear")
- `radius`: Number (default: 0)
- `transitionDelay`: Number (default: 30)
- `mask`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `closeOnEscape`: Boolean (default: true)
- `ariaLabel`: String (default: null)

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

Roles: menu, none, menuitem
ARIA attributes: aria-expanded, aria-haspopup, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
