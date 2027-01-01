# React UChip

ID: react.chip

Framework: react; availability: public

## Authored interpretation

Compact item/person label with optional image or icon, custom content, a removable control and uncontrolled removable visibility.

## Framework surface

UChip and UChipProps forward an HTMLDivElement ref. UChipProps extends the div attributes (without children). Props: label, icon (CSS classes), image, alt, disabled, removable, removeAriaLabel (default the English "Remove"), removeIcon (a font class string or an element), template (a node, or a function of the props, replacing the image, icon and label), onRemove, onImageError, className, unstyled, pt and ptOptions. The remaining props and ptm(root) are merged onto the root, so a consumer aria-label replaces the label-derived one. Pass-through sections root, image, icon, label and removeIcon, registered under chip. The root carries data-p=removable while removable and the p-disabled class while disabled. Image takes priority over icon; label renders independently. Internal close/onKeyDown and visible state own removal; click, Enter or Backspace hides the chip before onRemove unless disabled, with the React synthetic event and no veto. The remove span is role=button with tabIndex -1 when disabled, otherwise 0. The default glyph is UTimesIcon. chipStyleModule's css is the shared @ultimate/uix-styles/chip module (ADR-082, ADR-098) on the Aura chip tokens (ADR-067); the hand-written CSS and the --u-chip-* fallbacks are gone. useComponentBase from @ultimate/react-core owns cx class resolution and the unstyled and per-instance style handling; those hooks are external foundation records, not duplicated here. Public runtime and props type are named exports from both @ultimate/react and @ultimate/react/chip. The manifest advertises dist entry/type paths; this does not prove a built or published package. Metadata: CHIP_METADATA. Observations: no .p-disabled rule exists in the shared base or chip styles (the base disables through .u-disabled), so a disabled chip gets the class but no disabled styling from them; the remove control is role=button and handles Enter and Backspace, not Space.

## Public exports

@ultimate/react#UChip
@ultimate/react#UChipProps
@ultimate/react/chip#UChip
@ultimate/react/chip#UChipProps

## Owned source and evidence

packages/react/src/chip/index.ts
packages/react/src/chip/chip.tsx
packages/react/src/chip/chip-style.ts

```text
packages/react/src/chip/chip.tsx: export interface UChipProps
packages/react/src/chip/chip-style.ts: export const chipStyleModule
packages/react/src/index.ts: export * from "./chip";
packages/react/src/chip/chip.tsx: createPassThrough("chip"
packages/react/src/chip/chip-style.ts: @ultimate/uix-styles/chip
```

## Relationships

package.ultimate.react.chip → [react.chip](react.chip.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.react-core.icons (pending cross-batch)
package.ultimate.uix-styles.chip (pending cross-batch)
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
