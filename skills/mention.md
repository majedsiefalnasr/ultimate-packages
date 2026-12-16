---
component: Mention
metadataVersion: 1
frameworks: [react]
---

# Mention

## When to use

## Preferred patterns

<!-- ultimate:generated:start section="preferred-patterns" -->

<!-- ultimate:generated:end section="preferred-patterns" -->

## Allowed/recommended APIs

<!-- ultimate:generated:start section="allowed-apis" -->

### react props

- `value`: string | undefined
- `defaultValue`: string | undefined
- `suggestions`: T[] | undefined
- `field`: string | string[] | undefined
- `trigger`: string | string[] | undefined (default: "@")
- `delay`: number | undefined (default: 0)
- `autoHighlight`: boolean | undefined (default: true)
- `scrollHeight`: string | undefined (default: "200px")
- `itemTemplate`: React.ReactNode | ((suggestion: T, options: UMentionItemTemplateOptions) => React.ReactNode) | undefined
- `headerTemplate`: React.ReactNode | ((props: UMentionProps<T>) => React.ReactNode) | undefined
- `footerTemplate`: React.ReactNode | ((props: UMentionProps<T>) => React.ReactNode) | undefined
- `inputId`: string | undefined
- `inputRef`: React.Ref<HTMLTextAreaElement> | undefined
- `inputClassName`: string | undefined
- `inputStyle`: React.CSSProperties | undefined
- `panelClassName`: string | undefined
- `panelStyle`: React.CSSProperties | undefined
- `transitionOptions`: MotionOptions | undefined
- `unstyled`: boolean | undefined
- `pt`: PassThrough | undefined
- `ptOptions`: PassThroughOptions | undefined

### react events

- `onChange` (callback-prop): change
- `onInput` (callback-prop): input
- `onFocus` (callback-prop): focus
- `onBlur` (callback-prop): blur
- `onSearch` (callback-prop): search
- `onSelect` (callback-prop): select
- `onShow` (callback-prop): show
- `onHide` (callback-prop): hide

<!-- ultimate:generated:end section="allowed-apis" -->

## Anti-patterns

<!-- ultimate:generated:start section="anti-patterns" -->

<!-- ultimate:generated:end section="anti-patterns" -->

## Accessibility guidance

<!-- ultimate:generated:start section="accessibility-guidance" -->

ARIA attributes: aria-autocomplete, aria-haspopup, aria-expanded, aria-controls, aria-activedescendant, aria-selected

<!-- ultimate:generated:end section="accessibility-guidance" -->

## Related components

<!-- ultimate:generated:start section="related-components" -->

<!-- ultimate:generated:end section="related-components" -->

## Framework-specific guidance
