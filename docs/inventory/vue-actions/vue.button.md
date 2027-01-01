# Vue UButton

ID: vue.button

Framework: vue; availability: public

## Authored interpretation

Native action button with loading, icon, badge, polymorphic root and tooltip; retains pilot vue.button identity.

## Framework surface

label/icon/iconPos(left default)/iconClass, badge/badgeClass/badgeSeverity(secondary), loading(false)/loadingIcon, as(BUTTON)/asChild(false), link/severity/raised/rounded/text/outlined/size/variant/plain/fluid(null), ariaLabel, tooltip/tooltipOptions are declared props. pcFluid injection supplies fluid when null. Loading uses SpinnerIcon and disables only the native button root. rootAttrs explicitly merges attrs then overrides aria-label, disabled and type; on a native button root type is always forced to button, so a consumer type such as submit is discarded. loadingIcon is declared but unused: loading always renders SpinnerIcon. asChild renders the default slot with class only, not a cloned child. Default slot follows label; badge is a span, not UBadge; badgeSeverity is declared but unused in rendering. Ripple and tooltip directives attach only on the normal root. styleParams, tag, hasIcon, resolvedAriaLabel, rootAttrs and tooltipBinding are owned computed helpers. ButtonClassesParams is a source-only style contract, not a public barrel type. UButton and createBaseButton are named exports from both @ultimate/vue and @ultimate/vue/button. createBaseButton is a public zero-argument Options-API base factory, extending createBaseComponent({componentName,styleModule}), not a Composition API hook. cx class resolution and mounted registerComponentStyle belong to vue-core, not this record. ButtonClassesParams, buttonStyleModule and local css/classes resolvers are owned source-only style/helper/type declarations; no style subpath is advertised. CSS imports the shared token-bearing style string from @ultimate/uix-styles/button. Aura registry has the button token namespace. BUTTON_METADATA points to base-button.ts. Declared manifest dist entry/type paths establish intended consumer availability, not built artifacts or publication. No standalone scoped composable or directive implementation is exported.

## Public exports

@ultimate/vue#UButton
@ultimate/vue#createBaseButton
@ultimate/vue/button#UButton
@ultimate/vue/button#createBaseButton

## Owned source and evidence

packages/vue/src/button/Button.vue
packages/vue/src/button/base-button.ts
packages/vue/src/button/button-style.ts
packages/vue/src/button/index.ts

```text
packages/vue/src/button/index.ts: export { default as UButton } from "./Button.vue";
export { createBaseButton } from "./base-button";
packages/vue/src/button/base-button.ts: export function createBaseButton
packages/vue/src/button/button-style.ts: export const buttonStyleModule
packages/vue/src/button/Button.vue: name: "UButton"
```

## Relationships

package.ultimate.vue.button → [vue.button](vue.button.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.button (pending cross-batch)
package.ultimate.vue-core.icons (pending cross-batch)
package.ultimate.vue.ripple (pending cross-batch)
package.ultimate.vue.tooltip (pending cross-batch)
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
