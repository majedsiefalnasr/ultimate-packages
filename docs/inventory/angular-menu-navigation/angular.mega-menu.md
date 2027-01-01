# Angular UMegaMenu

ID: angular.mega-menu

Framework: angular; availability: public

## Authored interpretation

Top-level navigation with a multi-column overlay of labeled flat leaf groups.

## Framework surface

Selector u-mega-menu. Inputs model: UMegaMenuItem[] = [], ariaLabel?: string. Output onItemSelect: {originalEvent: MouseEvent; item: UMenuItem}. Public composition UMegaMenuColumnGroup (selector u-mega-menu-column-group) requires @Input group: UMegaMenuGroup and emits itemSelect of the same payload. UMegaMenuItem extends Omit<UMenuItem,"items"> with items?: UMegaMenuGroup[][]: columns of groups. UMegaMenuGroup extends Omit<UMenuItem,"items"> with items?: UMenuItem[]; it is exported by its source but not re-exported by the family barrel. Root click/hover opens a group overlay; leaf activation invokes command and emits selection, and nested leaf selection clears openItem. Root ArrowRight/Left move focus, Enter/Space open and defer focus into the overlay; Escape closes and restores trigger focus. Column groups handle ArrowDown/Up among eligible leaves and let Escape bubble. MegaMenuClassesParams (disabled/open) and megaMenuStyleModule are source-only exports owned here; local token CSS controls overlay display and grid/column flex layout. Extends UBaseComponent, which owns shared component lifecycle/style handling. Consumer availability: @ultimate/ng#UMegaMenu, @ultimate/ng/mega-menu#UMegaMenu, @ultimate/ng#UMegaMenuColumnGroup, @ultimate/ng/mega-menu#UMegaMenuColumnGroup, @ultimate/ng#UMegaMenuItem, @ultimate/ng/mega-menu#UMegaMenuItem via selected root/family barrels and manifest entries; source-only exports mentioned above are not package barrel API. All remaining class state, event/DOM handlers and local css/classes constants in the listed files are implementation parts owned by this record, not independent products. Aura preset registers the megamenu component token family; this is source configuration, not rendered-theme verification. This record relies on direct implementation and styling evidence. UBaseComponent supplies the inputs dt, unstyled, pt and ptOptions; its ngOnInit registers theme variables and component CSS through the per-document stylesheet. unstyled makes cx() return no classes and skips the component stylesheet. The template never calls ptm, so pt sections have no effect here. Hover and click open a column panel; there is no mouseleave or outside-click dismissal, and activating a root leaf does not close an open panel. For root and leaf entries it reads label, icon, url, routerLink, command, disabled and visible (root items also supply the columns); for a group only label and items are read. separator, target and tooltip are ignored. Metadata: MEGA_MENU_METADATA.

## Public exports

@ultimate/ng#UMegaMenu
@ultimate/ng/mega-menu#UMegaMenu
@ultimate/ng#UMegaMenuColumnGroup
@ultimate/ng/mega-menu#UMegaMenuColumnGroup
@ultimate/ng#UMegaMenuItem
@ultimate/ng/mega-menu#UMegaMenuItem

## Owned source and evidence

packages/ng/src/mega-menu/index.ts
packages/ng/src/mega-menu/mega-menu-column.ts
packages/ng/src/mega-menu/mega-menu-item.ts
packages/ng/src/mega-menu/mega-menu-style.ts
packages/ng/src/mega-menu/mega-menu.ts

```text
packages/ng/src/mega-menu/mega-menu.ts: export class UMegaMenu extends UBaseComponent
packages/ng/src/mega-menu/index.ts: export { UMegaMenu }
packages/ng/src/index.ts: @ultimate/ng/mega-menu
packages/ng/package.json: "./mega-menu"
packages/ng/src/mega-menu/mega-menu-style.ts: export const megaMenuStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     megamenu:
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
    "behavior": "Angular mega-menu product checks NOT RUN.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/mega-menu/*.spec.ts'",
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
