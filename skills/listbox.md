---
component: Listbox
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Listbox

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
- `trackBy`: ((index: number, option: unknown) => unknown) | undefined
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `multiple`: boolean (default: false)
- `filter`: boolean (default: false)
- `filterPlaceholder`: string | undefined
- `ariaLabel`: string | undefined
- `emptyMessage`: string (default: "No results found")

### ng events

- `onChange` (output): change
- `onBlurEmit` (output): blur

### react props

- `value`: T | T[] | null
- `options`: unknown[]
- `optionLabel`: string | ((item: unknown) => string) | undefined
- `optionValue`: string | ((item: unknown) => unknown) | undefined
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `multiple`: boolean | undefined (default: false)
- `filter`: boolean | undefined (default: false)
- `filterPlaceholder`: string | undefined
- `disabled`: boolean | undefined (default: false)
- `emptyMessage`: string | undefined (default: "No results found")
- `className`: string | undefined
- `aria-label`: string | undefined

### react events

- `onChange` (callback-prop): change
- `onSelectionChange` (callback-prop): selectionChange
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur

### vue props

- `options`: Array (default: [])
- `optionLabel`: String | Function (default: null)
- `optionValue`: String | Function (default: null)
- `optionDisabled`: String | Function (default: null)
- `multiple`: Boolean (default: false)
- `filter`: Boolean (default: false)
- `filterPlaceholder`: String (default: null)
- `disabled`: Boolean (default: false)
- `ariaLabel`: String (default: null)
- `emptyMessage`: String (default: "No results found")

### vue events

- `change` (emit): change

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: listbox, option, searchbox
ARIA attributes: aria-multiselectable, aria-label, aria-selected, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
