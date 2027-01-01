# Base icons

ID: reactcore.icons

Framework: react; availability: public

## Authored interpretation

Small SVG icon components and the custom-icon renderer shared by React components.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports USpinnerIcon, UTimesIcon, UWindowMaximizeIcon, UWindowMinimizeIcon, UCheckIcon, the type IconProps (className, label, spin), and renderIcon with the types UIconSource (a class string rendered on a span, an element cloned with the icon props, or a function of the icon props) and UIconSlotProps. USpinnerIcon sets role img, aria-label and the u-icon-spin class. UCheckIcon forwards the remaining svg props and supports spin. renderIcon merges the slot class with the custom icon's class and is shared by UCheckbox and URating.

## Public exports

@ultimate/react-core#USpinnerIcon
@ultimate/react-core#UTimesIcon
@ultimate/react-core#UWindowMaximizeIcon
@ultimate/react-core#UWindowMinimizeIcon
@ultimate/react-core#UCheckIcon
@ultimate/react-core#IconProps
@ultimate/react-core#renderIcon
@ultimate/react-core#UIconSlotProps
@ultimate/react-core#UIconSource

## Owned source and evidence

packages/react-core/src/icons/index.ts
packages/react-core/src/icons/check-icon.tsx
packages/react-core/src/icons/spinner-icon.tsx
packages/react-core/src/icons/times-icon.tsx
packages/react-core/src/icons/window-maximize-icon.tsx
packages/react-core/src/icons/window-minimize-icon.tsx
packages/react-core/src/icons/render-icon.tsx

```text
packages/react-core/src/icons/spinner-icon.tsx: export function USpinnerIcon(
packages/react-core/src/icons/check-icon.tsx: export function UCheckIcon(
packages/react-core/src/icons/times-icon.tsx: export function UTimesIcon(
packages/react-core/src/icons/window-maximize-icon.tsx: export function UWindowMaximizeIcon(
packages/react-core/src/icons/window-minimize-icon.tsx: export function UWindowMinimizeIcon(
packages/react-core/src/icons/render-icon.tsx: export function renderIcon(
```

## Relationships

package.ultimate.uix-utils.classnames (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Base icons is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react-core vitest run; docs-only changes skip product tests. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs). Workflow configuration only, not observed remote CI.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The @ultimate/react-core Vitest suite passed (22 test files, 123 tests). This is the aggregate result for the package.",
    "command": "pnpm --filter @ultimate/react-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 22 passed (22)\nTests 123 passed (123)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-core/product-run.json"
  }
]
```
