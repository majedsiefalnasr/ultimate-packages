# Inplace styles

ID: uixstyles.inplace

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Inplace.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/inplace only; exports the named string constant style with no imports or runtime logic. Covers .u-inplace-display (with hover and focus-visible rules) and .u-inplace-content using inplace.* and disabled.opacity dt('...') placeholders.

## Public exports

@ultimate/uix-styles/inplace#style

## Owned source and evidence

packages/uix-styles/src/inplace/index.ts

```text
packages/uix-styles/src/inplace/index.ts: export const style = /*css*/ `
packages/uix-styles/src/inplace/index.ts: .u-inplace-display
packages/uix-styles/src/inplace/index.ts: dt('disabled.opacity')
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
