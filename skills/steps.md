---
component: Steps
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Steps

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `model`: UStepsItem[] (default: [])
- `activeIndex`: number (default: 0)
- `readonly`: boolean (default: true)
- `styleClass`: string | undefined
- `style`: Record<string, string> | null | undefined

### ng events

- `onSelect` (output): select

### react props

- `model`: UStepsItem[] | undefined (default: [])
- `activeIndex`: number | undefined (default: 0)
- `readonly`: boolean | undefined (default: true)
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onSelect` (callback-prop): select

### vue props

- `model`: Array (default: [])
- `readonly`: Boolean (default: true)
- `activeStep`: Number (default: 0)

### vue events

- `select` (emit): select
- `update:activeStep` (emit): activeStepChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-current, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
