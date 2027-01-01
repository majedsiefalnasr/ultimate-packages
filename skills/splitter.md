---
component: Splitter
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Splitter

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `uSplitterPanelMinSize`: number (default: 0)
- `layout`: "horizontal" | "vertical" (default: "horizontal")
- `gutterSize`: number (default: 4)
- `step`: number (default: 5)
- `panelSizes`: number[]
- `panelStyle`: Record<string, unknown> | null
- `panelStyleClass`: string
- `stateKey`: string | null (default: null)
- `stateStorage`: "session" | "local" (default: "session")

### ng events

- `onResizeStart` (output): resizeStart
- `onResizeEnd` (output): resizeEnd

### react props

- `panels`: USplitterPanelConfig[] (required)
- `layout`: "horizontal" | "vertical" | undefined (default: "horizontal")
- `gutterSize`: number | undefined (default: 4)
- `step`: number | undefined (default: 5)
- `stateKey`: string | undefined
- `stateStorage`: "session" | "local" | undefined (default: "session")
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onResizeStart` (callback-prop): resizeStart
- `onResizeEnd` (callback-prop): resizeEnd

### vue props

- `panels`: Array (default: [])
- `layout`: String (default: "horizontal")
- `gutterSize`: Number (default: 4)
- `step`: Number (default: 5)
- `stateKey`: String (default: null)
- `stateStorage`: String (default: "session")

### vue events

- `resize` (emit): resize
- `resizestart` (emit): resizeStart
- `resizeend` (emit): resizeEnd

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: separator
ARIA attributes: aria-orientation, aria-valuenow

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
