# Vue USpeedDial

ID: vue.speed-dial

Framework: vue; availability: public

## Authored interpretation

Native toggle/action buttons and optional mask, d_visible initialized/watched from visible; emits update:visible/click/show/hide.

## Framework surface

Native toggle/action buttons and optional mask, d_visible initialized/watched from visible; emits update:visible/click/show/hide. linear, circle, semi-circle and quarter-circle item geometry uses radius and transitionDelay. Hidden items stay in DOM with CSS visibility, focus search skips hidden/disabled items. Direction controls arrow axis; Escape closes through the document listener without explicitly restoring focus. No Home/End handler. document Escape binds on show and unbinds hide/unmount; external visible watch updates state without show/hide listener lifecycle. Source observation: semi-circle and quarter-circle geometry divide by length - 1, yielding invalid coordinates for one item. No UButton dependency, portal, motion service or named template slot. Public root and secondary entry exports: USpeedDial, createBaseSpeedDial. All SFC names: USpeedDial. createBaseSpeedDial, speedDialStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. The base factory is public through both barrels. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. No named class-parameter interface is declared for this family. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, visible: { type: Boolean, default: false }, icon: { type: String, default: undefined }, direction: { type: String, default: "up" }, type: { type: String, default: "linear" }, radius: { type: Number, default: 0 }, transitionDelay: { type: Number, default: 30 }, mask: { type: Boolean, default: false }, disabled: { type: Boolean, default: false }, closeOnEscape: { type: Boolean, default: true }, ariaLabel: { type: String, default: null }. Declared main emits: "update:visible", "click", "show", "hide". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. The template has no explicit ptm/ptmi bindings. Aura key speeddial exists. Prime source references in style comments are provenance, not parity or gap judgments. Metadata: SPEED_DIAL_METADATA.

## Public exports

@ultimate/vue#USpeedDial
@ultimate/vue/speed-dial#USpeedDial
@ultimate/vue#createBaseSpeedDial
@ultimate/vue/speed-dial#createBaseSpeedDial

## Owned source and evidence

packages/vue/src/speed-dial/BaseSpeedDial.ts
packages/vue/src/speed-dial/SpeedDial.vue
packages/vue/src/speed-dial/index.ts
packages/vue/src/speed-dial/speed-dial-style.ts

```text
packages/vue/src/speed-dial/SpeedDial.vue: name: "USpeedDial"
packages/vue/src/speed-dial/index.ts: export { default as USpeedDial }
packages/vue/src/speed-dial/BaseSpeedDial.ts: createBaseComponent
packages/vue/src/speed-dial/speed-dial-style.ts: speedDialStyleModule
packages/vue/src/index.ts: export * from "./speed-dial";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: speeddial
```

## Relationships

package.ultimate.vue.speed-dial → [vue.speed-dial](vue.speed-dial.md) (reconciled family alias)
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
