---
component: InputChips
metadataVersion: 1
frameworks: [react, vue]
---

# InputChips

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### react props

- `value`: string[]
- `max`: number | undefined
- `separator`: string | undefined
- `allowDuplicate`: boolean | undefined (default: true)
- `addOnBlur`: boolean | undefined (default: false)
- `disabled`: boolean | undefined (default: false)
- `readOnly`: boolean | undefined (default: false)
- `invalid`: boolean | undefined (default: false)
- `placeholder`: string | undefined
- `inputId`: string | undefined
- `name`: string | undefined
- `aria-label`: string | undefined
- `aria-labelledby`: string | undefined
- `className`: string | undefined

### react events

- `onChange` (callback-prop): change
- `onAdd` (callback-prop): add
- `onRemove` (callback-prop): remove
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur

### vue props

- `modelValue`: Array (default: null)
- `max`: Number (default: null)
- `separator`: String | Object (default: null)
- `addOnBlur`: Boolean (default: null)
- `allowDuplicate`: Boolean (default: true)
- `placeholder`: String (default: null)
- `invalid`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `inputId`: String (default: null)
- `ariaLabelledby`: String (default: null)
- `ariaLabel`: String (default: null)

### vue events

- `update:modelValue` (emit): modelValueUpdate
- `add` (emit): add
- `remove` (emit): remove

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: listbox, option
ARIA attributes: aria-orientation, aria-selected, aria-label, aria-invalid, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
