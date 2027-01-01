---
component: Stepper
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Stepper

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: number | undefined
- `linear`: boolean (default: false)
- `motionOptions`: MotionOptions | undefined

### react props

- `activeStep`: number | undefined
- `linear`: boolean | undefined (default: false)
- `orientation`: "horizontal" | "vertical" | undefined (default: horizontal)
- `headerPosition`: "top" | "right" | "bottom" | "left" | undefined (default: right)
- `children`: React.ReactNode
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChangeStep` (callback-prop): changeStep

### vue props

- `value`: String | Number (default: undefined)
- `linear`: Boolean (default: false)

### vue events

- `update:value` (emit): valueChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: tablist, tab, tabpanel, presentation
ARIA attributes: aria-current, aria-controls, aria-labelledby, aria-hidden

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
