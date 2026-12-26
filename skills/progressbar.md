---
component: ProgressBar
metadataVersion: 2
frameworks: [ng, react, vue]
---

# ProgressBar

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: number | null | undefined
- `showValue`: boolean (default: true)
- `unit`: string (default: "%")
- `mode`: "determinate" | "indeterminate" (default: "determinate")
- `color`: string | undefined
- `valueStyleClass`: string | undefined

### react props

- `value`: number | null | undefined
- `showValue`: boolean | undefined (default: true)
- `unit`: string | undefined (default: "%")
- `mode`: "determinate" | "indeterminate" | undefined (default: "determinate")
- `displayValueTemplate`: ((value: number) => React.ReactNode) | undefined
- `color`: string | undefined
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### vue props

- `value`: Number
- `showValue`: Boolean (default: true)
- `unit`: String (default: "%")
- `mode`: String (default: "determinate")

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: progressbar
ARIA attributes: aria-valuemin, aria-valuemax, aria-valuenow

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
