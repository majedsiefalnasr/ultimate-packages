# ProgressBar styles

ID: uixstyles.progressbar

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for ProgressBar.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/progressbar only; exports the named string constant style with no imports or runtime logic. Covers .u-progress-bar, .u-progress-bar-value, .u-progress-bar-label, and .u-progress-bar-indeterminate with @keyframes u-progressbar-indeterminate-anim and u-progressbar-indeterminate-anim-short using 7 progressbar.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/progressbar#style

## Owned source and evidence

packages/uix-styles/src/progressbar/index.ts

```text
packages/uix-styles/src/progressbar/index.ts: export const style = /*css*/ `
packages/uix-styles/src/progressbar/index.ts: .u-progress-bar
packages/uix-styles/src/progressbar/index.ts: dt('progressbar.height')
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
