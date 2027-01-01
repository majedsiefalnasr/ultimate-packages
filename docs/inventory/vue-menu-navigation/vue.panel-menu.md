# Vue UPanelMenu

ID: vue.panel-menu

Framework: vue; availability: public

## Authored interpretation

UPanelMenu owns expandedItems Set with position-derived hierarchical keys, passes it to public recursive UPanelMenuList (items/nodeKey/expandedItems/multiple props, item-select).

## Framework surface

UPanelMenu owns expandedItems Set with position-derived hierarchical keys, passes it to public recursive UPanelMenuList (items/nodeKey/expandedItems/multiple props, item-select). multiple=false enforces sibling exclusivity; expansion is internal, not controlled expandedKeys. Tree/treeitem roles and aria-expanded; vertical arrows wrap among enabled siblings, and Enter/Space explicitly toggles group nodes; no Home/End handler or custom leaf keyboard activation; no Escape system. v-if removes collapsed children; no overlay or transition service. No named template slots. Public root and secondary entry exports: UPanelMenu, UPanelMenuList, createBasePanelMenu. All SFC names: UPanelMenu, UPanelMenuList. createBasePanelMenu, PanelMenuClassesParams, panelMenuStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. The base factory is public through both barrels. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. Class parameter fields: PanelMenuClassesParams: disabled?: boolean; expanded?: boolean;. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, multiple: { type: Boolean, default: false }. Declared main emits: "item-select". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. The template has no explicit ptm/ptmi bindings. Aura key panelmenu exists. Prime source references in style comments are provenance, not parity or gap judgments. UPanelMenuList items:Array defaults [], nodeKey:String defaults empty string, expandedItems:Object is required, multiple:Boolean defaults false. Metadata: PANEL_MENU_METADATA.

## Public exports

@ultimate/vue#UPanelMenu
@ultimate/vue/panel-menu#UPanelMenu
@ultimate/vue#UPanelMenuList
@ultimate/vue/panel-menu#UPanelMenuList
@ultimate/vue#createBasePanelMenu
@ultimate/vue/panel-menu#createBasePanelMenu

## Owned source and evidence

packages/vue/src/panel-menu/BasePanelMenu.ts
packages/vue/src/panel-menu/PanelMenu.vue
packages/vue/src/panel-menu/PanelMenuList.vue
packages/vue/src/panel-menu/index.ts
packages/vue/src/panel-menu/panel-menu-style.ts

```text
packages/vue/src/panel-menu/PanelMenu.vue: name: "UPanelMenu"
packages/vue/src/panel-menu/index.ts: export { default as UPanelMenu }
packages/vue/src/panel-menu/BasePanelMenu.ts: createBaseComponent
packages/vue/src/panel-menu/panel-menu-style.ts: panelMenuStyleModule
packages/vue/src/index.ts: export * from "./panel-menu";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: panelmenu
packages/vue/src/panel-menu/PanelMenuList.vue: props: {
```

## Relationships

package.ultimate.vue.panel-menu → [vue.panel-menu](vue.panel-menu.md) (reconciled family alias)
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
