---
component: PickList
metadataVersion: 1
frameworks: [ng, react, vue]
---

# PickList

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `source`: unknown[] (default: [])
- `target`: unknown[] (default: [])
- `dataKey`: string (default: "")
- `dragdrop`: boolean (default: false)
- `disabled`: boolean (default: false)
- `metaKeySelection`: boolean (default: false)
- `filterBy`: string (default: "")
- `filterMatchMode`: MatchMode (default: "contains")
- `filterLocale`: string | undefined
- `showSourceFilter`: boolean (default: true)
- `showTargetFilter`: boolean (default: true)
- `showSourceControls`: boolean (default: true)
- `showTargetControls`: boolean (default: true)
- `sourceHeader`: string (default: "Source")
- `targetHeader`: string (default: "Target")
- `sourceOptionDisabled`: string | ((item: unknown) => boolean) | undefined
- `targetOptionDisabled`: string | ((item: unknown) => boolean) | undefined
- `sourceStyle`: Record<string, string | number> (default: {})
- `targetStyle`: Record<string, string | number> (default: {})
- `sourceTrackBy`: (index: number, item: unknown) => unknown
- `targetTrackBy`: (index: number, item: unknown) => unknown
- `breakpoint`: string (default: "960px")

### ng events

- `sourceChange` (output): sourceChange
- `targetChange` (output): targetChange

### react props

- `source`: T[]
- `target`: T[]
- `itemTemplate`: (item: T) => React.ReactNode
- `showSourceFilter`: boolean | undefined (default: true)
- `showTargetFilter`: boolean | undefined (default: true)
- `showSourceControls`: boolean | undefined (default: true)
- `showTargetControls`: boolean | undefined (default: true)
- `sourceHeader`: React.ReactNode (default: "Source")
- `targetHeader`: React.ReactNode (default: "Target")
- `sourceStyle`: React.CSSProperties | undefined
- `targetStyle`: React.CSSProperties | undefined
- `dataKey`: string | undefined
- `filter`: boolean | undefined (default: false)
- `filterBy`: string | undefined
- `filterMatchMode`: MatchMode | undefined (default: "contains")
- `filterLocale`: string | undefined
- `dragdrop`: boolean | undefined (default: false)
- `metaKeySelection`: boolean | undefined (default: false)
- `breakpoint`: string | undefined (default: "960px")
- `className`: string | undefined

### react events

- `onSourceChange` (callback-prop): sourceChange
- `onTargetChange` (callback-prop): targetChange

### vue props

- `modelValue`: Array (default: [[], []])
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
- `ariaLabel`: String (default: "Pick list")
- `ariaLabelledby`: String (default: null)
- `showSourceControls`: Boolean (default: true)
- `showTargetControls`: Boolean (default: true)
- `buttonProps`: Object (default: {})
- `moveUpButtonProps`: Object (default: {})
- `moveTopButtonProps`: Object (default: {})
- `moveDownButtonProps`: Object (default: {})
- `moveBottomButtonProps`: Object (default: {})
- `moveToTargetButtonProps`: Object (default: {})
- `moveAllToTargetButtonProps`: Object (default: {})
- `moveToSourceButtonProps`: Object (default: {})
- `moveAllToSourceButtonProps`: Object (default: {})

### vue events

- `update:modelValue` (emit): modelValueChange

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
