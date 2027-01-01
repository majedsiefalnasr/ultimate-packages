# Divider styles

ID: uixstyles.divider

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Divider.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/divider only; exports the named string constant style with no imports or runtime logic. Covers .u-divider, .u-divider-horizontal, .u-divider-vertical, .u-divider-content, line-style modifiers (.u-divider-solid, .u-divider-dashed, .u-divider-dotted), alignment modifiers (.u-divider-left, .u-divider-right), and :dir() support using 9 divider.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/divider#style

## Owned source and evidence

packages/uix-styles/src/divider/index.ts

```text
packages/uix-styles/src/divider/index.ts: export const style = /*css*/ `
packages/uix-styles/src/divider/index.ts: .u-divider-horizontal
packages/uix-styles/src/divider/index.ts: dt('divider.horizontal.margin')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The style constant is implemented in source; product behavior was not tested."
  }
]
```
