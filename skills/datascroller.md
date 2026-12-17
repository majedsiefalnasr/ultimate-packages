---
component: DataScroller
metadataVersion: 2
frameworks: [react]
---

# DataScroller

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### react props

- `value`: T[] | null | undefined
- `rows`: number | undefined (default: 0)
- `inline`: boolean | undefined (default: false)
- `lazy`: boolean | undefined (default: false)
- `loader`: boolean | undefined (default: false)
- `buffer`: number | undefined (default: 0.9)
- `scrollHeight`: string | undefined
- `header`: React.ReactNode
- `footer`: React.ReactNode
- `itemTemplate`: (item: T, index: number) => React.ReactNode
- `emptyMessage`: React.ReactNode | ((props: UDataScrollerProps<T>) => React.ReactNode) (default: "No records found")
- `className`: string | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onLazyLoad` (callback-prop): lazyLoad

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: list, listitem

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
