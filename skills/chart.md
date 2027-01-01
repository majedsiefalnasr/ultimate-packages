---
component: Chart
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Chart

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `type`: string | undefined
- `data`: unknown
- `options`: unknown
- `plugins`: unknown[] (default: [])
- `width`: string | undefined
- `height`: string | undefined
- `responsive`: boolean (default: true)
- `ariaLabel`: string | undefined
- `ariaLabelledBy`: string | undefined

### ng events

- `onDataSelect` (output): select

### react props

- `type`: string | undefined
- `data`: unknown
- `options`: unknown
- `plugins`: unknown[] | undefined
- `width`: string | number | undefined
- `height`: string | number | undefined
- `ariaLabel`: string | undefined
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### vue props

- `type`: String
- `data`: null
- `options`: null
- `plugins`: null
- `width`: Number (default: 300)
- `height`: Number (default: 150)
- `canvasProps`: null (default: null)
- `ariaLabel`: String
- `ariaLabelledBy`: String

### vue events

- `select` (emit): select
- `loaded` (emit): loaded

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: img
ARIA attributes: aria-label, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
