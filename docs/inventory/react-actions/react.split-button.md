# React USplitButton

ID: react.split-button

Framework: react; availability: public

## Authored interpretation

Primary command with a secondary popup menu, composing UButton and UMenu rather than owning a new menu implementation.

## Framework surface

USplitButton and USplitButtonProps forward HTMLDivElement ref. Props: model?:UMenuItem[] (default []), label, icon:ReactNode, iconPos:left|right|top|bottom, severity:secondary|success|info|warning|danger|help|contrast, text, outlined, size:small|large, disabled, onClick:(React.SyntheticEvent)=>void, onShow/onHide:()=>void, className. No arbitrary native div props or children contract. Private handleDefaultClick hides UMenu then invokes onClick; handleDropdownClick invokes UMenuHandle.toggle(event). Two UButton children share modifiers; dropdown has aria-haspopup=menu. UMenu owns overlay behavior and UMenuItem/UMenuHandle contracts, not this record. splitButtonStyleModule owns local fixed-radius joined-button CSS. Public runtime and props type are named exports from both @ultimate/react and @ultimate/react/split-button. The manifest advertises dist entry/type paths; this does not prove a built or published package. useComponentBase from @ultimate/react-core owns cx class resolution and delegates mounting/style registration to useComponentStyle; those hooks are external foundation records, not duplicated here. Local style CSS is registered; no scoped style module imports @ultimate/uix-styles. Comments claiming missing shared modules are historical, not availability evidence. Aura registry uses splitbutton while componentName is split-button; local CSS has no dt() calls. Registry existence is not proof of that hyphenated registration resolving tokens. Metadata: SPLIT_BUTTON_METADATA. Observation: the dropdown button has no aria-label (its only content is the ▾ glyph) and no aria-expanded.

## Public exports

@ultimate/react#USplitButton
@ultimate/react#USplitButtonProps
@ultimate/react/split-button#USplitButton
@ultimate/react/split-button#USplitButtonProps

## Owned source and evidence

packages/react/src/split-button/index.ts
packages/react/src/split-button/split-button.tsx
packages/react/src/split-button/split-button-style.ts

```text
packages/react/src/split-button/split-button.tsx: export interface USplitButtonProps
packages/react/src/split-button/split-button-style.ts: export const splitButtonStyleModule
packages/react/src/index.ts: export * from "./split-button";
```

## Relationships

package.ultimate.react.split-button → [react.split-button](react.split-button.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
react.button
package.ultimate.react.menu (pending cross-batch)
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
