# Vue UAvatar

ID: vue.avatar

Framework: vue; availability: public

## Authored interpretation

Displays default-slot content, label, icon or image identity; a failed image only emits error.

## Framework surface

label/icon/image, size(normal), shape(square), ariaLabelledby/ariaLabel props; error event. The default slot replaces the content; otherwise label, then the icon slot, then the CSS-class icon, then the image. onError only emits error: there is no failed state, no fallback and no reset watcher, as in PrimeVue (ADR-087). ptmi('root') carries pt and fall-through attributes onto the root, and the label, icon and image elements bind ptm; inheritAttrs:false. unstyled and per-instance dt come from the base chain; ptOptions has no visible effect until the global pt source exists (ADR-080). The icon slot is wrapped in a span that carries the u-avatar-icon class and the icon ptm (ADR-087). AvatarClassesParams owns hasImage/shape/size class resolution; source-only type, not public barrel API. UAvatar and createBaseAvatar are named exports from both @ultimate/vue and @ultimate/vue/avatar. createBaseAvatar is a public zero-argument Options-API base factory, extending createBaseComponent({componentName,styleModule}), not a Composition API hook. cx class resolution and mounted registerComponentStyle belong to vue-core, not this record. AvatarClassesParams, avatarStyleModule and local css/classes resolvers are owned source-only style/helper/type declarations; no style subpath is advertised. The CSS is the shared @ultimate/uix-styles/avatar module (ADR-082, ADR-087). Aura registry has the avatar token namespace. Declared manifest dist entry/type paths establish intended consumer availability, not built artifacts or publication. No standalone scoped composable or directive implementation is exported. Metadata: AVATAR_METADATA.

## Public exports

@ultimate/vue#UAvatar
@ultimate/vue#createBaseAvatar
@ultimate/vue/avatar#UAvatar
@ultimate/vue/avatar#createBaseAvatar

## Owned source and evidence

packages/vue/src/avatar/Avatar.vue
packages/vue/src/avatar/BaseAvatar.ts
packages/vue/src/avatar/avatar-style.ts
packages/vue/src/avatar/index.ts

```text
packages/vue/src/avatar/index.ts: export { default as UAvatar } from "./Avatar.vue";
export { createBaseAvatar } from "./BaseAvatar";
packages/vue/src/avatar/BaseAvatar.ts: export function createBaseAvatar
packages/vue/src/avatar/avatar-style.ts: export const avatarStyleModule
packages/vue/src/avatar/Avatar.vue: name: "UAvatar"
packages/vue/src/avatar/Avatar.vue: ptmi('root')
packages/vue/src/avatar/avatar-style.ts: @ultimate/uix-styles/avatar
```

## Relationships

package.ultimate.vue.avatar → [vue.avatar](vue.avatar.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.avatar (pending cross-batch)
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
