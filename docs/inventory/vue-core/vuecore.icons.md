# Base icons

ID: vuecore.icons

Framework: vue; availability: public

## Authored interpretation

Small SVG icon components shared by Vue components.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports SpinnerIcon, TimesIcon, WindowMaximizeIcon, WindowMinimizeIcon, CheckIcon, MinusIcon and the type IconProps (class, label, spin). Icon components are named with a U prefix at registration (for example USpinnerIcon) but exported without it. SVGs render role=img and use label for aria-label.

## Public exports

@ultimate/vue-core#SpinnerIcon
@ultimate/vue-core#IconProps
@ultimate/vue-core#TimesIcon
@ultimate/vue-core#WindowMaximizeIcon
@ultimate/vue-core#WindowMinimizeIcon
@ultimate/vue-core#CheckIcon
@ultimate/vue-core#MinusIcon

## Owned source and evidence

packages/vue-core/src/icons/index.ts
packages/vue-core/src/icons/check-icon.ts
packages/vue-core/src/icons/minus-icon.ts
packages/vue-core/src/icons/spinner-icon.ts
packages/vue-core/src/icons/times-icon.ts
packages/vue-core/src/icons/window-maximize-icon.ts
packages/vue-core/src/icons/window-minimize-icon.ts

```text
packages/vue-core/src/icons/spinner-icon.ts: export const SpinnerIcon = defineComponent({
packages/vue-core/src/icons/check-icon.ts: export const CheckIcon
packages/vue-core/src/icons/minus-icon.ts: export const MinusIcon = defineComponent({
packages/vue-core/src/icons/times-icon.ts: export const TimesIcon
packages/vue-core/src/icons/window-maximize-icon.ts: export const WindowMaximizeIcon
packages/vue-core/src/icons/window-minimize-icon.ts: export const WindowMinimizeIcon
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Base icons is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The Vue core package unit tests passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "26 test files passed; 163 tests passed.",
    "limitations": "Vitest/jsdom execution only; jsdom logged CSS stylesheet parse warnings. No browser or installed-package verification.",
    "run": "docs/inventory/vue-core/product-run.json"
  },
  {
    "state": "verified",
    "behavior": "Vue core package typecheck passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core typecheck",
    "output": "vue-tsc --noEmit; exit code 0.",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "limitations": "Package typecheck only.",
    "run": "docs/inventory/vue-core/typecheck-run.json"
  }
]
```
