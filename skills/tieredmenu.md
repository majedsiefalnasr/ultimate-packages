---
component: TieredMenu
metadataVersion: 1
frameworks: [ng, react, vue]
---

# TieredMenu

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UMenuItem[] (default: [])
- `popup`: boolean (default: false)

### ng events

- `onItemSelect` (output): itemSelect
- `onShow` (output): show
- `onHide` (output): hide

### react props

- `model`: UMenuItem[] | undefined (default: [])
- `popup`: boolean | undefined (default: false)
- `className`: string | undefined

### react events

- `onItemSelect` (callback-prop): itemSelect
- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide

### vue props

- `model`: Array (default: [])
- `popup`: Boolean (default: false)

### vue events

- `item-select` (emit): itemSelect
- `show` (emit): show
- `hide` (emit): hide

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: menu, menuitem, separator
ARIA attributes: aria-haspopup, aria-expanded, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
