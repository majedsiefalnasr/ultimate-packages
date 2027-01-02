# Vue UBreadcrumb

ID: vue.breadcrumb

Framework: vue; availability: public

## Authored interpretation

Navigation landmark and ordered path with optional home.

## Framework surface

Navigation landmark and ordered path with optional home. homeAriaLabel labels the fallback home link. Every visible entry (including home) independently receives aria-current=page when url or to/routerLink matches location.pathname. Functional label/visible/disabled accepted; hidden entries are removed before separators are rendered. href uses url, then to/routerLink (object.path, else $router.resolve().href), then #; enabled links without url invoke $router.push when a router and resolvable target exist. Enabled activation invokes item.command then emits item-select. Native anchor focus; no bespoke arrow-key system. Slots separator, item ({item,label,props:{action,icon,label}}) and itemicon ({item,class}) are implemented. Root attributes use ptmi and list, separator, homeItem, item and fallback link/icon/label parts use ptm. The custom item slot receives an action click handler and aria-current but is responsible for rendering the remaining link semantics. Public root and secondary entry exports: UBreadcrumb, createBaseBreadcrumb. All SFC names: UBreadcrumb. createBaseBreadcrumb, BreadcrumbClassesParams, breadcrumbStyleModule: base factories return defineComponent Options API objects extending createBaseComponent, not composables/hooks or plugin installers. The base factory is public through both barrels. Style modules and class parameter interfaces are source-only (not re-exported); their consumer is cx(key,params) in the component/base, not a supported package subpath. Class parameter fields: BreadcrumbClassesParams: disabled?: boolean;. Props source/default declarations: model: { type: Array as PropType<readonly unknown[]>, default: () => [] }, home: { type: Object, default: null }, homeAriaLabel: { type: String, default: null }. Declared main emits: "item-select". All families declare model as readonly unknown[] (runtime Array) default []; no independently exported MenuItem model type. createBaseComponent contributes pt, ptOptions, unstyled and dt; when styled, mount registers theme variables and structural CSS idempotently through registerComponentStyle, and cx resolves classes. In unstyled mode only base styles register and cx returns undefined. Scoped dt applies through the base lifecycle. Aura key breadcrumb exists. Prime source references in style comments are provenance, not parity or gap judgments. Metadata: BREADCRUMB_METADATA.

## Public exports

@ultimate/vue#UBreadcrumb
@ultimate/vue/breadcrumb#UBreadcrumb
@ultimate/vue#createBaseBreadcrumb
@ultimate/vue/breadcrumb#createBaseBreadcrumb

## Owned source and evidence

packages/vue/src/breadcrumb/BaseBreadcrumb.ts
packages/vue/src/breadcrumb/Breadcrumb.vue
packages/vue/src/breadcrumb/breadcrumb-style.ts
packages/vue/src/breadcrumb/index.ts

```text
packages/vue/src/breadcrumb/Breadcrumb.vue: name: "UBreadcrumb"
packages/vue/src/breadcrumb/index.ts: export { default as UBreadcrumb }
packages/vue/src/breadcrumb/BaseBreadcrumb.ts: createBaseComponent
packages/vue/src/breadcrumb/breadcrumb-style.ts: breadcrumbStyleModule
packages/vue/src/index.ts: export * from "./breadcrumb";
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule)
packages/vue-core/src/styling/vue-style-sheet.ts: registerThemeVariables(vueCoreStyleSheet, componentName)
packages/themes/src/presets/aura/index.ts: breadcrumb
packages/vue/src/breadcrumb/Breadcrumb.vue: v-bind="ptmi('root')"
packages/vue/src/breadcrumb/Breadcrumb.vue: this.$router.push(item.to ?? item.routerLink);
```

## Relationships

package.ultimate.vue.breadcrumb → [vue.breadcrumb](vue.breadcrumb.md) (reconciled family alias)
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
