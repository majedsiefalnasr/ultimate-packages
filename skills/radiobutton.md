---
component: RadioButton
metadataVersion: 1
frameworks: [ng, react, vue]
---

# RadioButton

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: unknown
- `binary`: boolean (default: false)
- `name`: string | undefined
- `ariaLabel`: string | undefined
- `ariaLabelledBy`: string | undefined
- `inputId`: string | undefined
- `required`: boolean (default: false)
- `tabindex`: number | undefined
- `inputClass`: string | undefined
- `inputStyle`: Record<string, string> | null | undefined
- `invalid`: boolean (default: false)
- `autofocus`: boolean (default: false)
- `variant`: "filled" | "outlined" | undefined
- `size`: "small" | "large" | undefined

### react props

- `checked`: boolean
- `value`: unknown
- `disabled`: boolean | undefined (default: false)
- `readOnly`: boolean | undefined (default: false)
- `required`: boolean | undefined
- `invalid`: boolean | undefined (default: false)
- `variant`: "outlined" | "filled" | undefined
- `name`: string | undefined
- `id`: string | undefined
- `inputId`: string | undefined
- `inputRef`: React.Ref<HTMLInputElement> | undefined
- `tabIndex`: number | undefined
- `autoFocus`: boolean | undefined (default: false)
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur

### vue props

- `value`: any (default: null)
- `binary`: Boolean (default: false)
- `readonly`: Boolean (default: false)
- `tabindex`: Number (default: null)
- `inputId`: String (default: null)
- `inputClass`: String | Object (default: null)
- `inputStyle`: Object (default: null)
- `ariaLabelledby`: String (default: null)
- `ariaLabel`: String (default: null)
- `disabled`: Boolean (default: false)
- `required`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `name`: String (default: null)

### vue events

- `change` (emit): change

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-invalid, aria-labelledby, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
