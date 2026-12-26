---
component: Editor
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Editor

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `readonly`: boolean (default: false)
- `placeholder`: string | undefined
- `showHeader`: boolean (default: true)
- `toolbarLabel`: string (default: "Editor toolbar")
- `editorLabel`: string (default: "Rich text editor")
- `extensions`: AnyExtension[] | undefined
- `editorStyle`: Record<string, string | number> | null | undefined

### ng events

- `onInit` (output): init
- `onTextChange` (output): text-change
- `onSelectionChange` (output): selection-change

### react props

- `value`: string | null | undefined
- `defaultValue`: string | null | undefined
- `readOnly`: boolean (default: false)
- `placeholder`: string | undefined
- `showHeader`: boolean (default: true)
- `headerTemplate`: React.ReactNode
- `toolbarLabel`: string (default: "Editor toolbar")
- `editorLabel`: string (default: "Rich text editor")
- `extensions`: AnyExtension[] | undefined
- `editorStyle`: React.CSSProperties | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onLoad` (callback-prop): init
- `onTextChange` (callback-prop): text-change
- `onSelectionChange` (callback-prop): selection-change
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur

### vue props

- `modelValue`: String
- `defaultValue`: String
- `placeholder`: String
- `readonly`: Boolean (default: false)
- `extensions`: Array
- `editorStyle`: String | Object
- `showHeader`: Boolean (default: true)
- `toolbarLabel`: String (default: "Editor toolbar")
- `editorLabel`: String (default: "Rich text editor")

### vue events

- `update:modelValue` (emit): update-model-value
- `value-change` (emit): value-change
- `load` (emit): init
- `text-change` (emit): text-change
- `selection-change` (emit): selection-change

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: toolbar, textbox, alert
ARIA attributes: aria-label, aria-multiline, aria-pressed, aria-readonly

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
