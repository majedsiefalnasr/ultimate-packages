---
component: CascadeSelect
metadataVersion: 1
frameworks: [ng, react, vue]
---

# CascadeSelect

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
- `optionGroupChildren`: string (default: "items")
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `placeholder`: string | undefined
- `emptyMessage`: string (default: "No results found")

### ng events

- `onChange` (output): change
- `onBlurEmit` (output): blur

### react props

- `value`: T | null
- `options`: unknown[]
- `optionLabel`: string | ((item: unknown) => string) | undefined
- `optionValue`: string | ((item: unknown) => unknown) | undefined
- `optionGroupChildren`: string | undefined (default: "items")
- `optionDisabled`: string | ((item: unknown) => boolean) | undefined
- `placeholder`: string | undefined
- `disabled`: boolean | undefined (default: false)
- `emptyMessage`: string | undefined (default: "No results found")
- `className`: string | undefined

### react events

- `onChange` (callback-prop): change
- `onSelect` (callback-prop): select
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur

### vue props

- `options`: Array (default: [])
- `optionLabel`: String | Function (default: null)
- `optionValue`: String | Function (default: null)
- `optionGroupChildren`: String (default: "items")
- `optionDisabled`: String | Function (default: null)
- `placeholder`: String (default: null)
- `disabled`: Boolean (default: false)
- `emptyMessage`: String (default: "No results found")
- `appendTo`: String | Object (default: "body")

### vue events

- `change` (emit): change
- `select` (emit): select

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: combobox, tree, treeitem, button
ARIA attributes: aria-haspopup, aria-expanded, aria-disabled, aria-selected, aria-hidden

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
