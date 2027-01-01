# Vue UDock

ID: vue.dock

Framework: vue; availability: public

## Authored interpretation

Flat command dock positioned bottom by default; visible!==false filters model, disabled items cannot activate.

## Framework surface

Flat command dock positioned bottom by default; visible!==false filters model, disabled items cannot activate. Position controls horizontal/vertical arrow axis with Home and End; movement skips disabled items. Source observation: disabled anchors have aria-disabled but no tabindex=-1, so native Tab can still reach them. item-select is emitted then command callback invoked. Native anchors and aria-label, CSS hover/active scale(1.5), no JS magnification engine or overlay/portal. No item template slot. Public root and secondary entry exports: UDock, createBaseDock. All SFC names: UDock. createBaseDock, dockStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. The base factory is public through both barrels. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. No named class-parameter interface is declared for this family. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, position: { type: String, default: "bottom" }, ariaLabel: { type: String, default: null }. Declared main emits: "item-select". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. The template has no explicit ptm/ptmi bindings. Aura key dock exists. Prime source references in style comments are provenance, not parity or gap judgments. Metadata: DOCK_METADATA.

## Public exports

@ultimate/vue#UDock
@ultimate/vue/dock#UDock
@ultimate/vue#createBaseDock
@ultimate/vue/dock#createBaseDock

## Owned source and evidence

packages/vue/src/dock/BaseDock.ts
packages/vue/src/dock/Dock.vue
packages/vue/src/dock/dock-style.ts
packages/vue/src/dock/index.ts

```text
packages/vue/src/dock/Dock.vue: name: "UDock"
packages/vue/src/dock/index.ts: export { default as UDock }
packages/vue/src/dock/BaseDock.ts: createBaseComponent
packages/vue/src/dock/dock-style.ts: dockStyleModule
packages/vue/src/index.ts: export * from "./dock";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: dock
```

## Relationships

package.ultimate.vue.dock → [vue.dock](vue.dock.md) (reconciled family alias)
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
