# ImageCompare styles

ID: uixstyles.imagecompare

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for ImageCompare.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/imagecompare only; exports the named string constant style with no imports or runtime logic. Covers .u-image-compare, .u-image-compare-slider (with hover and focus-visible rules), and RTL :dir() support using 15 imagecompare.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/imagecompare#style

## Owned source and evidence

packages/uix-styles/src/imagecompare/index.ts

```text
packages/uix-styles/src/imagecompare/index.ts: export const style = /*css*/ `
packages/uix-styles/src/imagecompare/index.ts: .u-image-compare
packages/uix-styles/src/imagecompare/index.ts: dt('imagecompare.handle.size')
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
