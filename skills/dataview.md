---
component: DataView
metadataVersion: 1
frameworks: [ng, react, vue]
---

# DataView

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `value`: T[] (default: [])
- `itemTemplate`: (item: T, layout: "list" | "grid") => string
- `layout`: "list" | "grid" (default: "list")
- `paginator`: boolean (default: false)
- `first`: number (default: 0)
- `rows`: number (default: 0)
- `totalRecords`: number | undefined
- `pageLinkSize`: number (default: 5)
- `rowsPerPageOptions`: number[] (default: [])
- `paginatorPosition`: "top" | "bottom" | "both" (default: "bottom")
- `alwaysShowPaginator`: boolean (default: true)
- `currentPageReportTemplate`: string (default: "{first} to {last} of {totalRecords}")
- `sortField`: string (default: "")
- `sortOrder`: 1 | -1 (default: 1)
- `lazy`: boolean (default: false)
- `loading`: boolean (default: false)
- `loadingIcon`: string (default: "u-loading-icon")
- `emptyMessage`: string (default: "No results found")
- `dataKey`: string (default: "")
- `trackBy`: (index: number, item: T) => unknown
- `filterBy`: string (default: "")
- `filterLocale`: string | undefined

### ng events

- `pageChange` (output): page
- `onLazyLoad` (output): lazyLoad

### react props

- `value`: T[]
- `itemTemplate`: (item: T, layout: "list" | "grid") => React.ReactNode
- `layout`: "list" | "grid" | undefined (default: "list")
- `paginator`: boolean | undefined (default: false)
- `first`: number | undefined (default: 0)
- `rows`: number | undefined (default: 0)
- `totalRecords`: number | undefined
- `rowsPerPageOptions`: number[] | undefined (default: [])
- `paginatorPosition`: "top" | "bottom" | "both" | undefined (default: "bottom")
- `alwaysShowPaginator`: boolean | undefined (default: true)
- `currentPageReportTemplate`: string | undefined (default: "{first} to {last} of {totalRecords}")
- `sortField`: string | undefined
- `sortOrder`: 1 | -1 | undefined (default: 1)
- `lazy`: boolean | undefined (default: false)
- `loading`: boolean | undefined (default: false)
- `loadingIcon`: React.ReactNode (default: "Loading")
- `emptyMessage`: string | undefined (default: "No results found")
- `dataKey`: string | undefined
- `trackBy`: ((item: T, index: number) => React.Key) | undefined
- `className`: string | undefined

### react events

- `onPageChange` (callback-prop): page
- `onLazyLoad` (callback-prop): lazyLoad

### vue props

- `value`: Array (default: [])
- `layout`: String (default: "list")
- `paginator`: Boolean (default: false)
- `first`: Number (default: 0)
- `rows`: Number (default: 0)
- `totalRecords`: Number (default: undefined)
- `rowsPerPageOptions`: Array (default: [])
- `paginatorPosition`: String (default: "bottom")
- `alwaysShowPaginator`: Boolean (default: true)
- `currentPageReportTemplate`: String (default: "{first} to {last} of {totalRecords}")
- `sortField`: String (default: null)
- `sortOrder`: Number (default: 1)
- `lazy`: Boolean (default: false)
- `loading`: Boolean (default: false)
- `loadingIcon`: String (default: "u-loading-icon")
- `emptyMessage`: String (default: "No results found")
- `dataKey`: String (default: null)
- `trackBy`: Function (default: null)
- `itemTemplate`: Function

### vue events

- `page` (emit): page
- `lazy-load` (emit): lazyLoad
- `update:first` (emit): firstUpdate
- `update:rows` (emit): rowsUpdate

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: status, list, listitem
ARIA attributes: aria-busy, aria-live

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
