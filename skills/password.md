---
component: Password
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Password

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `ariaLabel`: string | undefined
- `inputId`: string | undefined
- `placeholder`: string | undefined
- `feedback`: boolean (default: true)
- `toggleMask`: boolean (default: false)
- `promptLabel`: string (default: "Enter a password")
- `weakLabel`: string (default: "Weak")
- `mediumLabel`: string (default: "Medium")
- `strongLabel`: string (default: "Strong")
- `mediumRegex`: string
- `strongRegex`: string

### react props

- `value`: string | undefined (default: "")
- `feedback`: boolean | undefined (default: true)
- `toggleMask`: boolean | undefined (default: false)
- `promptLabel`: string | undefined (default: "Enter a password")
- `weakLabel`: string | undefined (default: "Weak")
- `mediumLabel`: string | undefined (default: "Medium")
- `strongLabel`: string | undefined (default: "Strong")
- `mediumRegex`: string | undefined
- `strongRegex`: string | undefined
- `fluid`: boolean | undefined (default: false)
- `className`: string | undefined
- `inputRef`: React.Ref<HTMLInputElement> | undefined

### react events

- `onChange` (callback-prop): change
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur

### vue props

- `feedback`: Boolean (default: true)
- `toggleMask`: Boolean (default: false)
- `promptLabel`: String (default: "Enter a password")
- `weakLabel`: String (default: "Weak")
- `mediumLabel`: String (default: "Medium")
- `strongLabel`: String (default: "Strong")
- `mediumRegex`: String
- `strongRegex`: String
- `placeholder`: String (default: null)
- `disabled`: Boolean (default: false)
- `inputId`: String (default: null)
- `ariaLabel`: String (default: null)
- `ariaLabelledby`: String (default: null)
- `appendTo`: String | Object (default: "body")

### vue events

- `change` (emit): change

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: button, dialog
ARIA attributes: aria-label, aria-labelledby, aria-haspopup, aria-expanded, aria-controls, aria-live

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
