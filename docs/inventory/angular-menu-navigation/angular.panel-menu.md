# Angular UPanelMenu

ID: angular.panel-menu

Framework: angular; availability: public

## Authored interpretation

Accordion-style command navigation with nested expansion in normal document flow.

## Framework surface

Selector u-panel-menu. Inputs model: UMenuItem[] = [], multiple=false (booleanAttribute). Output onItemSelect: {originalEvent: MouseEvent; item: UMenuItem}. Public UPanelMenuList (selector u-panel-menu-list) accepts @Input items: UMenuItem[] = [], required expandedItems: WritableSignal<Set<UMenuItem>>, multiple=false, and emits itemSelect with the same payload. Root owns expandedItems signal shared through recursion. Group click or Enter/Space toggles a copied Set; when multiple=false only this level’s siblings are deleted before adding a group. Leaf activation calls command and emits selection; ArrowDown/Up wrap among eligible siblings. Template uses tree/treeitem roles and aria-expanded; expanded children are conditionally rendered. resolveOwnItem/getItemLinks/renderedItems/moveFocus and toggleExpanded are owned helpers. PanelMenuClassesParams (disabled/expanded) and panelMenuStyleModule are source-only exports; local panelmenu token CSS styles expansion and indent. Extends UBaseComponent, which owns shared component lifecycle/style handling. Consumer availability: @ultimate/ng#UPanelMenu, @ultimate/ng/panel-menu#UPanelMenu, @ultimate/ng#UPanelMenuList, @ultimate/ng/panel-menu#UPanelMenuList via selected root/family barrels and manifest entries; source-only exports mentioned above are not package barrel API. All remaining class state, event/DOM handlers and local css/classes constants in the listed files are implementation parts owned by this record, not independent products. Aura preset registers the panelmenu component token family; this is source configuration, not rendered-theme verification. This record relies on direct implementation and styling evidence. UBaseComponent supplies the inputs dt, unstyled, pt and ptOptions; its ngOnInit registers theme variables and component CSS through the per-document stylesheet. unstyled makes cx() return no classes and skips the component stylesheet. The template never calls ptm, so pt sections have no effect here. Source observation: every nested list also has role=tree (not role=group). From UMenuItem it reads label, icon, url, routerLink, command, items, disabled and visible; separator, target and tooltip are ignored. Metadata: PANEL_MENU_METADATA.

## Public exports

@ultimate/ng#UPanelMenu
@ultimate/ng/panel-menu#UPanelMenu
@ultimate/ng#UPanelMenuList
@ultimate/ng/panel-menu#UPanelMenuList

## Owned source and evidence

packages/ng/src/panel-menu/index.ts
packages/ng/src/panel-menu/panel-menu-list.ts
packages/ng/src/panel-menu/panel-menu-style.ts
packages/ng/src/panel-menu/panel-menu.ts

```text
packages/ng/src/panel-menu/panel-menu.ts: export class UPanelMenu extends UBaseComponent
packages/ng/src/panel-menu/index.ts: export { UPanelMenu }
packages/ng/src/index.ts: @ultimate/ng/panel-menu
packages/ng/package.json: "./panel-menu"
packages/ng/src/panel-menu/panel-menu-style.ts: export const panelMenuStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     panelmenu:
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
    "behavior": "Angular panel-menu product checks NOT RUN.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/panel-menu/*.spec.ts'",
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
