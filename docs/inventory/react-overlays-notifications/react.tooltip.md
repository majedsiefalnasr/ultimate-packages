# React UTooltip

ID: react.tooltip

Framework: react; availability: public

## Authored interpretation

Tooltip bound to a target element or selector with hover or focus triggers, delays, aria-describedby wiring and escape handling.

## Framework surface

UTooltip (componentName tooltip, Aura registry key tooltip) is a plain function component returning a ReactElement or null, rendered through Portal. Barrel exports: UTooltip and type UTooltipProps. target is required; content, position ('right' default), event ('hover' default), showDelay, hideDelay, disabled, closeOnEscape, autoZIndex, baseZIndex, autoHide, mouseTrack, mouseTrackLeft, mouseTrackTop, appendTo, id, className, pt, ptOptions and unstyled are optional. The array form of target uses only target[0]. Listeners are rebound after each render. The panel has role="tooltip", an arrow and a text section, and its id is added to the target aria-describedby while visible. Placement uses alignTooltip from uix-utils, then follows the pointer when mouseTrack is set. Escape hides through useGlobalEscapeKey when closeOnEscape is set. The z-index is set while visible and cleared afterwards. The component returns null when content is empty. Style module: tooltipStyleModule in tooltip-style.ts imports @ultimate/uix-styles/tooltip. Metadata: TOOLTIP_METADATA; tooltip.api.mdx is generated documentation and is excluded. The Aura registry key tooltip matches componentName.

## Public exports

@ultimate/react#UTooltip
@ultimate/react/tooltip#UTooltip
@ultimate/react#UTooltipProps
@ultimate/react/tooltip#UTooltipProps

## Owned source and evidence

packages/react/src/tooltip/index.ts
packages/react/src/tooltip/tooltip.tsx
packages/react/src/tooltip/tooltip-style.ts

```text
packages/react/src/tooltip/index.ts: export { UTooltip } from
packages/react/src/tooltip/tooltip.tsx: export function UTooltip(
packages/react/src/tooltip/tooltip.tsx: document.querySelector<HTMLElement>(target[0])
packages/react/src/tooltip/tooltip-style.ts: export const tooltipStyleModule: StyleModule
packages/themes/src/presets/aura/index.ts:     tooltip,
packages/react/src/index.ts: export * from "./tooltip";
packages/react/package.json: "./tooltip": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
packages/react/src/tooltip/tooltip.tsx: alignTooltip(
```

## Relationships

package.ultimate.react.tooltip → [react.tooltip](react.tooltip.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.react-core.overlay (pending cross-batch)
package.ultimate.react-core.escape (pending cross-batch)
package.ultimate.react-core.zindex (pending cross-batch)
package.ultimate.react-core.hooks (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded React product specs for the overlay and notification families were not executed for this inventory.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/tooltip/ src/toast/ src/message/ src/block-ui/",
    "outcome": "not-run",
    "revision": "7b296258f469ba37ed2367cafbf3f2dbf95398f0",
    "limitations": "Not run by instruction to avoid heavy local load (no vitest, build or Storybook); node_modules is absent in the worktree. No product or host repair attempted; presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/react test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
