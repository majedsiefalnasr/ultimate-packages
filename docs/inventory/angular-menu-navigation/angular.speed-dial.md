# Angular USpeedDial

ID: angular.speed-dial

Framework: angular; availability: public

## Authored interpretation

Floating toggle action button revealing a directionally arranged list of secondary command buttons.

## Framework surface

Selector u-speed-dial. Inputs model: UMenuItem[] = [], icon?: string, direction=up, type=linear, radius=0 and transitionDelay=30 (numberAttribute), mask=false, disabled=false, closeOnEscape=true (booleanAttribute), ariaLabel?: string. Source-only SpeedDialDirection union: up/down/left/right/up-left/up-right/down-left/down-right; SpeedDialType: linear/circle/semi-circle/quarter-circle. Outputs onVisibleChange: boolean, onClick: MouseEvent, onShow/onHide: void. Public show()/hide() update visibility and emit visibility plus transition events. Toggle click changes visibility and emits onClick; action calls command with {originalEvent,item} then hides. document:keydown.escape checks closeOnEscape; mask click hides. listDirectionStyle, getItemStyle and calculatePointStyle own flex direction, stagger delay and trigonometric point placement; keyboard/index helpers wrap among eligible action buttons using direction-dependent axes. Hidden entries remain in DOM with a hidden class; action tabindex depends on disabled/visible state. speedDialStyleModule is source-only with inline direction/open/hidden parameter shapes; local speeddial token CSS controls scale/opacity and pointer-events. Extends UBaseComponent, which owns shared component lifecycle/style handling. Consumer availability: @ultimate/ng#USpeedDial, @ultimate/ng/speed-dial#USpeedDial via selected root/family barrels and manifest entries; source-only exports mentioned above are not package barrel API. All remaining class state, event/DOM handlers and local css/classes constants in the listed files are implementation parts owned by this record, not independent products. Aura preset registers the speeddial component token family; this is source configuration, not rendered-theme verification. This record relies on direct implementation and styling evidence. UBaseComponent supplies the inputs dt, unstyled, pt and ptOptions; its ngOnInit registers theme variables and component CSS through the per-document stylesheet. unstyled makes cx() return no classes and skips the component stylesheet. The template never calls ptm, so pt sections have no effect here. Action tabindex is -1 while the item is disabled or the dial is closed (item visibility does not change it). The toggle button has no default icon. Source observation (not browser-verified): the local CSS gives .u-speeddial-item no position property, so the left/top/right/bottom offsets computed for circle, semi-circle and quarter-circle cannot move items onto an arc. From UMenuItem it reads label (as aria-label), icon, command, disabled and visible; url, routerLink, target, items, separator and tooltip are ignored. Metadata: SPEED_DIAL_METADATA.

## Public exports

@ultimate/ng#USpeedDial
@ultimate/ng/speed-dial#USpeedDial

## Owned source and evidence

packages/ng/src/speed-dial/index.ts
packages/ng/src/speed-dial/speed-dial-style.ts
packages/ng/src/speed-dial/speed-dial.ts

```text
packages/ng/src/speed-dial/speed-dial.ts: export class USpeedDial extends UBaseComponent
packages/ng/src/speed-dial/index.ts: export { USpeedDial }
packages/ng/src/index.ts: @ultimate/ng/speed-dial
packages/ng/package.json: "./speed-dial"
packages/ng/src/speed-dial/speed-dial-style.ts: export const speedDialStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     speeddial:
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
    "behavior": "Angular speed-dial product checks NOT RUN.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/speed-dial/*.spec.ts'",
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
