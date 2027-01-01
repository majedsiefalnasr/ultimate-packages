# UDeferredContent

ID: react.deferred-content

Framework: react; availability: public

## Authored interpretation

Defers child rendering until intersection.

## Framework surface

UDeferredContent is forwardRef<UDeferredContentRef, UDeferredContentProps> exposing { props, getElement() }; UDeferredContentProps extends div HTML attributes (without onLoad and children) and adds children, onLoad, className, unstyled (accepted for API parity; changes nothing), pt (root) and ptOptions. A wrapper renders immediately; on mount and on window scroll it loads children once when document.documentElement.clientHeight >= el.getBoundingClientRect().top, removes the scroll listener and invokes onLoad via a ref (no IntersectionObserver). Nested scrollers do not trigger loading. It calls useComponentBase with an empty style module ({ css: "", classes: {} }) and createPassThrough("deferred-content"). Metadata: DEFERRED_CONTENT_METADATA.

## Public exports

@ultimate/react#UDeferredContent
@ultimate/react/deferred-content#UDeferredContent
@ultimate/react#UDeferredContentProps
@ultimate/react/deferred-content#UDeferredContentProps
@ultimate/react#UDeferredContentRef
@ultimate/react/deferred-content#UDeferredContentRef

## Owned source and evidence

packages/react/src/deferred-content/deferred-content.tsx
packages/react/src/deferred-content/index.ts

```text
packages/react/src/deferred-content/deferred-content.tsx: UDeferredContent
packages/react/src/deferred-content/index.ts: UDeferredContent
packages/react/src/deferred-content/deferred-content.spec.tsx: describe(
packages/react/src/deferred-content/deferred-content.tsx: export const UDeferredContent = React.forwardRef<UDeferredContentRef, UDeferredContentProps>
packages/react/src/deferred-content/deferred-content.tsx: document.documentElement.clientHeight >= el.getBoundingClientRect().top
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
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
