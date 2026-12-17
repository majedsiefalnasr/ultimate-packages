---
component: Avatar
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Avatar

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `label`: string | undefined
- `icon`: string | undefined
- `image`: string | undefined
- `size`: "normal" | "large" | "xlarge" (default: "normal")
- `shape`: "square" | "circle" (default: "square")
- `ariaLabel`: string | undefined

### ng events

- `onImageError` (output): error

### react props

- `label`: string | undefined
- `icon`: string | React.ReactNode | undefined
- `image`: string | undefined
- `imageAlt`: string | undefined
- `imageFallback`: string | undefined
- `size`: "normal" | "large" | "xlarge" | undefined
- `shape`: "square" | "circle" | undefined
- `ariaLabel`: string | undefined
- `children`: React.ReactNode
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onImageError` (callback-prop): error

### vue props

- `label`: String (default: null)
- `icon`: String (default: null)
- `image`: String (default: null)
- `size`: String (default: "normal")
- `shape`: String (default: "square")
- `ariaLabelledby`: String (default: null)
- `ariaLabel`: String (default: null)

### vue events

- `error` (emit): error

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-label, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
