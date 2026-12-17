---
component: SelectButton
metadataVersion: 1
frameworks: [ng, react, vue]
---

# SelectButton

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `options`: unknown[] (default: [])
- `optionLabel`: string | ((item: unknown) => string) | undefined
- `optionValue`: string | ((item: unknown) => unknown) | undefined
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `multiple`: boolean (default: false)
- `allowEmpty`: boolean (default: true)
- `ariaLabelledBy`: string | undefined

### ng events

- `onChange` (output): change

### react props

- `value`: T
- `options`: unknown[]
- `optionLabel`: string | ((item: unknown) => string) | undefined
- `optionValue`: string | ((item: unknown) => unknown) | undefined
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `multiple`: boolean | undefined (default: false)
- `allowEmpty`: boolean | undefined (default: true)
- `disabled`: boolean | undefined (default: false)
- `className`: string | undefined
- `aria-labelledby`: string | undefined

### react events

- `onChange` (callback-prop): change

### vue props

- `options`: Array (default: [])
- `optionLabel`: String | Function (default: null)
- `optionValue`: String | Function (default: null)
- `optionDisabled`: String | Function (default: null)
- `multiple`: Boolean (default: false)
- `allowEmpty`: Boolean (default: true)
- `disabled`: Boolean (default: false)
- `ariaLabelledby`: String (default: null)

### vue events

- `change` (emit): change

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: group
ARIA attributes: aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
