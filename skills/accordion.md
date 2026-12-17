---
component: Accordion
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Accordion

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `panels`: UAccordionPanel[] (default: [])
- `multiple`: boolean (default: false)
- `value`: string | number | (string | number)[] | undefined

### ng events

- `valueChange` (output): valueChange
- `onOpen` (output): open
- `onClose` (output): close

### react props

- `panels`: UAccordionPanel[]
- `multiple`: boolean | undefined (default: false)
- `value`: string | number | (string | number)[] | undefined
- `defaultValue`: string | number | (string | number)[] | undefined
- `className`: string | undefined

### react events

- `onValueChange` (callback-prop): valueChange
- `onTabOpen` (callback-prop): open
- `onTabClose` (callback-prop): close

### vue props

- `value`: String | Number | Array
- `multiple`: Boolean (default: false)
- `selectOnFocus`: Boolean (default: false)

### vue events

- `update:value` (emit): valueChange
- `tab-open` (emit): open
- `tab-close` (emit): close

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: button, region
ARIA attributes: aria-expanded, aria-disabled

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
