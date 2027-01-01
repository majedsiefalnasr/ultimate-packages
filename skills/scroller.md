---
component: Scroller
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Scroller

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `items`: unknown[] (default: [])
- `itemSize`: number | number[] (default: 0)
- `numToleratedItems`: number | undefined (default: undefined)
- `loading`: boolean | undefined (default: undefined)
- `disabled`: boolean (default: false)
- `lazy`: boolean (default: false)
- `id`: string | undefined (default: undefined)
- `style`: Record<string, unknown> | undefined (default: undefined)
- `styleClass`: string | undefined (default: undefined)
- `scrollHeight`: string | undefined (default: undefined)
- `scrollWidth`: string | undefined (default: undefined)
- `orientation`: 'vertical' | 'horizontal' | 'both' (default: 'vertical')
- `columns`: unknown[] | undefined (default: undefined)
- `delay`: number (default: 0)
- `resizeDelay`: number (default: 10)
- `loaderDisabled`: boolean (default: false)
- `showLoader`: boolean (default: false)
- `showSpacer`: boolean (default: true)
- `step`: number (default: 0)
- `appendOnly`: boolean (default: false)
- `inline`: boolean (default: false)
- `autoSize`: boolean (default: false)
- `tabindex`: number (default: 0)
- `trackBy`: (index: number, item: unknown) => unknown (default: undefined)

### ng events

- `onLazyLoad` (output): lazyLoad
- `onScroll` (output): scroll
- `onScrollIndexChange` (output): scrollIndexChange

### react props

- `items`: unknown[] (required)
- `itemSize`: number | number[] (required)
- `numToleratedItems`: number
- `disabled`: boolean (default: false)
- `lazy`: boolean (default: false)
- `loading`: boolean
- `scrollHeight`: string
- `scrollWidth`: string
- `orientation`: 'vertical' | 'horizontal' | 'both' (default: 'vertical')
- `columns`: unknown[]
- `delay`: number (default: 0)
- `resizeDelay`: number (default: 10)
- `loaderDisabled`: boolean (default: false)
- `showLoader`: boolean (default: false)
- `showSpacer`: boolean (default: true)
- `step`: number (default: 0)
- `appendOnly`: boolean (default: false)
- `inline`: boolean (default: false)
- `autoSize`: boolean (default: false)
- `tabIndex`: number (default: 0)
- `trackBy`: (index: number, item: unknown) => string | number
- `loaderTemplate`: (options: UScrollerLoaderOptions) => ReactNode
- `loadingIconTemplate`: (options: { iconClass: string }) => ReactNode
- `unstyled`: boolean (default: false)
- `pt`: Record<string, unknown>
- `ptOptions`: Record<string, unknown>

### react events

- `onLazyLoad` (callback-prop): lazyLoad
- `onScroll` (callback-prop): scroll
- `onScrollIndexChange` (callback-prop): scrollIndexChange

### vue props

- `items`: Array (default: [])
- `itemSize`: Number | Array (default: 0)
- `numToleratedItems`: Number (default: null)
- `disabled`: Boolean (default: false)
- `loading`: Boolean (default: false)
- `lazy`: Boolean (default: false)
- `scrollHeight`: String (default: null)
- `scrollWidth`: String (default: null)
- `orientation`: String (default: 'vertical')
- `columns`: Array (default: null)
- `delay`: Number (default: 0)
- `resizeDelay`: Number (default: 10)
- `step`: Number (default: 0)
- `loaderDisabled`: Boolean (default: false)
- `showLoader`: Boolean (default: false)
- `showSpacer`: Boolean (default: true)
- `appendOnly`: Boolean (default: false)
- `inline`: Boolean (default: false)
- `autoSize`: Boolean (default: false)
- `tabindex`: Number (default: 0)
- `trackBy`: Function (default: null)

### vue events

- `lazy-load` (emit): lazyLoad
- `scroll` (emit): scroll
- `scroll-index-change` (emit): scrollIndexChange

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
