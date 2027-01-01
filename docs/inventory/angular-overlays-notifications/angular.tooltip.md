# Angular UTooltip

ID: angular.tooltip

Framework: angular; availability: public

## Authored interpretation

Attribute directive that shows a text tooltip bubble on hover or focus of its host element.

## Framework surface

A directive (selector [uTooltip]), not a component; componentName tooltip; extends UBaseComponent. Inputs: uTooltip (string or TemplateRef), uTooltipPosition (default 'top'), uTooltipEvent ('hover', 'focus', 'both'; default 'both'), uTooltipShowDelay (0 ms), uTooltipHideDelay (0 ms), uTooltipEscape (true), uTooltipAutoHide (true), uTooltipHideOnEscape (true), uTooltipAppendTo ('body' by default, 'target' or an element), uTooltipZIndex ('auto' by default, or a number), uTooltipFitContent (true), uTooltipShowOnEllipsis (false) and uTooltipDisabled (false), plus the inherited pt, ptOptions, unstyled and dt. No outputs. Injects ComponentIdGenerator without a default: the app must provide it. Host listeners: mouseenter and focus show, mouseleave and blur hide, and click hides when hover is an enabled trigger. Show and hide use setTimeout when the matching delay is non-zero; pending timers are cleared first. show() does nothing on the server, without content or while disabled, and with uTooltipShowOnEllipsis only proceeds when the host content overflows; setting uTooltipDisabled closes an open tooltip. The container is built with Renderer2, has role=tooltip, an arrow and a text section (pass-through sections root, arrow and text), and its id is merged into the host's aria-describedby while shown, keeping existing ids. A string is inserted as a text node; uTooltipEscape false assigns it to innerHTML directly, with no sanitizing. A TemplateRef is rendered as an embedded view. With uTooltipAutoHide false the pointer can rest on the tooltip without closing it. uTooltipHideOnEscape adds a document keydown.escape listener while shown. Placement uses alignTooltip from uix-utils, which tries other sides when the preferred one leaves the viewport. uTooltipZIndex 'auto' registers ZIndex key tooltip at 1100 and clears it on hide; a number is written to z-index as is. ngOnDestroy clears the timers and hides. Not handled: touch events, and hiding on window resize or scroll; there is no life input. Style module: tooltip-style.ts imports @ultimate/uix-styles/tooltip and declares tooltipStyleModule, which the family index does not re-export. Entry points: UTooltip from @ultimate/ng/tooltip and the root barrel. Metadata: TOOLTIP_METADATA exists in packages/component-metadata/src/records/tooltip.ts with this component as its source path (the record's own content was not audited here); tooltip.api.mdx is a generated page excluded from this record's files. Aura registry key: tooltip. The package-coverage reservation puts package.ultimate.ng.tooltip under ticket 122.

## Public exports

@ultimate/ng#UTooltip
@ultimate/ng/tooltip#UTooltip

## Owned source and evidence

packages/ng/src/tooltip/index.ts
packages/ng/src/tooltip/tooltip.ts
packages/ng/src/tooltip/tooltip-style.ts

```text
packages/ng/src/tooltip/tooltip.ts: export class UTooltip extends UBaseComponent
packages/ng/src/tooltip/tooltip.ts: selector: "[uTooltip]"
packages/ng/src/tooltip/tooltip.ts: private readonly idGenerator = inject(ComponentIdGenerator);
packages/ng/src/tooltip/tooltip.ts: this.renderer.setAttribute(container, "role", "tooltip");
packages/ng/src/tooltip/tooltip-style.ts: @ultimate/uix-styles/tooltip
packages/ng/src/tooltip/tooltip-style.ts: export const tooltipStyleModule
packages/ng/package.json: "./tooltip": {
packages/uix-styles/package.json: "./tooltip": {
packages/component-metadata/src/records/tooltip.ts: export const TOOLTIP_METADATA
packages/ng/src/tooltip/index.ts: export { UTooltip }
packages/themes/src/presets/aura/index.ts:     tooltip,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/tooltip/tooltip.ts: alignTooltip(
packages/component-metadata/src/records/tooltip.ts: packages/ng/src/tooltip/tooltip.ts
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.ng.tooltip → [angular.tooltip](angular.tooltip.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng-core.id (pending cross-batch)
package.ultimate.uix-utils.zindex (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.uix-styles.tooltip (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the tooltip family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/tooltip/*.spec.ts'",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "This inventory update was source inspection only; the Angular product suite was not run (no ng test, build or Storybook). Presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured CI runs root pnpm run test in the non-docs Test step, recursively invoking @ultimate/ng test, and an Inventory tests step runs node --test scripts/inventory/*.test.mjs. This is workflow configuration evidence only, not a successful CI execution or branch-protection claim.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
