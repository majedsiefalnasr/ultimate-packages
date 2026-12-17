---
component: Image
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Image

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `src`: string | undefined
- `alt`: string | undefined
- `width`: string | undefined
- `height`: string | undefined
- `preview`: boolean (default: false)

### ng events

- `onShow` (output): show
- `onHide` (output): hide
- `onImageError` (output): imageError

### react props

- `src`: string | undefined
- `alt`: string | undefined
- `width`: string | undefined
- `height`: string | undefined
- `preview`: boolean | undefined (default: false)
- `className`: string | undefined

### react events

- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide
- `onImageError` (callback-prop): imageError

### vue props

- `src`: String (default: null)
- `alt`: String (default: null)
- `width`: String (default: null)
- `height`: String (default: null)
- `preview`: Boolean (default: false)

### vue events

- `show` (emit): show
- `hide` (emit): hide
- `imageError` (emit): imageError

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: dialog
ARIA attributes: aria-modal, aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
