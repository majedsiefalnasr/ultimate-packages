---
component: MegaMenu
metadataVersion: 1
frameworks: [ng, react, vue]
---

# MegaMenu

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UMegaMenuItem[] (default: [])
- `ariaLabel`: string | undefined

### ng events

- `onItemSelect` (output): itemSelect

### react props

- `model`: UMegaMenuItem[] | undefined (default: [])
- `ariaLabel`: string | undefined
- `className`: string | undefined

### react events

- `onItemSelect` (callback-prop): itemSelect

### vue props

- `model`: Array (default: [])
- `ariaLabel`: String (default: null)

### vue events

- `item-select` (emit): itemSelect

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: menubar, menu, menuitem, none, presentation
ARIA attributes: aria-label, aria-haspopup, aria-expanded, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
