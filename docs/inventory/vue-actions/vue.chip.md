# Vue UChip

ID: vue.chip

Framework: vue; availability: public

## Authored interpretation

Labeled identity/item token with optional image/icon, slots for custom content and a removable control.

## Framework surface

label:string|number|null, icon, image, alt, disabled(false), removable(false), removeAriaLabel (default the English "Remove") and removeIcon (a font class) props; pt and ptOptions come from the base chain. Emits remove and imageError. Slots: default (replaces the image, icon and label), icon (rendered inside the icon part) and removeicon (replaces the whole remove control and receives removeCallback and keydownCallback). inheritAttrs is false and the root binds ptmi(root), so consumer class, style and aria-* reach it. Pass-through sections root, image, icon, label and removeIcon. The root sets aria-label from label and carries data-p=removable while removable and the p-disabled class while disabled. visible initially true; close hides and emits remove unless disabled. onKeydown invokes close for Enter or Backspace (not Delete); onImageError forwards imageError. Image precedes icon, label is rendered unless null. The remove span is role=button with tabindex -1 when disabled, otherwise 0, and renders TimesIcon unless removeIcon is set. UChip and createBaseChip are named exports from both @ultimate/vue and @ultimate/vue/chip. createBaseChip is a public zero-argument Options-API base factory, extending createBaseComponent({componentName,styleModule}), not a Composition API hook. cx class resolution and mounted registerComponentStyle belong to vue-core, not this record. chipStyleModule's css is the shared @ultimate/uix-styles/chip module (ADR-082, ADR-098) on the Aura chip tokens; no style subpath of the Vue package is advertised. The Aura registry has the chip token namespace. Declared manifest dist entry/type paths establish intended consumer availability, not built artifacts or publication. No standalone scoped composable or directive implementation is exported. Metadata: CHIP_METADATA.

## Public exports

@ultimate/vue#UChip
@ultimate/vue#createBaseChip
@ultimate/vue/chip#UChip
@ultimate/vue/chip#createBaseChip

## Owned source and evidence

packages/vue/src/chip/BaseChip.ts
packages/vue/src/chip/Chip.vue
packages/vue/src/chip/chip-style.ts
packages/vue/src/chip/index.ts

```text
packages/vue/src/chip/index.ts: export { default as UChip } from "./Chip.vue";
export { createBaseChip } from "./BaseChip";
packages/vue/src/chip/BaseChip.ts: export function createBaseChip
packages/vue/src/chip/chip-style.ts: export const chipStyleModule
packages/vue/src/chip/Chip.vue: name: "UChip"
packages/vue/src/chip/Chip.vue: ptmi('root')
packages/vue/src/chip/chip-style.ts: @ultimate/uix-styles/chip
```

## Relationships

package.ultimate.vue.chip → [vue.chip](vue.chip.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue-core.icons (pending cross-batch)
package.ultimate.uix-styles.chip (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Read component template, base factory and style helpers directly; source existence and interpretation only."
  },
  {
    "state": "verified",
    "behavior": "The ten scoped Vue action families pass their own spec files.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/button/ src/button-group/ src/split-button/ src/avatar/ src/avatar-group/ src/badge/ src/overlay-badge/ src/chip/ src/tag/ src/toolbar/",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "Vitest component tests only; no browser rendering, build, publication or accessibility audit. The run covers the ten families together, not this record alone.",
    "output": "Vitest 2.1.9: Test Files 10 passed (10); Tests 98 passed (98); exit 0",
    "run": "docs/inventory/vue-actions/product-run.json"
  }
]
```
