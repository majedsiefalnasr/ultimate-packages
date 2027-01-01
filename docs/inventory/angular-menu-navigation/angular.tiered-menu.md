# Angular UTieredMenu

ID: angular.tiered-menu

Framework: angular; availability: public

## Authored interpretation

Vertical nested navigation, either inline or conditionally rendered as a popup.

## Framework surface

Selector u-tiered-menu. Inputs model: UMenuItem[] = [], popup=false (booleanAttribute). Outputs onItemSelect: {originalEvent: MouseEvent; item: UMenuItem}, onShow/onHide: void. Public toggle(), show(), hide() change the internal visible signal and emit transition events; popup gates template visibility and leaf selection hides when popup=true. document:keydown.escape hides a visible popup. Public UTieredMenuSub (selector u-tiered-menu-sub) accepts @Input items: UMenuItem[] = [], root=false and emits itemSelect with the same payload. Recursive levels use router/url links, hover/click group opening, ArrowDown/Up focus movement, ArrowRight/Enter/Space opening and Escape nearest-level closure/refocus. Private ITEM_LINK_SELECTOR and focus/index helpers are owned implementation details. TieredMenuClassesParams (disabled/open) and tieredMenuStyleModule are source-only exports. Local CSS positions submenus and gives the popup root class u-tieredmenu-overlay position:absolute at top/left -9999px. There is no outside-click dismissal. Extends UBaseComponent, which owns shared component lifecycle/style handling. Consumer availability: @ultimate/ng#UTieredMenu, @ultimate/ng/tiered-menu#UTieredMenu, @ultimate/ng#UTieredMenuSub, @ultimate/ng/tiered-menu#UTieredMenuSub via selected root/family barrels and manifest entries; source-only exports mentioned above are not package barrel API. All remaining class state, event/DOM handlers and local css/classes constants in the listed files are implementation parts owned by this record, not independent products. Aura preset registers the tieredmenu component token family; this is source configuration, not rendered-theme verification. This record relies on direct implementation and styling evidence. UBaseComponent supplies the inputs dt, unstyled, pt and ptOptions; its ngOnInit registers theme variables and component CSS through the per-document stylesheet. unstyled makes cx() return no classes and skips the component stylesheet. The template never calls ptm, so pt sections have no effect here. Source observations (not browser-verified): no code repositions the popup root, so a styled popup stays off-screen; role=menuitem is on each li while the focusable anchor has no role. From UMenuItem it reads label, icon, url, routerLink, command, items, separator, disabled and visible; target and tooltip are ignored. Metadata: TIERED_MENU_METADATA.

## Public exports

@ultimate/ng#UTieredMenu
@ultimate/ng/tiered-menu#UTieredMenu
@ultimate/ng#UTieredMenuSub
@ultimate/ng/tiered-menu#UTieredMenuSub

## Owned source and evidence

packages/ng/src/tiered-menu/index.ts
packages/ng/src/tiered-menu/tiered-menu-style.ts
packages/ng/src/tiered-menu/tiered-menu-sub.ts
packages/ng/src/tiered-menu/tiered-menu.ts

```text
packages/ng/src/tiered-menu/tiered-menu.ts: export class UTieredMenu extends UBaseComponent
packages/ng/src/tiered-menu/index.ts: export { UTieredMenu }
packages/ng/src/index.ts: @ultimate/ng/tiered-menu
packages/ng/package.json: "./tiered-menu"
packages/ng/src/tiered-menu/tiered-menu-style.ts: export const tieredMenuStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     tieredmenu:
packages/ng-core/src/api/types.ts: command?: (event: unknown) => void;
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng-core.api (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, owned composition/types/helpers/style source and supporting specs exist; source inspection is not execution."
  },
  {
    "state": "not-run",
    "behavior": "Angular tiered-menu product checks NOT RUN.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/tiered-menu/*.spec.ts'",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "Not run at this revision during the #327 record re-read; no product runtime success or failure is inferred from source or spec presence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs Test step invokes root pnpm run test, whose recursive command includes Angular test. Configuration only: no successful CI execution or branch protection inferred; Inventory tests are not part of test:scripts; commit 66ad1251, after the pinned revision, adds a separate CI Inventory tests step.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on !cancelled() and classification scope != docs; dependencies can prevent assertions. Remote CI not observed."
  }
]
```
