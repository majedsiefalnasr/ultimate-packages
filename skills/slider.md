---
component: Slider
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Slider

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `min`: number (default: 0)
- `max`: number (default: 100)
- `orientation`: "horizontal" | "vertical" (default: "horizontal")
- `step`: number | undefined
- `range`: boolean (default: false)
- `invalid`: boolean (default: false)
- `tabindex`: number (default: 0)
- `ariaLabel`: string | undefined
- `ariaLabelledBy`: string | undefined

### ng events

- `onChange` (output): change
- `onSlideEnd` (output): slideEnd

### react props

- `value`: number | number[]
- `min`: number | undefined (default: 0)
- `max`: number | undefined (default: 100)
- `step`: number | undefined
- `range`: boolean | undefined (default: false)
- `orientation`: "horizontal" | "vertical" | undefined (default: "horizontal")
- `disabled`: boolean | undefined (default: false)
- `invalid`: boolean | undefined (default: false)
- `tabIndex`: number | undefined (default: 0)
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change
- `onSlideEnd` (callback-prop): slideEnd

### vue props

- `min`: Number (default: 0)
- `max`: Number (default: 100)
- `orientation`: String (default: "horizontal")
- `step`: Number (default: null)
- `range`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `tabindex`: Number (default: 0)
- `ariaLabelledby`: String (default: null)
- `ariaLabel`: String (default: null)

### vue events

- `change` (emit): change
- `slideend` (emit): slideEnd

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: slider
ARIA attributes: aria-valuemin, aria-valuemax, aria-valuenow, aria-orientation, aria-label, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
