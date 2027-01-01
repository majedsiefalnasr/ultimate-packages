# Vue UTabs

ID: vue.tabs

Framework: vue; availability: public

## Authored interpretation

Compound tab navigation and panels.

## Framework surface

UTabs, UTabList, UTab, UTabPanels and UTabPanel are public compositions with createBaseTabs. Its props are value (String or Number, undefined), lazy (false), scrollable (false), showNavigators (true), tabindex (0), selectOnFocus (false). UTabs provides $pcTabs, synchronizes local d_value and emits update:value on a changed selection. UTab requires value, accepts disabled (false), exposes role=tab, aria-selected/disabled and roving tabindex; ArrowRight/Left wrap among eligible tabs, Home/End focus boundaries, PageUp/Down scroll boundaries, Enter/Space/NumpadEnter activate; focus activates only when selectOnFocus. UTabList provides role=tablist, prev/next scroll buttons, a measured ink bar, and manages a ResizeObserver. UTabPanel requires value and uses role=tabpanel with v-show; panels stay mounted even when lazy is true. UTabPanels wraps the default slot. scrollable is declared but not consulted in the current list implementation. tabsStyleModule is source-only local CSS/classes; no independently exported types or part factories. Factories return Options API components extending createBaseComponent, which registers component styles on mount. No Prime parity judgment is implied. No direct UIX style-module import exists for this scoped family. Metadata: TABS_METADATA. Tab and panel lack aria-controls and aria-labelledby linkage. When no tab matches the selected value, every tab has tabindex=-1.

## Public exports

@ultimate/vue#UTabs
@ultimate/vue/tabs#UTabs
@ultimate/vue#UTabList
@ultimate/vue/tabs#UTabList
@ultimate/vue#UTab
@ultimate/vue/tabs#UTab
@ultimate/vue#UTabPanels
@ultimate/vue/tabs#UTabPanels
@ultimate/vue#UTabPanel
@ultimate/vue/tabs#UTabPanel
@ultimate/vue#createBaseTabs
@ultimate/vue/tabs#createBaseTabs

## Owned source and evidence

packages/vue/src/tabs/BaseTabs.ts
packages/vue/src/tabs/Tab.vue
packages/vue/src/tabs/TabList.vue
packages/vue/src/tabs/TabPanel.vue
packages/vue/src/tabs/TabPanels.vue
packages/vue/src/tabs/Tabs.vue
packages/vue/src/tabs/index.ts
packages/vue/src/tabs/tabs-style.ts

```text
packages/vue/src/tabs/index.ts: UTabs
packages/vue/src/tabs/Tab.vue: this.$pcTabs.selectOnFocus
packages/vue/src/tabs/TabList.vue: new ResizeObserver
packages/vue/src/tabs/TabPanel.vue: v-show=
packages/vue/src/index.ts: export * from "./tabs";
.github/workflows/ci.yml: run: pnpm run test
packages/themes/src/presets/aura/index.ts:     tabs,
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule);
package.json: "test": "pnpm --filter @ultimate/themes run test && pnpm -r --filter '!@ultimate/themes' --if-present run test"
packages/vue/package.json: "test": "vitest run"
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The documented public entries and family implementation are source-present."
  },
  {
    "state": "ci-enforced",
    "behavior": "Existing CI conditionally runs the root product-test script for non-docs changes; the separate Inventory tests step runs node --test scripts/inventory/*.test.mjs even for docs-only changes. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Product test conditional on non-docs scope; both steps require !cancelled(). No remote run or branch protection observed."
  },
  {
    "state": "verified",
    "behavior": "The scoped existing Vue product suite passed locally; accordion parts are exercised by the accordion suite.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: 5 files passed, 98 tests passed (accordion 9, tabs 17, stepper 34, steps 16, steps-gaps 22).",
    "limitations": "Local jsdom unit tests only; no browser, accessibility, visual, published-package or remote CI verification.",
    "run": "docs/inventory/vue-disclosure-steps/product-run.json"
  }
]
```
