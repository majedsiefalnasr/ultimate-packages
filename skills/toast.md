---
component: Toast
metadataVersion: 2
frameworks: [ng, react, vue]
---

# Toast

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `key`: string | undefined
- `position`: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center" | "center" (default: "top-right")
- `life`: number (default: 3000)
- `baseZIndex`: number (default: 0)
- `autoZIndex`: boolean (default: true)
- `breakpoints`: Record<string, Record<string, string>> | undefined
- `preventOpenDuplicates`: boolean (default: false)
- `preventDuplicates`: boolean (default: false)
- `motionOptions`: MotionOptions | undefined

### react props

- `position`: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center" | "center" | undefined (default: "top-right")
- `life`: number | undefined (default: 3000)
- `className`: string | undefined
- `appendTo`: HTMLElement | "self" | (() => HTMLElement) | undefined (default: "self")
- `baseZIndex`: number | undefined (default: 0)
- `autoZIndex`: boolean | undefined (default: true)
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined
- `motionOptions`: MotionOptions | undefined

### vue props

- `group`: String (default: null)
- `position`: String (default: "top-right")
- `life`: Number (default: 3000)
- `appendTo`: String | Object (default: "self")
- `baseZIndex`: Number (default: 0)
- `autoZIndex`: Boolean (default: true)
- `breakpoints`: Object (default: null)

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: alert
ARIA attributes: aria-live, aria-atomic, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
