# Vue UMenubar

ID: vue.menubar

Framework: vue; availability: public

## Authored interpretation

UMenubar delegates to public recursive UMenubarSub (items default [], root default false, item-select).

## Framework surface

UMenubar delegates to public recursive UMenubarSub (items default [], root default false, item-select). toRaw compares open-item identity. Horizontal root ArrowRight/Left; vertical submenu ArrowDown/Up; Enter/Space opens and attempts to focus the first child anchor. There is no Home/End handler; the first-child selector can miss a leading separator or focus a disabled anchor. Escape closes innermost open submenu and stops propagation. Inline CSS-positioned submenus, no portal/global overlay manager; enabled leaf invokes command then item-select. No named template slots. Public root and secondary entry exports: UMenubar, UMenubarSub, createBaseMenubar. All SFC names: UMenubar, UMenubarSub. createBaseMenubar, MenubarClassesParams, menubarStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. The base factory is public through both barrels. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. Class parameter fields: MenubarClassesParams: disabled?: boolean; open?: boolean;. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, ariaLabel: { type: String, default: null }. Declared main emits: "item-select". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. The template has no explicit ptm/ptmi bindings. Aura key menubar exists. Prime source references in style comments are provenance, not parity or gap judgments. Metadata: MENUBAR_METADATA.

## Public exports

@ultimate/vue#UMenubar
@ultimate/vue/menubar#UMenubar
@ultimate/vue#UMenubarSub
@ultimate/vue/menubar#UMenubarSub
@ultimate/vue#createBaseMenubar
@ultimate/vue/menubar#createBaseMenubar

## Owned source and evidence

packages/vue/src/menubar/BaseMenubar.ts
packages/vue/src/menubar/Menubar.vue
packages/vue/src/menubar/MenubarSub.vue
packages/vue/src/menubar/index.ts
packages/vue/src/menubar/menubar-style.ts

```text
packages/vue/src/menubar/Menubar.vue: name: "UMenubar"
packages/vue/src/menubar/index.ts: export { default as UMenubar }
packages/vue/src/menubar/BaseMenubar.ts: createBaseComponent
packages/vue/src/menubar/menubar-style.ts: menubarStyleModule
packages/vue/src/index.ts: export * from "./menubar";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: menubar
packages/vue/src/menubar/MenubarSub.vue: props: {
```

## Relationships

package.ultimate.vue.menubar → [vue.menubar](vue.menubar.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Owned Vue component/base/style/helper sources and declared interfaces inspected; this is not executed runtime verification."
  },
  {
    "state": "verified",
    "behavior": "Existing bounded Vue product specifications passed: 9 files and 150 tests.",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/menu/menu.spec.ts src/context-menu/context-menu.spec.ts src/breadcrumb/breadcrumb.spec.ts src/mega-menu/mega-menu.spec.ts src/menubar/menubar.spec.ts src/panel-menu/panel-menu.spec.ts src/tiered-menu/tiered-menu.spec.ts src/dock/dock.spec.ts src/speed-dial/speed-dial.spec.ts --maxWorkers=1 --no-file-parallelism",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "output": "Test Files  9 passed (9)\nTests  150 passed (150)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config and Vitest 2.1.9; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. jsdom emitted navigation-not-implemented messages during context-menu and breadcrumb tests. CSS processing, visuals and browser layout are not verified; not a remote CI run.",
    "run": "docs/inventory/vue-menu-navigation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured root pnpm run test invokes Vue vitest for non-docs CI classification; configuration evidence only, not observed CI execution. The scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional scope and upstream steps; no branch-protection claim."
  }
]
```
