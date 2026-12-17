---
component: MultiSelect
metadataVersion: 1
frameworks: [ng, react, vue]
---

# MultiSelect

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
- `placeholder`: string | undefined
- `filter`: boolean (default: false)
- `filterPlaceholder`: string | undefined
- `showClear`: boolean (default: false)
- `showToggleAll`: boolean (default: true)
- `ariaLabel`: string | undefined
- `inputId`: string | undefined
- `emptyMessage`: string (default: "No results found")
- `maxSelectedLabels`: number (default: 3)
- `selectedItemsLabel`: string (default: "{0} items selected")

### ng events

- `onChange` (output): change
- `onBlurEmit` (output): blur
- `onClear` (output): clear

### react props

- `value`: T[]
- `options`: unknown[]
- `optionLabel`: string | ((item: unknown) => string) | undefined
- `optionValue`: string | ((item: unknown) => unknown) | undefined
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `placeholder`: string | undefined
- `disabled`: boolean | undefined (default: false)
- `fluid`: boolean | undefined (default: false)
- `filter`: boolean | undefined (default: false)
- `filterPlaceholder`: string | undefined
- `showClear`: boolean | undefined (default: false)
- `showToggleAll`: boolean | undefined (default: true)
- `maxSelectedLabels`: number | undefined (default: 3)
- `selectedItemsLabel`: string | undefined (default: "{0} items selected")
- `emptyMessage`: string | undefined (default: "No results found")
- `className`: string | undefined

### react events

- `onChange` (callback-prop): change
- `onSelectionChange` (callback-prop): selectionChange
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur
- `onClear` (callback-prop): clear

### vue props

- `options`: Array (default: [])
- `optionLabel`: String | Function (default: null)
- `optionValue`: String | Function (default: null)
- `optionDisabled`: String | Function (default: null)
- `placeholder`: String (default: null)
- `disabled`: Boolean (default: false)
- `filter`: Boolean (default: false)
- `filterPlaceholder`: String (default: null)
- `showClear`: Boolean (default: false)
- `showToggleAll`: Boolean (default: true)
- `maxSelectedLabels`: Number (default: 3)
- `selectedItemsLabel`: String (default: "{0} items selected")
- `emptyMessage`: String (default: "No results found")
- `appendTo`: String | Object (default: "body")

### vue events

- `change` (emit): change
- `select-all-change` (emit): selectAllChange
- `clear` (emit): clear

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: combobox, listbox, option, searchbox, button
ARIA attributes: aria-haspopup, aria-expanded, aria-disabled, aria-label, aria-multiselectable, aria-selected, aria-hidden

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
