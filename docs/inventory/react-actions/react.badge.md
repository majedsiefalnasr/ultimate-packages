# React UBadge

ID: react.badge

Framework: react; availability: public

## Authored interpretation

Standalone status badge showing a value, with severity and size, a dot for an empty value and a circle for one character.

## Framework surface

UBadge and UBadgeProps forward an HTMLSpanElement ref; the ref is the root span, where PrimeReact exposes getElement() (ADR-088). UBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">: value:string|number|null, severity:secondary|info|success|warn|warning|danger|contrast (warning is an alias of warn), size:small|large|xlarge, unstyled:boolean, pt and ptOptions; className, style and the other span attributes are merged onto the root with ptm('root'). The root renders value. BadgeSeverity is exported from the barrel; BadgeClassesParams and badgeStyleModule are owned source-only declarations. The shared @ultimate/uix-styles/badge module supplies the structural CSS (ADR-082), the wrapper CSS of PrimeReact's .p-overlay-badge is not carried, and there is no React OverlayBadge component, as in PrimeReact (ADR-088). Public runtime and types are named exports from both @ultimate/react and @ultimate/react/badge. The manifest advertises dist entry/type paths; this does not prove a built or published package. useComponentBase from @ultimate/react-core owns cx class resolution; createPassThrough owns ptm. Aura registry key badge matches componentName and the dt() references in the shared module. Metadata: BADGE_METADATA.

## Public exports

@ultimate/react#UBadge
@ultimate/react#UBadgeProps
@ultimate/react#BadgeSeverity
@ultimate/react/badge#UBadge
@ultimate/react/badge#UBadgeProps
@ultimate/react/badge#BadgeSeverity

## Owned source and evidence

packages/react/src/badge/index.ts
packages/react/src/badge/badge.tsx
packages/react/src/badge/badge-style.ts

```text
packages/react/src/badge/badge.tsx: export interface UBadgeProps
packages/react/src/badge/badge-style.ts: export const badgeStyleModule
packages/react/src/badge/badge-style.ts: @ultimate/uix-styles/badge
packages/react/src/index.ts: export * from "./badge";
```

## Relationships

package.ultimate.react.badge → [react.badge](react.badge.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.badge (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Forward-ref component, declared props, shared style module and described composition exist in source; not behavioral proof."
  },
  {
    "state": "verified",
    "behavior": "The scoped React action specifications passed (10 test files, 97 tests across the nine component folders).",
    "command": "pnpm --filter @ultimate/react exec vitest run src/button/ src/button-group/ src/split-button/ src/avatar/ src/avatar-group/ src/badge/ src/chip/ src/tag/ src/toolbar/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 10 passed (10); Tests 97 passed (97).",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-actions/product-run.json"
  }
]
```
