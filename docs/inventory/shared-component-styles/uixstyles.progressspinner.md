# ProgressSpinner styles

ID: uixstyles.progressspinner

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for ProgressSpinner.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/progressspinner only; exports the named string constant style with no imports or runtime logic. Covers .u-progress-spinner, .u-progress-spinner-spin, and .u-progress-spinner-circle with @keyframes u-progressspinner-rotate, u-progressspinner-dash, and u-progressspinner-color using 4 progressspinner.* (colorOne through colorFour) dt('...') placeholders.

## Public exports

@ultimate/uix-styles/progressspinner#style

## Owned source and evidence

packages/uix-styles/src/progressspinner/index.ts

```text
packages/uix-styles/src/progressspinner/index.ts: export const style = /*css*/ `
packages/uix-styles/src/progressspinner/index.ts: .u-progress-spinner
packages/uix-styles/src/progressspinner/index.ts: dt('progressspinner.colorOne')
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
