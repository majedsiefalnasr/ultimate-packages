# useStyleClass

ID: react.style-class

Framework: react; availability: public

## Authored interpretation

Applies classes and transitions to a target on trigger interaction.

## Framework surface

useStyleClass(triggerRef, options) returns void. UseStyleClassOptions selector supports @next, @prev, @parent, @grandparent or a document selector, plus enterFromClass, enterActiveClass, enterToClass, leaveFromClass, leaveActiveClass, leaveToClass, toggleClass, hideOnOutsideClick, hideOnEscape, hideOnResize. Dismissal flags default false. Target is cached on first click. toggleClass toggles directly; otherwise offsetParent determines enter or leave. Active animations wait for animationend; immediate branches remove From and add To. Dismissal listeners apply to enter/leave. Cleanup removes trigger/document/window listeners and resets target, but not in-flight animationend listeners or animating flag. No local style module or useComponentBase. Metadata: STYLE_CLASS_METADATA.

## Public exports

@ultimate/react#useStyleClass
@ultimate/react/style-class#useStyleClass
@ultimate/react#UseStyleClassOptions
@ultimate/react/style-class#UseStyleClassOptions

## Owned source and evidence

packages/react/src/style-class/index.ts
packages/react/src/style-class/style-class.ts

```text
packages/react/src/style-class/style-class.ts: useStyleClass
packages/react/src/style-class/index.ts: useStyleClass
packages/react/src/style-class/style-class.spec.tsx: describe(
```

## Relationships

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
