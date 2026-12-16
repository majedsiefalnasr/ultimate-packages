---
component: AutoComplete
metadataVersion: 1
frameworks: [ng, react, vue]
---

# AutoComplete

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `suggestions`: unknown[] (default: [])
- `optionLabel`: string | ((item: unknown) => string) | undefined
- `minLength`: number (default: 1)
- `delay`: number (default: 300)
- `ariaLabel`: string | undefined
- `inputId`: string | undefined
- `placeholder`: string | undefined
- `loading`: boolean (default: false)
- `emptyMessage`: string (default: "No results found")
- `showEmptyMessage`: boolean (default: true)

### ng events

- `completeMethod` (output): complete
- `onSelect` (output): select
- `onClear` (output): clear

### react props

- `value`: T | null
- `suggestions`: T[] | undefined (default: [])
- `optionLabel`: string | ((item: T) => string) | undefined
- `minLength`: number | undefined (default: 1)
- `delay`: number | undefined (default: 300)
- `placeholder`: string | undefined
- `disabled`: boolean | undefined (default: false)
- `fluid`: boolean | undefined (default: false)
- `loading`: boolean | undefined (default: false)
- `emptyMessage`: string | undefined (default: "No results found")
- `showEmptyMessage`: boolean | undefined (default: true)
- `className`: string | undefined
- `inputId`: string | undefined
- `aria-label`: string | undefined
- `completeMethod`: ((event: UAutoCompleteCompleteEvent) => void) | undefined

### react events

- `onChange` (callback-prop): change
- `onSelect` (callback-prop): select
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur
- `onClear` (callback-prop): clear

### vue props

- `suggestions`: Array (default: [])
- `optionLabel`: String | Function (default: null)
- `minLength`: Number (default: 1)
- `delay`: Number (default: 300)
- `placeholder`: String (default: null)
- `disabled`: Boolean (default: false)
- `loading`: Boolean (default: false)
- `emptyMessage`: String (default: "No results found")
- `showEmptyMessage`: Boolean (default: true)
- `inputId`: String (default: null)
- `ariaLabel`: String (default: null)
- `appendTo`: String | Object (default: "body")

### vue events

- `change` (emit): change
- `complete` (emit): complete
- `option-select` (emit): select
- `clear` (emit): clear

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: combobox, listbox, option
ARIA attributes: aria-autocomplete, aria-expanded, aria-activedescendant, aria-label, aria-selected

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
