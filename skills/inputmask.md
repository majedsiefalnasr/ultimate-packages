---
component: InputMask
metadataVersion: 1
frameworks: [ng, react, vue]
---

# InputMask

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `mask`: string | undefined
- `uInputMask`: string | undefined
- `slotChar`: string (default: "_")
- `autoClear`: boolean (default: true)
- `characterPattern`: string (default: "[A-Za-z]")
- `keepBuffer`: boolean (default: false)
- `unmask`: boolean | undefined
- `readonly`: boolean | undefined
- `placeholder`: string | undefined
- `invalid`: boolean | undefined
- `showClear`: boolean (default: false)
- `type`: string (default: "text")
- `inputId`: string | undefined
- `name`: string | undefined
- `title`: string | undefined
- `autocomplete`: string | undefined
- `tabindex`: number | undefined
- `ariaLabel`: string | undefined
- `ariaLabelledBy`: string | undefined
- `ariaRequired`: boolean | undefined
- `required`: boolean (default: false)
- `autofocus`: boolean (default: false)

### ng events

- `onCompleteEvent` (output): completeEvent
- `onUnmaskedChange` (output): unmaskedChange
- `onKeydown` (output): keydown
- `onInput` (output): input
- `onClear` (output): clear
- `onComplete` (output): complete

### react props

- `value`: string | null | undefined
- `mask`: string
- `slotChar`: string | undefined (default: "_")
- `autoClear`: boolean | undefined (default: true)
- `characterPattern`: string | undefined (default: "[A-Za-z]")
- `keepBuffer`: boolean | undefined (default: false)
- `unmask`: boolean | undefined (default: false)
- `invalid`: boolean | undefined (default: false)
- `variant`: "filled" | "outlined" | undefined
- `size`: "small" | "large" | undefined
- `fluid`: boolean | undefined (default: false)
- `inputRef`: React.Ref<HTMLInputElement> | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change
- `onComplete` (callback-prop): complete

### vue props

- `slotChar`: String (default: "_")
- `id`: String (default: null)
- `mask`: String (default: null)
- `placeholder`: String (default: null)
- `autoClear`: Boolean (default: true)
- `unmask`: Boolean (default: false)
- `readonly`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `name`: String (default: null)

### vue events

- `complete` (emit): complete
- `keydown` (emit): keydown
- `keypress` (emit): keypress
- `paste` (emit): paste

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-label, aria-labelledby, aria-required, aria-invalid

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
