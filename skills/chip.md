---
component: Chip
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Chip

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `label`: string | undefined
- `icon`: string | undefined
- `image`: string | undefined
- `alt`: string | undefined
- `disabled`: boolean (default: false)
- `removable`: boolean (default: false)
- `removeAriaLabel`: string (default: "Remove")
- `removeIcon`: string | undefined

### ng events

- `onRemove` (output): remove
- `onImageError` (output): imageError

### react props

- `label`: string | undefined
- `icon`: string | undefined
- `image`: string | undefined
- `alt`: string | undefined
- `disabled`: boolean | undefined
- `removable`: boolean | undefined
- `removeAriaLabel`: string | undefined (default: "Remove")
- `removeIcon`: string | React.ReactNode | undefined
- `template`: React.ReactNode | ((props: UChipProps) => React.ReactNode) | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onRemove` (callback-prop): remove
- `onImageError` (callback-prop): imageError

### vue props

- `label`: String | Number (default: null)
- `icon`: String (default: null)
- `image`: String (default: null)
- `alt`: String (default: null)
- `disabled`: Boolean (default: false)
- `removable`: Boolean (default: false)
- `removeAriaLabel`: String (default: "Remove")
- `removeIcon`: String (default: null)

### vue events

- `remove` (emit): remove
- `imageError` (emit): imageError

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: button
ARIA attributes: aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
