# Steps styles

ID: uixstyles.steps

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Steps in Angular, React and Vue (ADR-082).

## Framework surface

The @ultimate/uix-styles/steps subpath exports style, a CSS string. It lays out the step list, connectors, labels and numbers. The steps.* design tokens control the separator, link focus ring and active number and label colors.

## Public exports

@ultimate/uix-styles/steps#style

## Owned source and evidence

packages/uix-styles/src/steps/index.ts

```text
packages/uix-styles/src/steps/index.ts: export const style = /*css*/ `
packages/uix-styles/src/steps/index.ts: dt('steps.separator.background')
packages/uix-styles/src/steps/index.ts: .u-steps-item-active .u-steps-item-number
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The three Steps style modules import the shared CSS from @ultimate/uix-styles/steps."
  }
]
```
