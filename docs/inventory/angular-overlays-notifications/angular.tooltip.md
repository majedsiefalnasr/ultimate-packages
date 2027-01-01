# Angular UTooltip

ID: angular.tooltip

Framework: angular; availability: public

## Authored interpretation

Attribute directive that shows a text tooltip bubble on hover or focus of its host element.

## Framework surface

A directive (selector [uTooltip]), not a component; componentName tooltip; extends UBaseComponent. Inputs: uTooltip (string or TemplateRef), uTooltipPosition (default 'top'), uTooltipEvent ('hover', 'focus', 'both'; default 'both'), uTooltipShowDelay, uTooltipHideDelay, uTooltipEscape, uTooltipAutoHide, uTooltipHideOnEscape, uTooltipAppendTo ('body', 'target' or an element), uTooltipZIndex ('auto' or a number), uTooltipFitContent, uTooltipShowOnEllipsis and uTooltipDisabled, plus the inherited pt, ptOptions, unstyled and dt. No outputs. Injects ComponentIdGenerator without a default: the app must provide it. The container has role=tooltip, an arrow and a text section and is linked to the host through aria-describedby. Placement uses alignTooltip from uix-utils, which tries other sides when the preferred one leaves the viewport. Style module: tooltip-style.ts exports tooltipStyleModule. Entry points: @ultimate/ng/tooltip and the root barrel. Metadata: TOOLTIP_METADATA; tooltip.api.mdx is a generated page excluded from this record's files. Aura registry key: tooltip. The package-coverage reservation puts package.ultimate.ng.tooltip under ticket 122.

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
    "behavior": "Component, local style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the tooltip family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/tooltip/*.spec.ts'",
    "outcome": "not-run",
    "revision": "02810e3a8a6ca5ccf75eb596a1ddccdb86257c9b",
    "limitations": "Not run by instruction to avoid heavy local load (no ng test, build or Storybook); node_modules is absent in the worktree. No product or host repair attempted; presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/ng test. This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
