---
component: OrderList
metadataVersion: 1
frameworks: [ng, react, vue]
---

# OrderList

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: unknown[] (default: [])
- `dataKey`: string (default: "")
- `filterBy`: string (default: "")
- `filterMatchMode`: MatchMode (default: "contains")
- `filterLocale`: string | undefined
- `dragdrop`: boolean (default: false)
- `metaKeySelection`: boolean (default: false)
- `breakpoint`: string (default: "960px")
- `scrollHeight`: string (default: "14rem")
- `stripedRows`: boolean (default: false)
- `disabled`: boolean (default: false)
- `tabindex`: number (default: 0)
- `ariaLabel`: string (default: "Order list")
- `buttonProps`: UOrderListButtonProps (default: {})
- `moveUpButtonProps`: UOrderListButtonProps (default: {})
- `moveTopButtonProps`: UOrderListButtonProps (default: {})
- `moveDownButtonProps`: UOrderListButtonProps (default: {})
- `moveBottomButtonProps`: UOrderListButtonProps (default: {})

### ng events

- `valueChange` (output): valueChange

### react props

- `value`: T[]
- `autoOptionFocus`: boolean | undefined (default: true)
- `focusOnHover`: boolean | undefined (default: false)
- `tabIndex`: number | undefined (default: 0)
- `listStyle`: React.CSSProperties | undefined
- `itemTemplate`: (item: T) => React.ReactNode
- `dataKey`: string | undefined
- `filter`: boolean | undefined (default: false)
- `filterBy`: string | undefined
- `filterMatchMode`: MatchMode | undefined (default: "contains")
- `filterLocale`: string | undefined
- `dragdrop`: boolean | undefined (default: false)
- `breakpoint`: string | undefined (default: "960px")
- `className`: string | undefined

### react events

- `onChange` (callback-prop): valueChange

### vue props

- `modelValue`: Array (default: [])
- `dataKey`: String (default: null)
- `metaKeySelection`: Boolean (default: false)
- `autoOptionFocus`: Boolean (default: true)
- `focusOnHover`: Boolean (default: false)
- `responsive`: Boolean (default: true)
- `breakpoint`: String (default: "960px")
- `striped`: Boolean (default: false)
- `scrollHeight`: String (default: "14rem")
- `tabindex`: Number (default: 0)
- `disabled`: Boolean (default: false)
- `ariaLabel`: String (default: "Order list")
- `ariaLabelledby`: String (default: null)
- `buttonProps`: Object (default: {})
- `moveUpButtonProps`: Object (default: {})
- `moveTopButtonProps`: Object (default: {})
- `moveDownButtonProps`: Object (default: {})
- `moveBottomButtonProps`: Object (default: {})

### vue events

- `update:modelValue` (emit): valueChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: listbox, option, searchbox
ARIA attributes: aria-multiselectable, aria-label, aria-labelledby, aria-selected, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
