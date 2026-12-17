---
component: ColorPicker
metadataVersion: 1
frameworks: [ng, react, vue]
---

# ColorPicker

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `inline`: boolean (default: false)
- `format`: "hex" | "rgb" | "hsb" (default: "hex")
- `tabindex`: string | number | undefined
- `inputId`: string | undefined
- `autoZIndex`: boolean (default: true)
- `autofocus`: boolean (default: false)
- `defaultColor`: string (default: "ff0000")
- `appendTo`: UColorPickerAppendTo | null | undefined
- `motionOptions`: MotionOptions | undefined
- `invalid`: boolean (default: false)
- `required`: boolean (default: false)
- `name`: string | undefined

### ng events

- `onChange` (output): change
- `onShow` (output): show
- `onHide` (output): hide

### react props

- `value`: UColorPickerValue | null | undefined
- `format`: "hex" | "rgb" | "hsb" | undefined (default: "hex")
- `defaultColor`: string | undefined (default: "ff0000")
- `disabled`: boolean | undefined (default: false)
- `inline`: boolean | undefined (default: false)
- `appendTo`: HTMLElement | "self" | (() => HTMLElement) | null | undefined
- `autoFocus`: boolean | undefined (default: false)
- `name`: string | undefined
- `inputId`: string | undefined
- `inputRef`: React.Ref<HTMLInputElement> | undefined
- `inputClassName`: string | undefined
- `inputStyle`: React.CSSProperties | undefined
- `panelClassName`: string | undefined
- `panelStyle`: React.CSSProperties | undefined
- `tabIndex`: number | undefined
- `transitionOptions`: MotionOptions | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change
- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide

### vue props

- `defaultColor`: null (default: "ff0000")
- `inline`: Boolean (default: false)
- `format`: String (default: "hex")
- `tabindex`: String (default: null)
- `autoZIndex`: Boolean (default: true)
- `baseZIndex`: Number (default: 0)
- `appendTo`: String | Object (default: "body")
- `inputId`: String (default: null)
- `overlayClass`: null (default: null)
- `disabled`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `ariaLabel`: String (default: "Select a color")
- `ariaLabelledby`: String (default: null)

### vue events

- `change` (emit): change
- `show` (emit): show
- `hide` (emit): hide

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-label, aria-labelledby, aria-haspopup, aria-expanded

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
