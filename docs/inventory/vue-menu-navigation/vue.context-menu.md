# Vue UContextMenu

ID: vue.context-menu

Framework: vue; availability: public

## Authored interpretation

Flat contextual command list; global=false uses the default slot trigger wrapper, global=true binds document contextmenu.

## Framework surface

Flat contextual command list; global=false uses the default slot trigger wrapper, global=true binds document contextmenu. show(event) reads pageX/pageY, prevents native menu, focuses the list; hide dismisses. UPortal and z-index, shared global Escape/display-order, outside-click and resize cleanup. aria-activedescendant, ArrowUp/Down, Home/End and Enter/Space activation; Tab closes. No recursive submenu or item template slot. Manual position uses page coordinates and viewport bounds. Source observations: global contextmenu registration occurs only on mount; hide does not clear z-index, and unmount can only clear it if the container ref still exists. Public root and secondary entry exports: UContextMenu. All SFC names: UContextMenu. createBaseContextMenu, ContextMenuItemClassesParams, contextMenuStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. createBaseContextMenu is source-only, not a package export. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. Class parameter fields: ContextMenuItemClassesParams: disabled?: boolean; focused?: boolean;. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, global: { type: Boolean, default: false }. Declared main emits: "show", "hide", "item-select". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. The template has no explicit ptm/ptmi bindings. Aura key contextmenu exists. Prime source references in style comments are provenance, not parity or gap judgments. Metadata: CONTEXT_MENU_METADATA.

## Public exports

@ultimate/vue#UContextMenu
@ultimate/vue/context-menu#UContextMenu

## Owned source and evidence

packages/vue/src/context-menu/BaseContextMenu.ts
packages/vue/src/context-menu/ContextMenu.vue
packages/vue/src/context-menu/context-menu-style.ts
packages/vue/src/context-menu/index.ts

```text
packages/vue/src/context-menu/ContextMenu.vue: name: "UContextMenu"
packages/vue/src/context-menu/index.ts: export { default as UContextMenu }
packages/vue/src/context-menu/BaseContextMenu.ts: createBaseComponent
packages/vue/src/context-menu/context-menu-style.ts: contextMenuStyleModule
packages/vue/src/index.ts: export * from "./context-menu";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: contextmenu
```

## Relationships

package.ultimate.vue.context-menu → [vue.context-menu](vue.context-menu.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue-core.overlay (pending cross-batch)
package.ultimate.vue-core.zindex (pending cross-batch)
package.ultimate.vue-core.escape (pending cross-batch)
package.ultimate.uix-utils.escape (pending cross-batch)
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
