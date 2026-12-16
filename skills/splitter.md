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

### ng events

- `onResizeStart` (output): resizeStart
- `onResizeEnd` (output): resizeEnd

### react props

- `panels`: USplitterPanelConfig[]
- `layout`: "horizontal" | "vertical" | undefined (default: "horizontal")
- `gutterSize`: number | undefined (default: 4)
- `step`: number | undefined (default: 5)
- `className`: string | undefined

### react events

- `onResizeStart` (callback-prop): resizeStart
- `onResizeEnd` (callback-prop): resizeEnd

### vue props

- `panels`: Array (default: [])
- `layout`: String (default: "horizontal")
- `gutterSize`: Number (default: 4)
- `step`: Number (default: 5)

### vue events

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
