# Vue UMegaMenu

ID: vue.mega-menu

Framework: vue; availability: public

## Authored interpretation

Horizontal root with inline columns/groups, not arbitrary recursive nesting.

## Framework surface

Horizontal root with inline columns/groups, not arbitrary recursive nesting. UMegaMenuColumnGroup is a public composition export with required group prop and item-select emit, extending the shared base/style directly. toRaw preserves open-item identity. Root ArrowLeft/ArrowRight wrap among enabled root items; Enter/Space opens columns and focuses the first matching leaf anchor; group leaves use ArrowUp/Down, Escape closes/refocuses root. No Home/End handler. Source observation: focusFirstOverlayItem selects the first leaf without filtering disabled anchors. Inline overlay DOM, no portal or shared z-index. Fixed item markup and no named template slots. Public root and secondary entry exports: UMegaMenu, UMegaMenuColumnGroup, createBaseMegaMenu. All SFC names: UMegaMenu, UMegaMenuColumnGroup. createBaseMegaMenu, MegaMenuClassesParams, megaMenuStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. The base factory is public through both barrels. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. Class parameter fields: MegaMenuClassesParams: disabled?: boolean; open?: boolean;. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, ariaLabel: { type: String, default: null }. Declared main emits: "item-select". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. The template has no explicit ptm/ptmi bindings. Aura key megamenu exists. Prime source references in style comments are provenance, not parity or gap judgments. Metadata: MEGA_MENU_METADATA.

## Public exports

@ultimate/vue#UMegaMenu
@ultimate/vue/mega-menu#UMegaMenu
@ultimate/vue#UMegaMenuColumnGroup
@ultimate/vue/mega-menu#UMegaMenuColumnGroup
@ultimate/vue#createBaseMegaMenu
@ultimate/vue/mega-menu#createBaseMegaMenu

## Owned source and evidence

packages/vue/src/mega-menu/BaseMegaMenu.ts
packages/vue/src/mega-menu/MegaMenu.vue
packages/vue/src/mega-menu/MegaMenuColumnGroup.vue
packages/vue/src/mega-menu/index.ts
packages/vue/src/mega-menu/mega-menu-style.ts

```text
packages/vue/src/mega-menu/MegaMenu.vue: name: "UMegaMenu"
packages/vue/src/mega-menu/index.ts: export { default as UMegaMenu }
packages/vue/src/mega-menu/BaseMegaMenu.ts: createBaseComponent
packages/vue/src/mega-menu/mega-menu-style.ts: megaMenuStyleModule
packages/vue/src/index.ts: export * from "./mega-menu";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: megamenu
packages/vue/src/mega-menu/MegaMenuColumnGroup.vue: props: {
```

## Relationships

package.ultimate.vue.mega-menu → [vue.mega-menu](vue.mega-menu.md) (reconciled family alias)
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
