# Vue USplitButton

ID: vue.split-button

Framework: vue; availability: public

## Authored interpretation

Primary action plus dropdown of secondary commands, composed from UButton and popup UMenu.

## Framework surface

model:readonly unknown[] defaults to [], label/icon/iconPos(left), severity/text/outlined/size/disabled are declared props. Emits click/show/hide. Two UButton instances share appearance and disabled state; dropdown uses pi pi-chevron-down and sets aria-haspopup=menu, with no accessible name and no aria-expanded. An injected pcFluid adds the u-splitbutton-fluid class to the root. menuModel wraps command to hide the menu before calling the original callback. onDefaultButtonClick hides an open menu then emits click; onDropdownButtonClick calls menu.toggle with dropdownButton.$el. Internal refs menu/dropdownButton and handlers are owned helpers, not standalone exports. No slots are rendered; inheritAttrs:false discards unspecified attrs. USplitButton and createBaseSplitButton are named exports from both @ultimate/vue and @ultimate/vue/split-button. createBaseSplitButton is a public zero-argument Options-API base factory, extending createBaseComponent({componentName,styleModule}), not a Composition API hook. cx class resolution and mounted registerComponentStyle belong to vue-core, not this record. splitButtonStyleModule and local css/classes resolvers are owned source-only style/helper/type declarations; no style subpath is advertised. CSS is authored locally; historical comments about missing shared styles are not treated as current availability evidence. Aura registry has the splitbutton token namespace. Declared manifest dist entry/type paths establish intended consumer availability, not built artifacts or publication. No standalone scoped composable or directive implementation is exported. Metadata: SPLIT_BUTTON_METADATA.

## Public exports

@ultimate/vue#USplitButton
@ultimate/vue#createBaseSplitButton
@ultimate/vue/split-button#USplitButton
@ultimate/vue/split-button#createBaseSplitButton

## Owned source and evidence

packages/vue/src/split-button/BaseSplitButton.ts
packages/vue/src/split-button/SplitButton.vue
packages/vue/src/split-button/index.ts
packages/vue/src/split-button/split-button-style.ts

```text
packages/vue/src/split-button/index.ts: export { default as USplitButton } from "./SplitButton.vue";
export { createBaseSplitButton } from "./BaseSplitButton";
packages/vue/src/split-button/BaseSplitButton.ts: export function createBaseSplitButton
packages/vue/src/split-button/split-button-style.ts: export const splitButtonStyleModule
packages/vue/src/split-button/SplitButton.vue: name: "USplitButton"
```

## Relationships

package.ultimate.vue.split-button → [vue.split-button](vue.split-button.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
vue.button
package.ultimate.vue.menu (pending cross-batch)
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
