# React UButtonGroup

ID: react.button-group

Framework: react; availability: public

## Authored interpretation

CSS grouping wrapper for adjacent action buttons; children remain independently supplied controls.

## Framework surface

UButtonGroup and UButtonGroupProps forward HTMLSpanElement ref. Props are children?:ReactNode and className?:string only, not arbitrary native span attributes. Renders span role=group. buttonGroupStyleModule owns inline-flex, adjoining border suppression, fixed 6px outer corners and focus stacking. No standalone hook, base factory or compound static members; children are the public composition seam. Public runtime and props type are named exports from both @ultimate/react and @ultimate/react/button-group. The manifest advertises dist entry/type paths; this does not prove a built or published package. useComponentBase from @ultimate/react-core owns cx class resolution and delegates mounting/style registration to useComponentStyle; those hooks are external foundation records, not duplicated here. Local style CSS is registered; no scoped style module imports @ultimate/uix-styles. Comments claiming missing shared modules are historical, not availability evidence. No dedicated button-group key in Aura registry; local CSS composes button classes. Metadata: BUTTON_GROUP_METADATA.

## Public exports

@ultimate/react#UButtonGroup
@ultimate/react#UButtonGroupProps
@ultimate/react/button-group#UButtonGroup
@ultimate/react/button-group#UButtonGroupProps

## Owned source and evidence

packages/react/src/button-group/index.ts
packages/react/src/button-group/button-group.tsx
packages/react/src/button-group/button-group-style.ts

```text
packages/react/src/button-group/button-group.tsx: export interface UButtonGroupProps
packages/react/src/button-group/button-group-style.ts: export const buttonGroupStyleModule
packages/react/src/index.ts: export * from "./button-group";
```

## Relationships

package.ultimate.react.button-group → [react.button-group](react.button-group.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
react.button
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Forward-ref component, declared props, local style module and described composition exist in source; not behavioral proof."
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
