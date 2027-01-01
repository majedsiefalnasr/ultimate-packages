# Angular UTabs

ID: angular.tabs

Framework: angular; availability: public

## Authored interpretation

Value-linked tab triggers and persistent projected panels with overflow navigation.

## Framework surface

UTabs (u-tabs) owns value = model<string | number | undefined>(undefined), including generated valueChange; inputs selectOnFocus=false and showNavigators=true (booleanAttribute), tabindex=0. Public updateValue(newValue: string | number | undefined) directly sets the model. UTabList (u-tab-list) projects triggers into role=tablist with optional Previous/Next buttons, no own inputs; public updateInkBar() measures the active tab and sets indicator width/left. Browser-only ResizeObserver updates overflow state on init/resize and is disconnected on destroy; scroll also updates buttons. UTab (u-tab) requires value: string | number, disabled=false; injects both UTabs and UTabList. Active equality drives aria-selected, data state and tabindex (disabled or inactive -1). Focus activates only with selectOnFocus; click and Enter/Space/NumpadEnter activate enabled tabs. ArrowRight/Left wrap across eligible sibling u-tab elements, Home/End jump, focus scrolls into view; activation schedules updateInkBar() with setTimeout. UTabPanels (u-tab-panels) is a stateless role=presentation projection wrapper. UTabPanel (u-tab-panel) requires value: string | number; role=tabpanel, [hidden] when inactive, projected content stays mounted. All five classes are public components (not attribute directives). tabsStyleModule is source-only; its tab class resolver uses inline active?/disabled? parameter types, no named class-parameter interface. All owned components inherit dt, unstyled, pt and ptOptions from UBaseComponent. Instance/global unstyled skips theme and component CSS registration and cx() classes; dt writes scoped variables. These templates bind no pt sections. When styled, base ngOnInit registers theme variables and local structural CSS under componentName=tabs; local dt() token CSS and Aura tabs registration establish an indirect theme relationship, not a direct themes import or rendered-theme proof. No direct UIX style import, owned factories, base classes, hooks, separate directives were found. Consumer availability: @ultimate/ng#UTabs, @ultimate/ng/tabs#UTabs, @ultimate/ng#UTabList, @ultimate/ng/tabs#UTabList, @ultimate/ng#UTab, @ultimate/ng/tabs#UTab, @ultimate/ng#UTabPanels, @ultimate/ng/tabs#UTabPanels, @ultimate/ng#UTabPanel, @ultimate/ng/tabs#UTabPanel. Manifest dist targets declare consumer entries, not verified publication/build artifacts. All remaining local css/classes constants, signals, DI references, DOM handlers and private/protected helpers in owned files belong to this family, not independent public products. Prime source comments are neutral provenance references only. Metadata: TABS_METADATA. Observation: updateInkBar is scheduled only by UTab activation, not by initial or externally changed value or ResizeObserver; the active indicator may remain stale.

## Public exports

@ultimate/ng#UTabs
@ultimate/ng/tabs#UTabs
@ultimate/ng#UTabList
@ultimate/ng/tabs#UTabList
@ultimate/ng#UTab
@ultimate/ng/tabs#UTab
@ultimate/ng#UTabPanels
@ultimate/ng/tabs#UTabPanels
@ultimate/ng#UTabPanel
@ultimate/ng/tabs#UTabPanel

## Owned source and evidence

packages/ng/src/tabs/index.ts
packages/ng/src/tabs/tab-list.ts
packages/ng/src/tabs/tab-panel.ts
packages/ng/src/tabs/tab-panels.ts
packages/ng/src/tabs/tab.ts
packages/ng/src/tabs/tabs-style.ts
packages/ng/src/tabs/tabs.ts

```text
packages/ng/src/tabs/index.ts: export { UTabs } from "./tabs";
packages/ng/src/index.ts: export * from "@ultimate/ng/tabs";
packages/ng/package.json: "./tabs"
packages/ng/src/tabs/tabs-style.ts: export const tabsStyleModule = { css, classes };
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     tabs,
packages/ng/src/tabs/tab-list.ts: export class UTabList extends UBaseComponent
packages/ng/src/tabs/tab-panel.ts: export class UTabPanel extends UBaseComponent
packages/ng/src/tabs/tab-panels.ts: export class UTabPanels extends UBaseComponent
packages/ng/src/tabs/tab.ts: export class UTab extends UBaseComponent
packages/ng/src/tabs/tabs.ts: export class UTabs extends UBaseComponent
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, public composition/types and local style adapters exist; source evidence alone is not execution."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-disclosure-steps/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
