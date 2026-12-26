---
component: MeterGroup
metadataVersion: 1
frameworks: [ng, react, vue]
---

# MeterGroup

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: UMeterItem[] (default: [])
- `min`: number (default: 0)
- `max`: number (default: 100)
- `orientation`: "horizontal" | "vertical" (default: "horizontal")
- `labelPosition`: "start" | "end" (default: "end")
- `labelOrientation`: "horizontal" | "vertical" (default: "horizontal")

### react props

- `value`: UMeterItem[] | undefined (default: [])
- `min`: number | undefined (default: 0)
- `max`: number | undefined (default: 100)
- `orientation`: "horizontal" | "vertical" | undefined (default: "horizontal")
- `labelPosition`: "start" | "end" | undefined (default: "end")
- `labelOrientation`: "horizontal" | "vertical" | undefined (default: "horizontal")
- `labelList`: React.ReactNode | ((options: UMeterGroupLabelListOptions) => React.ReactNode)
- `meter`: ((options: UMeterItemTemplateOptions) => React.ReactNode) | undefined
- `start`: React.ReactNode | ((options: UMeterGroupContentOptions) => React.ReactNode)
- `end`: React.ReactNode | ((options: UMeterGroupContentOptions) => React.ReactNode)
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### vue props

- `value`: Array (default: [])
- `min`: Number (default: 0)
- `max`: Number (default: 100)
- `orientation`: String (default: "horizontal")
- `labelPosition`: String (default: "end")
- `labelOrientation`: String (default: "horizontal")

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: meter
ARIA attributes: aria-valuemin, aria-valuemax, aria-valuenow

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
