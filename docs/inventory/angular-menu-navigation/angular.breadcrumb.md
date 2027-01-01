# Angular UBreadcrumb

ID: angular.breadcrumb

Framework: angular; availability: public

## Authored interpretation

Trail of navigation links with optional home item and separators.

## Framework surface

Selector u-breadcrumb. Inputs model: UBreadcrumbItem[] = [], home?: UBreadcrumbItem, homeAriaLabel?: string. Output onItemClick: {originalEvent: MouseEvent; item: UBreadcrumbItem}. UBreadcrumbItem extends UMenuItem with badge, badgeStyleClass, escape, title, tabindex, automationId, styleClass, style, queryParams, fragment, queryParamsHandling, preserveFragment, skipLocationChange, replaceUrl and state; breadcrumb.ts declares it with export, but neither the family index nor the root barrel re-exports it. Content templates #item (context $implicit = item; replaces the whole anchor, including its click, command and aria handling) and #separator (default "›"). Renders nav > ol: the home entry (unless visible===false) followed by a separator when model entries exist, then entries with visible!==false separated by role=separator items; item styleClass and style apply to the li. An enabled entry with routerLink renders a RouterModule anchor with the router inputs and target; otherwise an anchor with href url or "#" and target. Anchors carry uTooltip (item.tooltip), title, data-automationid, aria-disabled and tabindex (-1 when disabled, else item.tabindex or 0); homeAriaLabel is the home entry aria-label. The home entry shows a built-in house SVG when it has no icon; escape===false renders the label through innerHTML; a truthy badge renders UBadge, which receives pt.pcBadge. Disabled activation prevents default and stops; otherwise default is prevented when there is neither url nor routerLink, command receives {originalEvent,item} and onItemClick emits. The component isCurrent compares window.location.pathname with the routerLink (arrays joined with "/"), each without one leading slash, and sets aria-current=page only on the last model entry. BreadcrumbClassesParams (disabled), breadcrumbStyleModule and isCurrentBreadcrumbItem are source-only exports owned here. isCurrentBreadcrumbItem accepts Pick<UMenuItem,"routerLink">, collapses repeated slashes before comparing and is not used by the component. Local CSS consumes breadcrumb tokens. Extends UBaseComponent, which owns shared component lifecycle/style handling. Consumer availability: @ultimate/ng#UBreadcrumb, @ultimate/ng/breadcrumb#UBreadcrumb via selected root/family barrels and manifest entries; source-only exports mentioned above are not package barrel API. All remaining class state, event/DOM handlers and local css/classes constants in the listed files are implementation parts owned by this record, not independent products. Aura preset registers the breadcrumb component token family; this is source configuration, not rendered-theme verification. This record relies on direct implementation and styling evidence. UBaseComponent supplies the inputs dt, unstyled, pt and ptOptions; its ngOnInit registers theme variables and component CSS through the per-document stylesheet. unstyled makes cx() return no classes and skips the component stylesheet. The template applies pt sections host, root, list, homeItem, separator, item (context {item,index}), itemLink, itemIcon and itemLabel. From the inherited UMenuItem fields it reads label, icon, url, routerLink, target, command, disabled, visible and tooltip; items and separator are ignored. Metadata: BREADCRUMB_METADATA.

## Public exports

@ultimate/ng#UBreadcrumb
@ultimate/ng/breadcrumb#UBreadcrumb

## Owned source and evidence

packages/ng/src/breadcrumb/breadcrumb-style.ts
packages/ng/src/breadcrumb/breadcrumb.ts
packages/ng/src/breadcrumb/index.ts

```text
packages/ng/src/breadcrumb/breadcrumb.ts: export class UBreadcrumb extends UBaseComponent
packages/ng/src/breadcrumb/index.ts: export { UBreadcrumb }
packages/ng/src/index.ts: @ultimate/ng/breadcrumb
packages/ng/package.json: "./breadcrumb"
packages/ng/src/breadcrumb/breadcrumb-style.ts: export const breadcrumbStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     breadcrumb,
packages/ng-core/src/api/types.ts: command?: (event: unknown) => void;
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng-core.api (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)
package.ultimate.ng.badge (pending cross-batch)
package.ultimate.ng.tooltip (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, owned composition/types/helpers/style source and supporting specs exist; source inspection is not execution."
  },
  {
    "state": "not-run",
    "behavior": "Angular breadcrumb product checks NOT RUN.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/breadcrumb/*.spec.ts'",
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
