---
component: ContextMenu
metadataVersion: 1
frameworks: [ng, react, vue]
---

# ContextMenu

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UMenuItem[] (default: [])
- `global`: boolean (default: false)

### ng events

- `onShow` (output): show
- `onHide` (output): hide
- `onItemSelect` (output): itemSelect

### react props

- `model`: UContextMenuItem[]
- `global`: boolean | undefined
- `children`: React.ReactNode

### react events

- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide
- `onItemSelect` (callback-prop): itemSelect

### vue props

- `model`: Array (default: [])
- `global`: Boolean (default: false)

### vue events

- `show` (emit): show
- `hide` (emit): hide
- `item-select` (emit): itemSelect

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: menu, menuitem, separator
ARIA attributes: aria-activedescendant, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
