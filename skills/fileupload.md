---
component: FileUpload
metadataVersion: 1
frameworks: [ng, react, vue]
---

# FileUpload

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `name`: string | undefined
- `url`: string | undefined
- `method`: "POST" | "PUT" (default: "POST")
- `multiple`: boolean (default: false)
- `accept`: string | undefined
- `disabled`: boolean (default: false)
- `auto`: boolean (default: false)
- `withCredentials`: boolean (default: false)
- `maxFileSize`: number | undefined
- `fileLimit`: number | undefined
- `customUpload`: boolean (default: false)
- `chooseLabel`: string (default: "Choose")
- `uploadLabel`: string (default: "Upload")
- `cancelLabel`: string (default: "Cancel")
- `emptyMessage`: string (default: "Drag and drop files here to upload.")

### ng events

- `onSelect` (output): select
- `onProgress` (output): progress
- `onUpload` (output): upload
- `onError` (output): error
- `onClear` (output): clear
- `onRemove` (output): remove
- `uploadHandler` (output): uploadHandler

### react props

- `name`: string | undefined (default: "files")
- `url`: string | undefined
- `method`: "POST" | "PUT" | undefined (default: "POST")
- `multiple`: boolean | undefined (default: false)
- `accept`: string | undefined
- `disabled`: boolean | undefined (default: false)
- `auto`: boolean | undefined (default: false)
- `withCredentials`: boolean | undefined (default: false)
- `maxFileSize`: number | undefined
- `fileLimit`: number | undefined
- `customUpload`: boolean | undefined (default: false)
- `chooseLabel`: string | undefined (default: "Choose")
- `uploadLabel`: string | undefined (default: "Upload")
- `cancelLabel`: string | undefined (default: "Cancel")
- `emptyMessage`: string | undefined (default: "Drag and drop files here to upload.")
- `className`: string | undefined

### react events

- `onSelect` (callback-prop): select
- `onProgress` (callback-prop): progress
- `onUpload` (callback-prop): upload
- `onError` (callback-prop): error
- `onClear` (callback-prop): clear
- `onRemove` (callback-prop): remove
- `onUploadHandler` (callback-prop): uploadHandler

### vue props

- `name`: String (default: "files")
- `url`: String (default: null)
- `method`: String (default: "POST")
- `multiple`: Boolean (default: false)
- `accept`: String (default: null)
- `disabled`: Boolean (default: false)
- `auto`: Boolean (default: false)
- `withCredentials`: Boolean (default: false)
- `maxFileSize`: Number (default: null)
- `fileLimit`: Number (default: null)
- `customUpload`: Boolean (default: false)
- `chooseLabel`: String (default: "Choose")
- `uploadLabel`: String (default: "Upload")
- `cancelLabel`: String (default: "Cancel")
- `emptyMessage`: String (default: "Drag and drop files here to upload.")

### vue events

- `select` (emit): select
- `progress` (emit): progress
- `upload` (emit): upload
- `error` (emit): error
- `clear` (emit): clear
- `remove` (emit): remove
- `upload-handler` (emit): uploadHandler

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-label

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
