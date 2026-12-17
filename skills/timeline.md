---
component: Timeline
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Timeline

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: T[] (default: [])
- `align`: "left" | "right" | "top" | "bottom" (default: "left")
- `layout`: "vertical" | "horizontal" (default: "vertical")

### react props

- `value`: T[]
- `align`: "left" | "right" | "top" | "bottom" | undefined (default: "left")
- `layout`: "vertical" | "horizontal" | undefined (default: "vertical")
- `content`: ((item: T) => React.ReactNode) | undefined
- `opposite`: ((item: T) => React.ReactNode) | undefined
- `marker`: ((item: T) => React.ReactNode) | undefined
- `className`: string | undefined

### vue props

- `value`: Array (default: [])
- `align`: String (default: "left")
- `layout`: String (default: "vertical")

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
