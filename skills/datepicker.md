---
component: DatePicker
metadataVersion: 1
frameworks: [ng, react, vue]
---

# DatePicker

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `dateFormat`: string (default: "mm/dd/yy")
- `placeholder`: string | undefined
- `inputId`: string | undefined
- `minDate`: Date | undefined
- `maxDate`: Date | undefined
- `disabledDates`: Date[] (default: [])
- `showIcon`: boolean (default: false)
- `showClear`: boolean (default: false)
- `dayNames`: string[] (default: DEFAULT_DAY_NAMES)
- `monthNames`: string[] (default: DEFAULT_MONTH_NAMES)

### ng events

- `onSelect` (output): select
- `onClear` (output): clear
- `onShow` (output): show
- `onHide` (output): hide

### react props

- `value`: Date | null
- `placeholder`: string | undefined
- `disabled`: boolean | undefined (default: false)
- `fluid`: boolean | undefined (default: false)
- `minDate`: Date | undefined
- `maxDate`: Date | undefined
- `disabledDates`: Date[] | undefined (default: [])
- `showIcon`: boolean | undefined (default: false)
- `showClear`: boolean | undefined (default: false)
- `dayNames`: string[] | undefined (default: DEFAULT_DAY_NAMES)
- `monthNames`: string[] | undefined (default: DEFAULT_MONTH_NAMES)
- `className`: string | undefined
- `inputId`: string | undefined

### react events

- `onChange` (callback-prop): change
- `onSelect` (callback-prop): select
- `onClear` (callback-prop): clear
- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide

### vue props

- `placeholder`: String (default: null)
- `disabled`: Boolean (default: false)
- `inputId`: String (default: null)
- `minDate`: Date (default: null)
- `maxDate`: Date (default: null)
- `disabledDates`: Array (default: [])
- `showIcon`: Boolean (default: false)
- `showClear`: Boolean (default: false)
- `dayNames`: Array
- `monthNames`: Array
- `appendTo`: String | Object (default: "body")

### vue events

- `select` (emit): select
- `clear` (emit): clear
- `show` (emit): show
- `hide` (emit): hide

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: dialog, grid, gridcell, button
ARIA attributes: aria-haspopup, aria-expanded, aria-selected, aria-disabled, aria-label, aria-hidden

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
