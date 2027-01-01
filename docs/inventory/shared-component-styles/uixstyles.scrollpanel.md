# ScrollPanel styles

ID: uixstyles.scrollpanel

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for ScrollPanel.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/scrollpanel only; exports the named string constant style with no imports or runtime logic. Covers .u-scroll-panel, .u-scroll-panel-content-container, .u-scroll-panel-content, and .u-scroll-panel-bar (-x, -y, -hidden, -grabbed) using 9 scrollpanel.* dt('...') placeholders. Source defect observed: scrollpanel.barfocus.ring.width and scrollpanel.barfocus.ring.offset omit the dot between bar and focus (unlike the other three scrollpanel.bar.focus.ring.* placeholders).

## Public exports

@ultimate/uix-styles/scrollpanel#style

## Owned source and evidence

packages/uix-styles/src/scrollpanel/index.ts

```text
packages/uix-styles/src/scrollpanel/index.ts: export const style = /*css*/ `
packages/uix-styles/src/scrollpanel/index.ts: .u-scroll-panel-content-container
packages/uix-styles/src/scrollpanel/index.ts: dt('scrollpanel.bar.size')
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
