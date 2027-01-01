# UProgressBar

ID: react.progress-bar

Framework: react; availability: public

## Authored interpretation

Displays a determinate or indeterminate progress indicator.

## Framework surface

UProgressBar is forwardRef<HTMLDivElement>; UProgressBarProps value (number or null, no default), showValue=true, unit="%", mode="determinate" or "indeterminate", displayValueTemplate, color, className, unstyled, pt (root, value, label, container), ptOptions, and native div attributes. The label is hidden without a value; the determinate fill is value percent wide, with no inline width without a value. Indeterminate mode renders a container around the value. role=progressbar with min 0, max 100 and aria-valuenow whenever value is set. CSS comes from @ultimate/uix-styles/progressbar; componentName "progressbar". No per-instance dt (ADR-085). The style module exports progressBarStyleModule. Metadata: PROGRESS_BAR_METADATA.

## Public exports

@ultimate/react#UProgressBar
@ultimate/react/progress-bar#UProgressBar
@ultimate/react#UProgressBarProps
@ultimate/react/progress-bar#UProgressBarProps

## Owned source and evidence

packages/react/src/progress-bar/index.ts
packages/react/src/progress-bar/progress-bar-style.ts
packages/react/src/progress-bar/progress-bar.tsx

```text
packages/react/src/progress-bar/progress-bar.tsx: UProgressBar
packages/react/src/progress-bar/index.ts: UProgressBar
packages/react/src/progress-bar/progress-bar.spec.tsx: describe(
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.progressbar (pending cross-batch)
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
