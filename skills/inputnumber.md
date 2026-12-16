---
component: InputNumber
metadataVersion: 1
frameworks: [ng, react, vue]
---

# InputNumber

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `invalid`: boolean | undefined

### react props

- `value`: number | null | undefined (default: null)
- `min`: number | undefined
- `max`: number | undefined
- `step`: number | undefined (default: 1)
- `mode`: "decimal" | "currency" | "percent" | undefined (default: "decimal")
- `currency`: string | undefined
- `locale`: string | undefined
- `useGrouping`: boolean | undefined (default: true)
- `minFractionDigits`: number | undefined
- `maxFractionDigits`: number | undefined
- `prefix`: string | undefined (default: "")
- `suffix`: string | undefined (default: "")
- `format`: boolean | undefined (default: true)
- `allowEmpty`: boolean | undefined (default: true)
- `showButtons`: boolean | undefined (default: false)
- `disabled`: boolean | undefined (default: false)
- `readOnly`: boolean | undefined (default: false)
- `invalid`: boolean | undefined (default: false)
- `fluid`: boolean | undefined (default: false)
- `name`: string | undefined
- `id`: string | undefined
- `placeholder`: string | undefined
- `className`: string | undefined
- `inputRef`: React.Ref<HTMLInputElement> | undefined

### react events

- `onValueChange` (callback-prop): valueChange

### vue props

- `locale`: String
- `mode`: String (default: "decimal")
- `currency`: String
- `useGrouping`: Boolean (default: true)
- `minFractionDigits`: Number
- `maxFractionDigits`: Number
- `min`: Number (default: null)
- `max`: Number (default: null)
- `step`: Number (default: 1)
- `allowEmpty`: Boolean (default: true)
- `prefix`: String (default: null)
- `suffix`: String (default: null)
- `placeholder`: String (default: null)
- `readonly`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `name`: String (default: null)

### vue events

- `input` (emit): input

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: spinbutton
ARIA attributes: aria-valuemin, aria-valuemax, aria-valuenow, aria-invalid, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
