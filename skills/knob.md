---
component: Knob
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Knob

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `size`: number (default: 100)
- `min`: number (default: 0)
- `max`: number (default: 100)
- `step`: number (default: 1)
- `strokeWidth`: number (default: 14)
- `showValue`: boolean (default: true)
- `readonly`: boolean (default: false)
- `invalid`: boolean (default: false)
- `tabindex`: number (default: 0)
- `ariaLabel`: string | undefined
- `ariaLabelledBy`: string | undefined
- `valueTemplate`: UKnobValueTemplate (default: "{value}")
- `valueColor`: string
- `rangeColor`: string
- `textColor`: string

### ng events

- `onChange` (output): change

### react props

- `value`: number
- `size`: number | undefined (default: 100)
- `min`: number | undefined (default: 0)
- `max`: number | undefined (default: 100)
- `step`: number | undefined (default: 1)
- `strokeWidth`: number | undefined (default: 14)
- `showValue`: boolean | undefined (default: true)
- `readOnly`: boolean | undefined (default: false)
- `disabled`: boolean | undefined (default: false)
- `invalid`: boolean | undefined (default: false)
- `tabIndex`: number | undefined (default: 0)
- `valueTemplate`: UKnobValueTemplate | undefined (default: "{value}")
- `valueColor`: string | undefined
- `rangeColor`: string | undefined
- `textColor`: string | undefined
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change

### vue props

- `size`: Number (default: 100)
- `readonly`: Boolean (default: false)
- `step`: Number (default: 1)
- `min`: Number (default: 0)
- `max`: Number (default: 100)
- `valueColor`: String
- `rangeColor`: String
- `textColor`: String
- `strokeWidth`: Number (default: 14)
- `showValue`: Boolean (default: true)
- `valueTemplate`: String | Function (default: "{value}")
- `tabindex`: Number (default: 0)
- `disabled`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `ariaLabelledby`: String (default: null)
- `ariaLabel`: String (default: null)

### vue events

- `change` (emit): change

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: slider
ARIA attributes: aria-valuemin, aria-valuemax, aria-valuenow, aria-label, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
