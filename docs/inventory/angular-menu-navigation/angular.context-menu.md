# Angular UContextMenu

ID: angular.context-menu

Framework: angular; availability: public

## Authored interpretation

Context-triggered flat command list positioned at pointer page coordinates.

## Framework surface

Selector u-context-menu. Inputs model: UMenuItem[] = [], global=false. Outputs onShow/onHide: void and onItemSelect: {originalEvent: MouseEvent; item: UMenuItem}. Public show(event: MouseEvent) suppresses default and propagation, reads pageX/pageY, binds listeners and Escape, positions afterNextRender and focuses the list; hide() releases dismissal listeners and Escape. global is read in ngOnInit to bind document contextmenu; otherwise the host event triggers show. Template uses UOverlay appendTo body and aria-activedescendant on a tabindex=0 list. ArrowDown/ArrowUp (non-wrapping), Home/End, Enter/Space activation and Tab dismissal operate on eligible model entries. Enabled activation invokes command with {originalEvent,item}, emits onItemSelect then hides. ContextMenuClassesParams (disabled/focused) and contextMenuStyleModule are source-only exports owned here; local CSS consumes contextmenu tokens. Extends UBaseComponent, which owns shared component lifecycle/style handling. Consumer availability: @ultimate/ng#UContextMenu, @ultimate/ng/context-menu#UContextMenu via selected root/family barrels and manifest entries; source-only exports mentioned above are not package barrel API. All remaining class state, event/DOM handlers and local css/classes constants in the listed files are implementation parts owned by this record, not independent products. Aura preset registers the contextmenu component token family; this is source configuration, not rendered-theme verification. This record relies on direct implementation and styling evidence. UBaseComponent supplies the inputs dt, unstyled, pt and ptOptions; its ngOnInit registers theme variables and component CSS through the per-document stylesheet. unstyled makes cx() return no classes and skips the component stylesheet. The template never calls ptm, so pt sections have no effect here. Source observation (not browser-verified): global has no booleanAttribute transform, so the bare attribute `<u-context-menu global>` passes an empty string and does not enable document-wide opening; bind [global]="true". From UMenuItem it reads label, icon, url, command, separator, disabled and visible; routerLink, items, target and tooltip are ignored. Metadata: CONTEXT_MENU_METADATA.

## Public exports

@ultimate/ng#UContextMenu
@ultimate/ng/context-menu#UContextMenu

## Owned source and evidence

packages/ng/src/context-menu/context-menu-style.ts
packages/ng/src/context-menu/context-menu.ts
packages/ng/src/context-menu/index.ts

```text
packages/ng/src/context-menu/context-menu.ts: export class UContextMenu extends UBaseComponent
packages/ng/src/context-menu/index.ts: export { UContextMenu }
packages/ng/src/index.ts: @ultimate/ng/context-menu
packages/ng/package.json: "./context-menu"
packages/ng/src/context-menu/context-menu-style.ts: export const contextMenuStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     contextmenu:
packages/ng-core/src/api/types.ts: command?: (event: unknown) => void;
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng-core.api (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng-core.overlay (pending cross-batch)
package.ultimate.uix-utils.escape (pending cross-batch)
package.ultimate.uix-utils.zindex (pending cross-batch)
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
    "behavior": "Angular context-menu product checks NOT RUN.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/context-menu/*.spec.ts'",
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
