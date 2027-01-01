# UScrollTop

ID: react.scroll-top

Framework: react; availability: public

## Authored interpretation

Provides a scroll-to-top button after a threshold.

## Framework surface

UScrollTop is forwardRef<HTMLButtonElement>; UScrollTopProps target="window" or "parent", threshold=400, behavior="smooth" or "auto", buttonAriaLabel="Scroll to top", onShow, onHide, className. Initially hidden; visibility changes on scroll only when position exceeds threshold. Parent target uses a hidden reference span. Click invokes target.scroll({top:0,behavior}). Composes UButton and useZIndex; effect sets overlay z-index on show, while a hidden conditional ref may be null on hide and no explicit unmount clear exists. scrollTopStyleModule is source-only. Styled using useComponentBase and local CSS; props do not expose dt, unstyled or pt. Metadata: SCROLL_TOP_METADATA.

## Public exports

@ultimate/react#UScrollTop
@ultimate/react/scroll-top#UScrollTop
@ultimate/react#UScrollTopProps
@ultimate/react/scroll-top#UScrollTopProps

## Owned source and evidence

packages/react/src/scroll-top/index.ts
packages/react/src/scroll-top/scroll-top-style.ts
packages/react/src/scroll-top/scroll-top.tsx

```text
packages/react/src/scroll-top/scroll-top.tsx: UScrollTop
packages/react/src/scroll-top/index.ts: UScrollTop
packages/react/src/scroll-top/scroll-top.spec.tsx: describe(
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.zindex (pending cross-batch)
package.ultimate.react.button (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implements the described surface."
  },
  {
    "state": "verified",
    "behavior": "The scoped React feedback run passed (12 files, 138 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/key-filter/ src/style-class/ src/ripple/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 12 passed (12)\nTests 138 passed (138)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-feedback/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "The configured non-docs CI Test step invokes root pnpm run test, which recursively includes React vitest run, subject to conditions and prerequisites; no remote execution or branch protection is asserted.",
    "workflow": ".github/workflows/ci.yml"
  }
]
```
