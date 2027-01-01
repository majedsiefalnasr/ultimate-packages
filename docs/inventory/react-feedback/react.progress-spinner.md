# UProgressSpinner

ID: react.progress-spinner

Framework: react; availability: public

## Authored interpretation

Displays a spinning progress indicator.

## Framework surface

UProgressSpinner is forwardRef<UProgressSpinnerRef> with handle { props, getElement }; UProgressSpinnerProps strokeWidth="2", fill="none", animationDuration="2s", ariaLabel, unstyled, pt, ptOptions, plus native div attributes. A busy progressbar contains an SVG circle; animationDuration applies to the SVG; pt covers root, spin and circle. progressSpinnerStyleModule is source-only classes plus the shared @ultimate/uix-styles/progressspinner CSS (100px, four-colour dt() tokens), styled through useComponentBase. Metadata: PROGRESS_SPINNER_METADATA.

## Public exports

@ultimate/react#UProgressSpinner
@ultimate/react/progress-spinner#UProgressSpinner
@ultimate/react#UProgressSpinnerProps
@ultimate/react#UProgressSpinnerRef
@ultimate/react/progress-spinner#UProgressSpinnerProps
@ultimate/react/progress-spinner#UProgressSpinnerRef

## Owned source and evidence

packages/react/src/progress-spinner/index.ts
packages/react/src/progress-spinner/progress-spinner-style.ts
packages/react/src/progress-spinner/progress-spinner.tsx

```text
packages/react/src/progress-spinner/progress-spinner.tsx: UProgressSpinner
packages/react/src/progress-spinner/index.ts: UProgressSpinner
packages/react/src/progress-spinner/progress-spinner.spec.tsx: describe(
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.progressspinner (pending cross-batch)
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
