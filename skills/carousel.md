---
component: Carousel
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Carousel

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: T[] (default: [])
- `numVisible`: number (default: 1)
- `numScroll`: number (default: 1)
- `circular`: boolean (default: false)
- `showIndicators`: boolean (default: true)
- `showNavigators`: boolean (default: true)
- `autoplayInterval`: number (default: 0)
- `orientation`: "horizontal" | "vertical" (default: "horizontal")

### ng events

- `onPage` (output): page

### react props

- `value`: T[]
- `itemTemplate`: (item: T, index: number) => React.ReactNode
- `numVisible`: number | undefined (default: 1)
- `numScroll`: number | undefined (default: 1)
- `circular`: boolean | undefined (default: false)
- `showIndicators`: boolean | undefined (default: true)
- `showNavigators`: boolean | undefined (default: true)
- `autoplayInterval`: number | undefined (default: 0)
- `orientation`: "horizontal" | "vertical" | undefined (default: "horizontal")
- `page`: number | undefined
- `className`: string | undefined

### react events

- `onPageChange` (callback-prop): page

### vue props

- `value`: Array (default: [])
- `page`: Number (default: 0)
- `numVisible`: Number (default: 1)
- `numScroll`: Number (default: 1)
- `circular`: Boolean (default: false)
- `showIndicators`: Boolean (default: true)
- `showNavigators`: Boolean (default: true)
- `autoplayInterval`: Number (default: 0)
- `orientation`: String (default: "horizontal")

### vue events

- `update:page` (emit): pageUpdate
- `page-change` (emit): page

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: region, group
ARIA attributes: aria-live, aria-hidden, aria-label, aria-current

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
