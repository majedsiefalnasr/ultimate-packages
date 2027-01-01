# Skeleton styles

ID: uixstyles.skeleton

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Skeleton.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/skeleton only; exports the named string constant style with no imports or runtime logic. Covers .u-skeleton, .u-skeleton-wave, and .u-skeleton-circle with @keyframes u-skeleton-animation and u-skeleton-animation-rtl using 3 skeleton.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/skeleton#style

## Owned source and evidence

packages/uix-styles/src/skeleton/index.ts

```text
packages/uix-styles/src/skeleton/index.ts: export const style = /*css*/ `
packages/uix-styles/src/skeleton/index.ts: .u-skeleton
packages/uix-styles/src/skeleton/index.ts: dt('skeleton.background')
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
