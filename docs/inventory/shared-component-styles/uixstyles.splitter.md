# Splitter styles

ID: uixstyles.splitter

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Splitter.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/splitter only; exports the named string constant style with no imports or runtime logic. Covers .u-splitter, .u-splitter-horizontal, .u-splitter-vertical, .u-splitter-gutter, .u-splitter-gutter-handle, .u-splitter-panel, and .u-splitter-panel-nested using splitter.* and border.radius.md dt('...') placeholders.

## Public exports

@ultimate/uix-styles/splitter#style

## Owned source and evidence

packages/uix-styles/src/splitter/index.ts

```text
packages/uix-styles/src/splitter/index.ts: export const style = /*css*/ `
packages/uix-styles/src/splitter/index.ts: .u-splitter
packages/uix-styles/src/splitter/index.ts: dt('splitter.border.color')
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
