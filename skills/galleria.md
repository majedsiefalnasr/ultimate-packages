---
component: Galleria
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Galleria

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: T[] (default: [])
- `activeIndex`: number (default: 0)
- `showItemNavigators`: boolean (default: true)
- `showThumbnails`: boolean (default: true)
- `circular`: boolean (default: false)
- `autoplayInterval`: number (default: 0)
- `fullScreen`: boolean (default: false)

### ng events

- `activeIndexChange` (output): activeIndexChange

### react props

- `value`: T[]
- `activeIndex`: number | undefined
- `itemTemplate`: (item: T) => React.ReactNode
- `thumbnailTemplate`: ((item: T) => React.ReactNode) | undefined
- `showItemNavigators`: boolean | undefined (default: true)
- `showThumbnails`: boolean | undefined (default: true)
- `circular`: boolean | undefined (default: false)
- `autoplayInterval`: number | undefined (default: 0)
- `fullScreen`: boolean | undefined (default: false)
- `fullScreenActive`: boolean | undefined
- `className`: string | undefined

### react events

- `onActiveIndexChange` (callback-prop): activeIndexChange
- `onFullScreenActiveChange` (callback-prop): fullScreenActiveChange

### vue props

- `value`: Array (default: [])
- `activeIndex`: Number (default: 0)
- `showItemNavigators`: Boolean (default: true)
- `showThumbnails`: Boolean (default: true)
- `circular`: Boolean (default: false)
- `autoplayInterval`: Number (default: 0)
- `fullScreen`: Boolean (default: false)
- `fullScreenActive`: Boolean (default: false)

### vue events

- `update:activeIndex` (emit): activeIndexChange
- `update:fullScreenActive` (emit): fullScreenActiveChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: region, dialog, button
ARIA attributes: aria-label, aria-current

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
