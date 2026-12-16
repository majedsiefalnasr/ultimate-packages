---
component: Rating
metadataVersion: 1
frameworks: [ng, react, vue]
---

# Rating

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### ng props

- `readonly`: boolean (default: false)
- `stars`: number (default: 5)
- `name`: string | undefined
- `required`: boolean (default: false)
- `invalid`: boolean (default: false)
- `autofocus`: boolean (default: false)
- `iconOnClass`: string | undefined
- `iconOnStyle`: Record<string, string> | null | undefined
- `iconOffClass`: string | undefined
- `iconOffStyle`: Record<string, string> | null | undefined

### ng events

- `onRate` (output): rate

### react props

- `value`: number | null | undefined (default: null)
- `stars`: number | undefined (default: 5)
- `readOnly`: boolean | undefined (default: false)
- `disabled`: boolean | undefined (default: false)
- `invalid`: boolean | undefined (default: false)
- `cancel`: boolean | undefined (default: false)
- `name`: string | undefined
- `onIcon`: URatingIcon | undefined
- `offIcon`: URatingIcon | undefined
- `cancelIcon`: URatingIcon | undefined
- `onIconProps`: URatingIconProps | undefined
- `offIconProps`: URatingIconProps | undefined
- `cancelIconProps`: URatingIconProps | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change

### vue props

- `stars`: Number (default: 5)
- `readonly`: Boolean (default: false)
- `disabled`: Boolean (default: false)
- `invalid`: Boolean (default: false)
- `name`: String (default: null)
- `onIcon`: String (default: undefined)
- `offIcon`: String (default: undefined)
- `ariaLabelledby`: String (default: null)

### vue events

- `rate` (emit): rate

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

Roles: radio, group
ARIA attributes: aria-label, aria-invalid, aria-hidden, aria-checked, aria-labelledby

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
